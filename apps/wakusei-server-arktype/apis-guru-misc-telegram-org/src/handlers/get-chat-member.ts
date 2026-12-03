import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChatMemberSchema } from '../components'

export const postGetChatMember = os
  .route({
    method: 'POST',
    path: '/getChatMember',
    description:
      'Use this method to get information about a member of a chat. Returns a [ChatMember](https://core.telegram.org/bots/api/#chatmember) object on success.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
      ),
      user_id: type('number.integer').describe('Unique identifier of the target user'),
    }),
  )
  .output(type({ ok: 'boolean', result: ChatMemberSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
