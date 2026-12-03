import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSetChatTitle = os
  .route({
    method: 'POST',
    path: '/setChatTitle',
    description:
      "Use this method to change the title of a chat. Titles can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.",
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      title: type('string').describe('New chat title, 1-255 characters'),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
