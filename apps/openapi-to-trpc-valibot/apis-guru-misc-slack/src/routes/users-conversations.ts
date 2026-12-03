import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const usersConversationsRouter = t.router({
  getUsersConversations: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          user: v.string(),
          types: v.string(),
          exclude_archived: v.boolean(),
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.looseObject({
          channels: v.pipe(
            v.array(ObjsConversationSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
        }),
        v.description(
          'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
