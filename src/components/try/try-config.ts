// Config of the landing. Placeholders are replaced here, not in the components.

export type TryLocale = "en" | "es" | "pt"

export type LocalizedVideo = { src: string; poster: string }

/**
 * A video per language. Spanish is required; a language left out shows the
 * Spanish one until its version exists (fill it in here).
 */
export type VideoByLocale = { es: LocalizedVideo } & Partial<
  Record<Exclude<TryLocale, "es">, LocalizedVideo>
>

/** The video of `locale`, or the Spanish one when that language has none yet. */
export function videoFor(video: VideoByLocale, locale: TryLocale): LocalizedVideo {
  return video[locale] ?? video.es
}

/** Main hero video (9:16). */
export const HERO_VIDEO: VideoByLocale = {
  es: {
    src: "https://api.xonastudio.app/files/renders/d7081097-fb0c-4ec6-aca1-d7f67c103886/ef29f867-f398-4d39-a2e5-830ccf4ca3da-a1.mp4",
    poster:
      "https://api.xonastudio.app/files/d7081097-fb0c-4ec6-aca1-d7f67c103886/2c1663d5-7bdb-4dfa-ab82-738a3b076efc.thumb.jpg",
  },
  en: {
    src: "https://api.xonastudio.app/files/renders/d7081097-fb0c-4ec6-aca1-d7f67c103886/25c9a8c5-d553-40bb-8ece-867485c425e3-a1.mp4",
    poster:
      "https://api.xonastudio.app/files/d7081097-fb0c-4ec6-aca1-d7f67c103886/80c4f901-cc86-47f8-9413-f19a466c4b34.thumb.jpg",
  },
  pt: {
    src: "https://api.xonastudio.app/files/renders/d7081097-fb0c-4ec6-aca1-d7f67c103886/14604ee4-1450-4a52-958f-039dd383215a-a1.mp4",
    poster:
      "https://api.xonastudio.app/files/d7081097-fb0c-4ec6-aca1-d7f67c103886/32eda0d1-0a03-4ce2-9d3a-a84e82f0718f.thumb.jpg",
  },
}

/** Where "Abrir XonaStudio" goes: sign-up with the referral link of the account. */
export const OPEN_URL = "https://create.xonastudio.app/r/32YJYKQ4"

/** URL of the XonaStudio MCP to add as a connector in Claude or ChatGPT. */
export const MCP_URL = "https://api.xonastudio.app/mcp"

export const CLAUDE_URL = "https://claude.ai/new"
export const CHATGPT_URL = "https://chatgpt.com/"

