import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Convención de ícono por verbo (lucide-react) para botones que disparan una
 * acción (create/update/delete/pay). El ícono va como primer hijo del
 * `Button` (`<Button><Trash2 />{t("delete")}</Button>`), no como prop aparte:
 * es el patrón que ya usa la mayoría de las pantallas. Mientras `loading` está
 * activo, este ícono se oculta y en su lugar gira un `Loader2` (ver `Spinner`
 * más abajo) sin cambiar el layout del botón.
 *
 *   crear / nuevo        → Plus
 *   guardar               → Save | Check
 *   eliminar              → Trash2
 *   pagar / comprar       → CreditCard   (upgrade de plan → Sparkles)
 *   descargar             → Download
 *   subir                 → Upload
 *   enviar / invitar      → Send
 *   reintentar (tras error) → RefreshCw   (reusar una creación → RotateCw)
 *   copiar                → Copy
 *   editar                → Pencil
 *   cerrar sesión         → LogOut
 *
 * Confirmaciones destructivas: usar `confirmAction` (apps/app) en vez de
 * armar el dialog a mano — ya resuelve el ícono `Trash2` por default, el
 * spinner mientras `onConfirm` está pendiente y el error por toast.
 *
 * Escala (spec ui-polish §1, ver `lib/ui-scale.ts`): `sm` 28, `default` 32,
 * `lg` 40 (solo pagar o registrarse), `icon` 32, `icon-sm` 28. Todo en
 * píldora. El alto sale de `size`: no pisarlo con `h-[..]` en el caller.
 *
 * Deshabilitado: el primario pasa a neutro (sin degradé ni glow, opacidad
 * completa) y el resto baja a 50%. Con `loading` el botón también queda
 * `disabled`, pero conserva su apariencia (el selector excluye
 * `aria-busy=true`): el CTA sigue con degradé y spinner.
 */

// Primario: degradé de marca. `brand` es un alias visual (misma apariencia)
// que se conserva para no romper usos de la web.
const PRIMARY =
  "bg-brand-gradient text-primary-foreground shadow-[0_0_14px_-8px_hsl(var(--brand)/0.85)] hover:brightness-110 [&:disabled:not([aria-busy=true])]:bg-none [&:disabled:not([aria-busy=true])]:bg-foreground/[0.08] [&:disabled:not([aria-busy=true])]:text-muted-foreground [&:disabled:not([aria-busy=true])]:shadow-none"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full transition-[color,background-color,box-shadow,filter] duration-150 disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: PRIMARY,
        primary: PRIMARY,
        brand: PRIMARY,
        destructive:
          "bg-destructive text-destructive-foreground hover:brightness-110 [&:disabled:not([aria-busy=true])]:opacity-50",
        // Borde como ring inset: no suma alto y convive con un `shadow-*`.
        outline:
          "bg-transparent text-foreground ring-1 ring-inset ring-border hover:bg-foreground/[0.06] [&:disabled:not([aria-busy=true])]:opacity-50",
        ghost:
          "bg-transparent hover:bg-foreground/[0.08] hover:text-foreground [&:disabled:not([aria-busy=true])]:opacity-50",
        secondary:
          "bg-foreground/[0.06] text-foreground hover:bg-foreground/[0.1] [&:disabled:not([aria-busy=true])]:opacity-50",
      },
      size: {
        // md: Generar, selectores, botones de página y del panel.
        default: "h-8 gap-1.5 px-3.5 text-[13px] font-medium",
        // sm: chips y botones dentro de barras/grupos. Ícono de 14px.
        sm: "h-7 gap-1.5 px-2.5 text-xs font-medium [&_svg]:size-3.5",
        // lg: SOLO pagar o registrarse (Comprar, Mejorar a…, Crear cuenta).
        lg: "h-10 gap-2 px-5 text-sm font-semibold",
        // Texto por si el contenido es un número (paginación) en vez de un ícono.
        icon: "size-8 text-[13px] font-medium",
        // Icon button dentro de un grupo/toolbar o en una fila (menú `…`).
        "icon-sm": "size-7 text-xs font-medium",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
  /** Muestra un spinner y deshabilita el botón mientras está en curso. */
  loading?: boolean
}

// Envuelto en <span>: la regla que oculta íconos mientras `loading` está
// activo (`[&>svg]:hidden`) solo mira hijos DIRECTOS del botón, así el
// spinner (un svg, pero nieto) no se auto-oculta. Sin tamaño propio: toma el
// del ícono del botón (`[&_svg]:size-*` del size).
const Spinner = () => (
  <span aria-hidden className="inline-flex">
    <Loader2 className="animate-spin" />
  </span>
)

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      type,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button"
    // Con asChild, Slot exige UN único hijo → no agregamos un sibling (ni null).
    const showSpinner = loading && !asChild
    return (
      <Comp
        ref={ref}
        className={cn(
          buttonVariants({ variant, size, className }),
          // Mientras carga: ocultamos el ícono de verbo (hijo directo) y
          // mostramos el spinner en su lugar, mismo ancho del botón.
          showSpinner && "[&>svg]:hidden",
        )}
        {...props}
        {...(!asChild
          ? {
              type: type ?? "button",
              disabled: disabled || loading,
              "aria-busy": loading || undefined,
            }
          : {})}
      >
        {showSpinner ? (
          <>
            <Spinner />
            {children}
          </>
        ) : (
          children
        )}
      </Comp>
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
