import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ItemFieldsSchema,
  RecommendationDtoSchema,
} from '../components'

const t = initTRPC.create()

export const MoviesRouter = t.router({
  getMoviesItemIdSimilar: t.procedure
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
  getMoviesRecommendations: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        categoryLimit: z.int32().default(5).exactOptional(),
        itemLimit: z.int32().default(8).exactOptional(),
      }),
    )
    .output(z.array(RecommendationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
