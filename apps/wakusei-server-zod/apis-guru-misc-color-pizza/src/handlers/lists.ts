import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDescriptionSchema } from '../components'

export const getLists = os
  .route({
    method: 'GET',
    path: '/lists/',
    summary: 'Get all colors of the default color name list',
  })
  .output(
    z.object({
      listDescriptions: z
        .object({
          basic: ListDescriptionSchema.exactOptional(),
          bestOf: ListDescriptionSchema.exactOptional(),
          chineseTraditional: ListDescriptionSchema.exactOptional(),
          default: ListDescriptionSchema.exactOptional(),
          french: ListDescriptionSchema.exactOptional(),
          html: ListDescriptionSchema.exactOptional(),
          japaneseTraditional: ListDescriptionSchema.exactOptional(),
          leCorbusier: ListDescriptionSchema.exactOptional(),
          nbsIscc: ListDescriptionSchema.exactOptional(),
          ntc: ListDescriptionSchema.exactOptional(),
          osxcrayons: ListDescriptionSchema.exactOptional(),
          ral: ListDescriptionSchema.exactOptional(),
          ridgway: ListDescriptionSchema.exactOptional(),
          risograph: ListDescriptionSchema.exactOptional(),
          sanzoWadaI: ListDescriptionSchema.exactOptional(),
          thesaurus: ListDescriptionSchema.exactOptional(),
          werner: ListDescriptionSchema.exactOptional(),
          wikipedia: ListDescriptionSchema.exactOptional(),
          windows: ListDescriptionSchema.exactOptional(),
          x11: ListDescriptionSchema.exactOptional(),
          xkcd: ListDescriptionSchema.exactOptional(),
        })
        .exactOptional(),
      localAvailableColorNameLists: z.array(z.string()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
