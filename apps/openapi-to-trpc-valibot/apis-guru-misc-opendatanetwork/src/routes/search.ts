import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchV1Dataset: t.procedure
    .input(
      v.object({
        entity_id: v.optional(v.string()),
        dataset_id: v.optional(v.string()),
        limit: v.optional(v.number(), 10),
        offset: v.optional(v.number()),
        app_token: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchV1Question: t.procedure
    .input(
      v.object({
        query: v.string(),
        limit: v.optional(v.number(), 10),
        offset: v.optional(v.number()),
        app_token: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
