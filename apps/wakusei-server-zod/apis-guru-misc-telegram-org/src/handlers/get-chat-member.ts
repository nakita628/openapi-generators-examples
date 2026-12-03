import { os } from '@orpc/server'
import * as z from 'zod'
import { ChatMemberSchema } from '../components'

export const postGetChatMember = os
  .route({
    method: 'POST',
    path: '/getChatMember',
    description:
      'Use this method to get information about a member of a chat. Returns a [ChatMember](https://core.telegram.org/bots/api/#chatmember) object on success.',
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        }),
      user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: ChatMemberSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
