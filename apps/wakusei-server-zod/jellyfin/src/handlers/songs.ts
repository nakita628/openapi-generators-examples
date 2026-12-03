import { os } from '@orpc/server'
import * as z from 'zod'
import { BaseItemDtoQueryResultSchema, ImageTypeSchema, ItemFieldsSchema } from '../components'

export const getSongsItemIdInstantMix = os
  .route({
    method: 'GET',
    path: '/Songs/{itemId}/InstantMix',
    tags: ['InstantMix'],
    summary: 'Creates an instant playlist based on a given song.',
    successDescription: 'Instant playlist returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      userId: z.uuid().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
