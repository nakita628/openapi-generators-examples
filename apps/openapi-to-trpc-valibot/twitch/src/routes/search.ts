import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchCategoriesResponseSchema, SearchChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchCategories: t.procedure
    .input(
      v.object({
        query: v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(SearchCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchChannels: t.procedure
    .input(
      v.object({
        query: v.string(),
        live_only: v.optional(v.boolean()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(SearchChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
