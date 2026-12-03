import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const suggestRouter = t.router({
  getSuggestV1Type: t.procedure
    .input(
      v.object({
        type: v.picklist(['entity', 'category', 'publisher', 'dataset', 'question']),
        query: v.string(),
        limit: v.optional(v.number(), 5),
        variable_id: v.optional(v.string()),
        app_token: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
