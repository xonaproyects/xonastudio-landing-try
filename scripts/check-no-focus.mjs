#!/usr/bin/env node
// Guardia de diseño: ningún indicador de foco en ninguna parte (ni anillo, ni
// outline, ni cambio de borde/sombra por :focus/:focus-visible/:focus-within).
// Sin dependencias: corre con node pelado.
//
// Uso:
//   node scripts/check-no-focus.mjs            → recorre todo el código fuente
//   node scripts/check-no-focus.mjs a.tsx b.css → solo esos archivos (lefthook)
//
// Sale con 1 y lista archivo:línea ante cualquier patrón prohibido.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { dirname, extname, join, relative, resolve, sep } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const SCAN_ROOTS = ["src", "app", "index.html"]
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".html"])
const SKIP_DIRS = new Set(["node_modules", "dist", "build", ".next", "out", "coverage"])

// Variantes de foco de Tailwind, con prefijo opcional (group-/peer-) y `!`.
const FOCUS = String.raw`focus(?:-visible|-within)?:!?`
const ARBITRARY_FOCUS = String.raw`\[&:focus(?:-visible|-within)?\]:!?`

const CLASS_RULES = [
  { re: new RegExp(`${FOCUS}ring`, "g"), why: "focus ring" },
  { re: /ring-offset/g, why: "ring offset" },
  { re: /outline-ring/g, why: "outline-ring" },
  {
    re: new RegExp(`${FOCUS}outline(?!-none\\b)`, "g"),
    why: "focus outline (only outline-none is allowed)",
  },
  { re: new RegExp(`${FOCUS}border`, "g"), why: "border change on focus" },
  { re: new RegExp(`${FOCUS}shadow`, "g"), why: "shadow change on focus" },
  {
    re: new RegExp(`${ARBITRARY_FOCUS}(?:ring|outline(?!-none\\b)|border|shadow)`, "g"),
    why: "focus indicator via arbitrary variant",
  },
]

// En CSS crudo: reglas cuyo selector tiene :focus* y que pintan algo.
const CSS_DECLARATION_RULES = [
  { re: /(^|[;\s])outline(?:-[\w-]+)?\s*:(?!\s*(?:none|0)\b)/, why: "outline on :focus" },
  { re: /(^|[;\s])box-shadow\s*:(?!\s*none\b)/, why: "box-shadow on :focus" },
  { re: /(^|[;\s])border(?:-[\w-]+)?\s*:/, why: "border change on :focus" },
  { re: /--tw-ring/, why: "ring on :focus" },
  { re: /@apply[^;]*\b(?:ring|shadow|border)\b/, why: "ring/shadow/border on :focus" },
  { re: /@apply[^;]*\boutline(?!-none\b)/, why: "outline on :focus" },
]

function collectFiles(target, out) {
  if (!existsSync(target)) return
  const stats = statSync(target)
  if (stats.isDirectory()) {
    for (const entry of readdirSync(target)) {
      if (SKIP_DIRS.has(entry)) continue
      collectFiles(join(target, entry), out)
    }
  } else if (EXTENSIONS.has(extname(target))) {
    out.push(target)
  }
}

function isInScanRoots(file) {
  const rel = relative(ROOT, file)
  return SCAN_ROOTS.some((root) => rel === root || rel.startsWith(root + sep))
}

function lineOf(text, index) {
  let line = 1
  for (let i = 0; i < index; i++) if (text.charCodeAt(i) === 10) line++
  return line
}

// Reemplaza los comentarios /* */ por espacios (conserva los saltos de línea
// para que los números de línea sigan siendo exactos).
function blankCssComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
}

function checkClasses(text, report) {
  const lines = text.split("\n")
  lines.forEach((line, i) => {
    for (const rule of CLASS_RULES) {
      for (const match of line.matchAll(rule.re)) report(i + 1, match[0], rule.why)
    }
  })
}

function checkCssRules(text, report) {
  const clean = blankCssComments(text)
  const block = /([^{}]+)\{([^{}]*)\}/g
  let m
  while ((m = block.exec(clean))) {
    const selector = m[1]
    if (!/:focus(?:-visible|-within)?\b/.test(selector)) continue
    const bodyStart = m.index + m[1].length + 1
    const body = m[2]
    let offset = 0
    for (const decl of body.split(";")) {
      for (const rule of CSS_DECLARATION_RULES) {
        if (rule.re.test(decl)) {
          const lead = decl.length - decl.trimStart().length
          report(lineOf(clean, bodyStart + offset + lead), decl.trim(), rule.why)
          break
        }
      }
      offset += decl.length + 1
    }
  }
}

const args = process.argv.slice(2)
const files = []
if (args.length > 0) {
  for (const arg of args) {
    const file = resolve(ROOT, arg)
    if (isInScanRoots(file)) collectFiles(file, files)
  }
} else {
  for (const root of SCAN_ROOTS) collectFiles(join(ROOT, root), files)
}

const violations = []
for (const file of files) {
  const text = readFileSync(file, "utf8")
  const report = (line, found, why) =>
    violations.push(`${relative(ROOT, file)}:${line}  ${found}  (${why})`)
  checkClasses(text, report)
  if (extname(file) === ".css") checkCssRules(text, report)
}

if (violations.length > 0) {
  console.error("Focus indicators are not allowed (design rule: no focus styles anywhere):")
  for (const v of violations) console.error(`  ${v}`)
  console.error(`\n${violations.length} violation(s).`)
  process.exit(1)
}
console.log(`check-no-focus: ${files.length} file(s) clean.`)