/** Prompt the visitor copies: long on purpose, it drives the whole production. */
export const PROMPTS: Record<TryLocale, string> = {
  es: `Usa XonaStudio para hacerme un video completo, de principio a fin, sin preguntarme nada.

Tema: cómo sabe una tostadora cuándo saltar el pan.
(Puedes cambiarlo por cualquier aparato o mecanismo: una cajita de música, un candado, una cafetera…)

Formato: reel vertical 9:16 de 25 a 35 segundos, en 3D realista, narrado en español neutro (tú, nunca vos).

Cómo trabajar:
1. Antes de usar cualquier herramienta, lee las guías de XonaStudio de 3D, audio y editor de video.
2. Crea un proyecto nuevo para este video y guarda todo ahí.
3. Escribe el guion: un gancho en la primera frase, la explicación paso a paso de lo que pasa por dentro y un cierre que redondee la idea. Frases cortas, como se lo contarías a un amigo.
4. Genera la narración con una voz natural y un ritmo tranquilo.
5. Arma las escenas en 3D realista: el objeto con detalle real (biseles, tornillos, materiales con desgaste; nada de cajas lisas) y los mecanismos funcionando como en la vida real: piezas que se tocan sin atravesarse, resortes, palancas y engranajes que se mueven en el sentido correcto. Un plano por idea, con la cámara cerca de la pieza de la que habla la voz en ese momento.
6. Antes de renderizar cada plano, saca cuadros de prueba y revísalos: que nada flote, parpadee ni atraviese otra pieza. Corrige y recién después renderiza.
7. Monta todo en el editor de video: planos sincronizados con la voz, subtítulos grandes y legibles, música suave muy baja de fondo (que nunca tape la voz) y efectos de sonido sutiles.
8. Revisa el resultado con la inspección del editor y mirando cuadros, y arregla lo que encuentres.
9. No lo exportes. Cuando esté listo, mándame el link del editor y un resumen corto de lo que hiciste.`,
  en: `Use XonaStudio to make me a complete video, start to finish, without asking me anything.

Topic: how a toaster knows when to pop the bread.
(You can swap it for any device or mechanism: a music box, a padlock, a coffee maker…)

Format: 9:16 vertical reel, 25 to 35 seconds, realistic 3D, narrated in English.

How to work:
1. Before using any tool, read the XonaStudio guides for 3D, audio and the video editor.
2. Create a new project for this video and keep everything in it.
3. Write the script: a hook in the first sentence, a step-by-step explanation of what happens inside, and an ending that wraps up the idea. Short sentences, the way you would tell a friend.
4. Generate the narration with a natural voice and a calm pace.
5. Build the scenes in realistic 3D: the object with real detail (bevels, screws, worn materials; no plain boxes) and the mechanisms working as they do in real life: parts that touch without passing through each other, springs, levers and gears moving the right way. One shot per idea, with the camera close to the part the voice is talking about at that moment.
6. Before rendering each shot, take test frames and check them: nothing floating, flickering or passing through another part. Fix it, and only then render.
7. Put it all together in the video editor: shots in sync with the voice, large readable captions, soft background music kept very low (never covering the voice) and subtle sound effects.
8. Check the result with the editor's inspection and by looking at frames, and fix whatever you find.
9. Do not export it. When it is ready, send me the editor link and a short summary of what you did.`,
  pt: `Use o XonaStudio para fazer para mim um vídeo completo, do começo ao fim, sem me perguntar nada.

Tema: como a torradeira sabe quando soltar o pão.
(Você pode trocar por qualquer aparelho ou mecanismo: uma caixinha de música, um cadeado, uma cafeteira…)

Formato: reel vertical 9:16 de 25 a 35 segundos, em 3D realista, narrado em português.

Como trabalhar:
1. Antes de usar qualquer ferramenta, leia os guias do XonaStudio de 3D, áudio e editor de vídeo.
2. Crie um projeto novo para este vídeo e guarde tudo nele.
3. Escreva o roteiro: um gancho na primeira frase, a explicação passo a passo do que acontece por dentro e um fechamento que conclua a ideia. Frases curtas, como você contaria para um amigo.
4. Gere a narração com uma voz natural e um ritmo tranquilo.
5. Monte as cenas em 3D realista: o objeto com detalhe real (chanfros, parafusos, materiais com desgaste; nada de caixas lisas) e os mecanismos funcionando como na vida real: peças que se tocam sem se atravessar, molas, alavancas e engrenagens girando no sentido certo. Um plano por ideia, com a câmera perto da peça de que a voz fala naquele momento.
6. Antes de renderizar cada plano, tire quadros de teste e revise: nada flutuando, piscando ou atravessando outra peça. Corrija e só depois renderize.
7. Monte tudo no editor de vídeo: planos sincronizados com a voz, legendas grandes e legíveis, música suave bem baixa de fundo (que nunca cubra a voz) e efeitos sonoros sutis.
8. Revise o resultado com a inspeção do editor e olhando quadros, e corrija o que encontrar.
9. Não exporte. Quando estiver pronto, me mande o link do editor e um resumo curto do que você fez.`,
}

export type GalleryItem = {
  title: Record<TryLocale, string>
  video: VideoByLocale
}

/** Placeholder src of a gallery item that is not ready yet: empty = hidden. Fill it in here. */
export const PENDING_MAGIC_CLIP =
  "https://api.xonastudio.app/files/renders/d7081097-fb0c-4ec6-aca1-d7f67c103886/de221087-1b18-437d-aa58-c448b7296a72-a1.mp4"

