import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ColorSchema, ListDescriptionSchema, PossibleListsSchema } from './components'

export const contract = {
  get: oc
    .route({ method: 'GET', path: '/', summary: 'Get all colors of the default color name list' })
    .input(
      v.object({
        list: v.optional(PossibleListsSchema),
        values: v.optional(v.string()),
        noduplicates: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ colors: v.array(ColorSchema), paletteTitle: v.string() }))),
  getLists: oc
    .route({
      method: 'GET',
      path: '/lists/',
      summary: 'Get all colors of the default color name list',
    })
    .output(
      v.partial(
        v.object({
          listDescriptions: v.partial(
            v.object({
              basic: ListDescriptionSchema,
              bestOf: ListDescriptionSchema,
              chineseTraditional: ListDescriptionSchema,
              default: ListDescriptionSchema,
              french: ListDescriptionSchema,
              html: ListDescriptionSchema,
              japaneseTraditional: ListDescriptionSchema,
              leCorbusier: ListDescriptionSchema,
              nbsIscc: ListDescriptionSchema,
              ntc: ListDescriptionSchema,
              osxcrayons: ListDescriptionSchema,
              ral: ListDescriptionSchema,
              ridgway: ListDescriptionSchema,
              risograph: ListDescriptionSchema,
              sanzoWadaI: ListDescriptionSchema,
              thesaurus: ListDescriptionSchema,
              werner: ListDescriptionSchema,
              wikipedia: ListDescriptionSchema,
              windows: ListDescriptionSchema,
              x11: ListDescriptionSchema,
              xkcd: ListDescriptionSchema,
            }),
          ),
          localAvailableColorNameLists: v.array(v.string()),
        }),
      ),
    ),
  getNames: oc
    .route({
      method: 'GET',
      path: '/names/',
      summary: 'Get all colors of the default color name list',
    })
    .input(v.object({ name: v.string(), list: v.optional(PossibleListsSchema) }))
    .output(v.partial(v.object({ colors: v.array(ColorSchema), paletteTitle: v.string() }))),
  getSwatch: oc
    .route({ method: 'GET', path: '/swatch/', summary: 'Generate a color swatch for any color' })
    .input(v.object({ color: v.string(), name: v.optional(v.string()) })),
}
