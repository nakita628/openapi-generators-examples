import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsRepliesRouter = t.router({
  getConversationsReplies: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          channel: v.string(),
          ts: v.number(),
          latest: v.number(),
          oldest: v.number(),
          inclusive: v.boolean(),
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({
          has_more: v.optional(v.boolean()),
          messages: v.array(v.any()),
          ok: DefsOkTrueSchema,
        }),
        v.description('Schema for successful response from conversations.replies method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
