import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGetChatMembersCount = os
  .route({
    method: 'POST',
    path: '/getChatMembersCount',
    description:
      'Use this method to get the number of members in a chat. Returns *Int* on success.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
      ),
    }),
  )
  .output(type({ ok: 'boolean', result: 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