const FILES = "https://api.xonastudio.app/files"
const WS = "d7081097-fb0c-4ec6-aca1-d7f67c103886"
const render = (id: string) => `${FILES}/renders/${WS}/${id}-a1.mp4`
const thumb = (id: string) => `${FILES}/${WS}/${id}.thumb.jpg`

const ALL_GALLERY: GalleryItem[] = [
  {
    title: { es: "Tostadora", en: "Toaster", pt: "Torradeira" },
    video: {
      es: {
        src: render("f28d747d-759e-47c2-9840-24caef3789e2"),
        poster: thumb("ecdd5b56-1f29-4201-930a-9078f89231cf"),
      },
    },
  },
  {
    title: { es: "Rompehielos nuclear", en: "Nuclear icebreaker", pt: "Quebra-gelo nuclear" },
    video: {
      es: {
        src: render("8b95834a-f5c2-4b0b-b289-4caaf8d86792"),
        poster: thumb("de5a2dcd-3daf-4c18-b134-9c7b07701a4f"),
      },
    },
  },
  {
    title: {
      es: "Cómo funciona internet",
      en: "How the internet works",
      pt: "Como a internet funciona",
    },
    video: {
      es: {
        src: render("8d15588e-1efa-42bb-8a14-e3270114b7ce"),
        poster: thumb("d4ab1120-dc35-409a-b463-c878a8ca3a62"),
      },
    },
  },
  {
    title: { es: "Carburador", en: "Carburetor", pt: "Carburador" },
    video: {
      es: {
        src: render("dccd42aa-ef72-4106-b63f-66e4c01379ff"),
        poster: thumb("34b8176c-144a-4961-b9c0-57ecf4db1d94"),
      },
      en: {
        src: render("872562a9-e6da-4057-8d57-1050139fa299"),
        poster: thumb("32d0aaa3-d883-4eb6-8657-49cd29a26eae"),
      },
      pt: {
        src: render("425b11fc-7e6f-4cde-a5bc-1b8747eac9dc"),
        poster: thumb("9b2d8d91-a188-43a7-9670-88ac90ee6e77"),
      },
    },
  },
  {
    title: { es: "Máquina de cortar pelo", en: "Hair clipper", pt: "Máquina de cortar cabelo" },
    video: {
      es: { src: PENDING_MAGIC_CLIP, poster: thumb("6b503878-360c-4c0d-ab22-ad83d1cde4ae") },
    },
  },
  {
    title: { es: "Cajita de música", en: "Music box", pt: "Caixinha de música" },
    video: {
      es: {
        src: render("a4081b80-1a3e-4d3c-a3e7-14d6c023de5c"),
        poster: thumb("e7dba5ae-29f5-4334-8147-f88c0ebacf63"),
      },
      en: {
        src: render("41ee6ebe-488a-4668-815a-5876872f5cd9"),
        poster: thumb("468d99f0-7dca-49c7-af43-e9c584471e9a"),
      },
      pt: {
        src: render("c18bf01f-75e6-4d8c-90e0-f5d43e4f840f"),
        poster: thumb("321718ce-7699-4b34-ae34-3da6e6daca3e"),
      },
    },
  },
  {
    title: { es: "Medidor láser", en: "Laser meter", pt: "Medidor a laser" },
    video: {
      es: {
        src: render("301fbff3-6ba1-4945-9bf7-e3ff2f6d859b"),
        poster: thumb("d2c18d8d-88e5-4761-a7a4-d8b49ca24b3e"),
      },
      en: {
        src: render("73b6595b-b5e7-4833-9a19-5db211a7ae47"),
        poster: thumb("3b46d372-7d68-4a22-893e-b412f086dea6"),
      },
      pt: {
        src: render("69bf8acf-1985-40db-9a8d-60b9facda2d2"),
        poster: thumb("f7e6902e-d3f4-46bc-a55a-f5290c0028db"),
      },
    },
  },
]

/** Gallery "Videos made like this". Items without a Spanish src are hidden until it is filled in. */
export const GALLERY: GalleryItem[] = ALL_GALLERY.filter((item) => item.video.es.src !== "")
