import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const reactionsGetRouter = t.router({
  getReactionsGet: t.procedure
    .input(
      v.object({
        token: v.string(),
        channel: v.optional(v.string()),
        file: v.optional(v.string()),
        file_comment: v.optional(v.string()),
        full: v.optional(v.boolean()),
        timestamp: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({}),
        v.description('Schema for successful response from reactions.get method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
