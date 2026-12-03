import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUnbanChatMember = os
  .route({
    method: 'POST',
    path: '/unbanChatMember',
    description:
      "Use this method to unban a previously kicked user in a supergroup or channel. The user will **not** return to the group or channel automatically, but will be able to join via link, etc. The bot must be an administrator for this to work. By default, this method guarantees that after the call the user is not a member of the chat, but will be able to join it. So if the user is a member of the chat they will also be **removed** from the chat. If you don't want this, use the parameter *only\\_if\\_banned*. Returns *True* on success.",
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target group or username of the target supergroup or channel (in the format `@username`)',
      ),
      'only_if_banned?': type('boolean').describe('Do nothing if the user is not banned'),
      user_id: type('number.integer').describe('Unique identifier of the target user'),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
