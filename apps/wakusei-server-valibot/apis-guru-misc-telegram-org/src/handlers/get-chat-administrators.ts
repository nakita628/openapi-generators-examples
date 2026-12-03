import { os } from '@orpc/server'
import * as v from 'valibot'
import { ChatMemberSchema } from '../components'

export const postGetChatAdministrators = os
  .route({
    method: 'POST',
    path: '/getChatAdministrators',
    description:
      'Use this method to get a list of administrators in a chat. On success, returns an Array of [ChatMember](https://core.telegram.org/bots/api/#chatmember) objects that contains information about all chat administrators except other bots. If the chat is a group or a supergroup and no administrators were appointed, only the creator will be returned.',
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(ChatMemberSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
