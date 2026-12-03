import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BigOvenModelAPI2CollectionInfoSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const collectionRouter = t.router({
  getCollectionId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        rpp: z.int32().exactOptional(),
        pg: z.int32().exactOptional(),
        test: z.boolean().exactOptional(),
        sessionForLogging: z.string().exactOptional(),
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionIdMeta: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(BigOvenModelAPI2CollectionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
