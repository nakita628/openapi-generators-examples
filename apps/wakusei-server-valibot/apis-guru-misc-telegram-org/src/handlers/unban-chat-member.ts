import { os } from '@orpc/server'
import * as v from 'valibot'

export const postUnbanChatMember = os
  .route({
    method: 'POST',
    path: '/unbanChatMember',
    description:
      "Use this method to unban a previously kicked user in a supergroup or channel. The user will **not** return to the group or channel automatically, but will be able to join via link, etc. The bot must be an administrator for this to work. By default, this method guarantees that after the call the user is not a member of the chat, but will be able to join it. So if the user is a member of the chat they will also be **removed** from the chat. If you don't want this, use the parameter *only\\_if\\_banned*. Returns *True* on success.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
