import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BaseItemDtoQueryResultSchema, ImageTypeSchema, ItemFieldsSchema } from '../components'

const t = initTRPC.create()

export const AlbumsRouter = t.router({
  getAlbumsItemIdInstantMix: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        enableImages: z.boolean().exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlbumsItemIdSimilar: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        excludeArtistIds: z.array(z.uuid()).exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
