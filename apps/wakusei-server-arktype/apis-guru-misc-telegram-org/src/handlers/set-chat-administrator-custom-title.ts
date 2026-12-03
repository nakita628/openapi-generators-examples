import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSetChatAdministratorCustomTitle = os
  .route({
    method: 'POST',
    path: '/setChatAdministratorCustomTitle',
    description:
      'Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns *True* on success.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
      ),
      custom_title: type('string').describe(
        'New custom title for the administrator; 0-16 characters, emoji are not allowed',
      ),
      user_id: type('number.integer').describe('Unique identifier of the target user'),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
