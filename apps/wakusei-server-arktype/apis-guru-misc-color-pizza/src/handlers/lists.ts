import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListDescriptionSchema } from '../components'

export const getLists = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
