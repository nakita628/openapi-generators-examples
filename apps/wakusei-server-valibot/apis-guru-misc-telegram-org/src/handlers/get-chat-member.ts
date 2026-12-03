import { os } from '@orpc/server'
import * as v from 'valibot'
import { ChatMemberSchema } from '../components'

export const postGetChatMember = os
  .route({
    method: 'POST',
    path: '/getChatMember',
    description:
      'Use this method to get information about a member of a chat. Returns a [ChatMember](https://core.telegram.org/bots/api/#chatmember) object on success.',
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        ),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier of the target user'),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: ChatMemberSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
