import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const unbanChatMemberRouter = t.router({
  postUnbanChatMember: t.procedure
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target group or username of the target supergroup or channel (in the format `@username`)',
          ),
        ),
        only_if_banned: v.optional(
          v.pipe(v.boolean(), v.description('Do nothing if the user is not banned')),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the target user'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
