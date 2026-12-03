import { os } from '@orpc/server'
import * as z from 'zod'

export const postKickChatMember = os
  .route({
    method: 'POST',
    path: '/kickChatMember',
    description:
      'Use this method to kick a user from a group, a supergroup or a channel. In the case of supergroups and channels, the user will not be able to return to the group on their own using invite links, etc., unless [unbanned](https://core.telegram.org/bots/api/#unbanchatmember) first. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.',
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target group or username of the target supergroup or channel (in the format `@channelusername`)',
        }),
      until_date: z
        .int()
        .meta({
          description:
            'Date when the user will be unbanned, unix time. If user is banned for more than 366 days or less than 30 seconds from the current time they are considered to be banned forever',
        })
        .exactOptional(),
      user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
