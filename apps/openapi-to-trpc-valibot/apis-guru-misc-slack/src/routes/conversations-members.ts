import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const conversationsMembersRouter = t.router({
  getConversationsMembers: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          channel: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({
          members: v.pipe(
            v.array(DefsUserIdSchema),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          response_metadata: v.strictObject({ next_cursor: v.string() }),
        }),
        v.description('Schema for successful response conversations.members method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
