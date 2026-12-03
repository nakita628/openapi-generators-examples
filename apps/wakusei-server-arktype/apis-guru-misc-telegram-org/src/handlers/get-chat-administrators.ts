import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChatMemberSchema } from '../components'

export const postGetChatAdministrators = os
  .route({
    method: 'POST',
    path: '/getChatAdministrators',
    description:
      'Use this method to get a list of administrators in a chat. On success, returns an Array of [ChatMember](https://core.telegram.org/bots/api/#chatmember) objects that contains information about all chat administrators except other bots. If the chat is a group or a supergroup and no administrators were appointed, only the creator will be returned.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
      ),
    }),
  )
  .output(type({ ok: 'boolean', result: type(ChatMemberSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
