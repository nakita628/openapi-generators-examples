import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ColorSchema, ListDescriptionSchema, PossibleListsSchema } from './components'

export const contract = {
  get: oc
    .route({ method: 'GET', path: '/', summary: 'Get all colors of the default color name list' })
    .input(
      type({
        'list?': PossibleListsSchema,
        'values?': type('string'),
        'noduplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'colors?': type(ColorSchema).array(), 'paletteTitle?': 'string' })),
  getLists: oc
    .route({
      method: 'GET',
      path: '/lists/',
      summary: 'Get all colors of the default color name list',
    })
    .output(
      type({
        'listDescriptions?': type({
          'basic?': ListDescriptionSchema,
          'bestOf?': ListDescriptionSchema,
          'chineseTraditional?': ListDescriptionSchema,
          'default?': ListDescriptionSchema,
          'french?': ListDescriptionSchema,
          'html?': ListDescriptionSchema,
          'japaneseTraditional?': ListDescriptionSchema,
          'leCorbusier?': ListDescriptionSchema,
          'nbsIscc?': ListDescriptionSchema,
          'ntc?': ListDescriptionSchema,
          'osxcrayons?': ListDescriptionSchema,
          'ral?': ListDescriptionSchema,
          'ridgway?': ListDescriptionSchema,
          'risograph?': ListDescriptionSchema,
          'sanzoWadaI?': ListDescriptionSchema,
          'thesaurus?': ListDescriptionSchema,
          'werner?': ListDescriptionSchema,
          'wikipedia?': ListDescriptionSchema,
          'windows?': ListDescriptionSchema,
          'x11?': ListDescriptionSchema,
          'xkcd?': ListDescriptionSchema,
        }),
        'localAvailableColorNameLists?': 'string[]',
      }),
    ),
  getNames: oc
    .route({
      method: 'GET',
      path: '/names/',
      summary: 'Get all colors of the default color name list',
    })
    .input(type({ name: type('string'), 'list?': PossibleListsSchema }))
    .output(type({ 'colors?': type(ColorSchema).array(), 'paletteTitle?': 'string' })),
  getSwatch: oc
    .route({ method: 'GET', path: '/swatch/', summary: 'Generate a color swatch for any color' })
    .input(type({ color: type('string'), 'name?': type('string') })),
}
