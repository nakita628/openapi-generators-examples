import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChatPermissionsSchema } from '../components'

export const postRestrictChatMember = os
  .route({
    method: 'POST',
    path: '/restrictChatMember',
    description:
      'Use this method to restrict a user in a supergroup. The bot must be an administrator in the supergroup for this to work and must have the appropriate admin rights. Pass *True* for all permissions to lift restrictions from a user. Returns *True* on success.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
      ),
      permissions: ChatPermissionsSchema,
      'until_date?': type('number.integer').describe(
        'Date when restrictions will be lifted for the user, unix time. If user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever',
      ),
      user_id: type('number.integer').describe('Unique identifier of the target user'),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
