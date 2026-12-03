import * as v from 'valibot'

export const AxisSchema = v.pipe(
  v.partial(
    v.object({
      end: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('maximum value'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('minimum value'),
      ),
      tag: v.pipe(v.string(), v.description('tag name.')),
    }),
  ),
  v.description('Metadata for a variable font axis.'),
)

export type AxisSchema = v.InferOutput<typeof AxisSchema>

export const WebfontSchema = v.pipe(
  v.partial(
    v.object({
      axes: v.pipe(v.array(AxisSchema), v.description('Axis for variable fonts.')),
      category: v.pipe(v.string(), v.description('The category of the font.')),
      family: v.pipe(v.string(), v.description('The name of the font.')),
      files: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The font files (with all supported scripts) for each one of the available variants, as a key : value map.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description('This kind represents a webfont object in the webfonts service.'),
      ),
      lastModified: v.pipe(
        v.string(),
        v.description('The date (format "yyyy-MM-dd") the font was modified for the last time.'),
      ),
      menu: v.pipe(
        v.string(),
        v.description(
          'Font URL for menu subset, a subset of the font that is enough to display the font name',
        ),
      ),
      subsets: v.pipe(v.array(v.string()), v.description('The scripts supported by the font.')),
      variants: v.pipe(v.array(v.string()), v.description('The available variants for the font.')),
      version: v.pipe(v.string(), v.description('The font version.')),
    }),
  ),
  v.description('Metadata describing a family of fonts.'),
)

export type WebfontSchema = v.InferOutput<typeof WebfontSchema>

export const WebfontListSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(WebfontSchema),
        v.description('The list of fonts currently served by the Google Fonts API.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description('This kind represents a list of webfont objects in the webfonts service.'),
      ),
    }),
  ),
  v.description('Response containing the list of fonts currently served by the Google Fonts API.'),
)

export type WebfontListSchema = v.InferOutput<typeof WebfontListSchema>
