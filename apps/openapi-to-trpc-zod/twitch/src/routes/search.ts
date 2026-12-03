import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchCategoriesResponseSchema, SearchChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchCategories: t.procedure
    .input(
      z.object({
        query: z.string(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(SearchCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchChannels: t.procedure
    .input(
      z.object({
        query: z.string(),
        live_only: z.boolean().exactOptional(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(SearchChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
