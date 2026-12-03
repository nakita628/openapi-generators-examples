import * as v from 'valibot'

export const ColorSchema = v.partial(
  v.object({
    distance: v.number(),
    hex: v.string(),
    hsl: v.partial(v.object({ h: v.number(), l: v.number(), s: v.number() })),
    lab: v.partial(v.object({ a: v.number(), b: v.number(), l: v.number() })),
    luminance: v.number(),
    luminanceWCAG: v.number(),
    name: v.string(),
    requestedHex: v.string(),
    rgb: v.partial(
      v.object({
        b: v.pipe(v.number(), v.integer()),
        g: v.pipe(v.number(), v.integer()),
        r: v.pipe(v.number(), v.integer()),
      }),
    ),
    svg: v.string(),
    svgNamed: v.string(),
    swatchImg: v.object({}),
  }),
)

export type ColorSchema = v.InferOutput<typeof ColorSchema>

export const ColorBaseSchema = v.partial(
  v.object({
    hex: v.string(),
    hsl: v.partial(v.object({ h: v.number(), l: v.number(), s: v.number() })),
    lab: v.partial(v.object({ a: v.number(), b: v.number(), l: v.number() })),
    luminance: v.number(),
    luminanceWCAG: v.number(),
    name: v.string(),
    rgb: v.partial(
      v.object({
        b: v.pipe(v.number(), v.integer()),
        g: v.pipe(v.number(), v.integer()),
        r: v.pipe(v.number(), v.integer()),
      }),
    ),
    swatchImg: v.partial(v.object({ svg: v.string(), svgNamed: v.string() })),
  }),
)

export type ColorBaseSchema = v.InferOutput<typeof ColorBaseSchema>

export const ErrorSchema = v.partial(v.object({ message: v.string(), status: v.string() }))

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const ListDescriptionSchema = v.partial(
  v.object({
    colorCount: v.pipe(v.number(), v.integer()),
    description: v.string(),
    key: v.string(),
    license: v.string(),
    source: v.string(),
    title: v.string(),
    url: v.string(),
  }),
)

export type ListDescriptionSchema = v.InferOutput<typeof ListDescriptionSchema>

export const PossibleListsSchema = v.picklist([
  'default',
  'bestOf',
  'wikipedia',
  'french',
  'ridgway',
  'risograph',
  'basic',
  'chineseTraditional',
  'html',
  'japaneseTraditional',
  'leCorbusier',
  'nbsIscc',
  'ntc',
  'osxcrayons',
  'ral',
  'sanzoWadaI',
  'thesaurus',
  'werner',
  'windows',
  'x11',
  'xkcd',
])

export type PossibleListsSchema = v.InferOutput<typeof PossibleListsSchema>
