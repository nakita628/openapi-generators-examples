import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDescriptionSchema } from '../components'

export const getLists = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
