import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSetChatDescription = os
  .route({
    method: 'POST',
    path: '/setChatDescription',
    description:
      'Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'description?': type('string').describe('New chat description, 0-255 characters'),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
