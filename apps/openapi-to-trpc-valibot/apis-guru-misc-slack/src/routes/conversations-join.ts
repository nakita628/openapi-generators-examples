import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsJoinRouter = t.router({
  postConversationsJoin: t.procedure
    .output(
      v.pipe(
        v.strictObject({
          channel: ObjsConversationSchema,
          ok: DefsOkTrueSchema,
          response_metadata: v.optional(
            v.partial(
              v.object({
                warnings: v.pipe(
                  v.array(v.string()),
                  v.minLength(1),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
          ),
          warning: v.optional(v.string()),
        }),
        v.description('Schema for successful response from conversations.join method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
