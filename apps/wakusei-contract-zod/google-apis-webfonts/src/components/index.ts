import * as z from 'zod'

export const AxisSchema = z
  .object({
    end: z.float32().meta({ description: 'maximum value' }).exactOptional(),
    start: z.float32().meta({ description: 'minimum value' }).exactOptional(),
    tag: z.string().meta({ description: 'tag name.' }).exactOptional(),
  })
  .meta({ description: 'Metadata for a variable font axis.' })

export type AxisSchema = z.infer<typeof AxisSchema>

export const WebfontSchema = z
  .object({
    axes: z.array(AxisSchema).meta({ description: 'Axis for variable fonts.' }).exactOptional(),
    category: z.string().meta({ description: 'The category of the font.' }).exactOptional(),
    family: z.string().meta({ description: 'The name of the font.' }).exactOptional(),
    files: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The font files (with all supported scripts) for each one of the available variants, as a key : value map.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This kind represents a webfont object in the webfonts service.' })
      .exactOptional(),
    lastModified: z
      .string()
      .meta({
        description: 'The date (format "yyyy-MM-dd") the font was modified for the last time.',
      })
      .exactOptional(),
    menu: z
      .string()
      .meta({
        description:
          'Font URL for menu subset, a subset of the font that is enough to display the font name',
      })
      .exactOptional(),
    subsets: z
      .array(z.string())
      .meta({ description: 'The scripts supported by the font.' })
      .exactOptional(),
    variants: z
      .array(z.string())
      .meta({ description: 'The available variants for the font.' })
      .exactOptional(),
    version: z.string().meta({ description: 'The font version.' }).exactOptional(),
  })
  .meta({ description: 'Metadata describing a family of fonts.' })

export type WebfontSchema = z.infer<typeof WebfontSchema>

export const WebfontListSchema = z
  .object({
    items: z
      .array(WebfontSchema)
      .meta({ description: 'The list of fonts currently served by the Google Fonts API.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description: 'This kind represents a list of webfont objects in the webfonts service.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response containing the list of fonts currently served by the Google Fonts API.',
  })

export type WebfontListSchema = z.infer<typeof WebfontListSchema>
