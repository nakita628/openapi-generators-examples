import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChatPermissionsSchema } from '../components'

export const postSetChatPermissions = os
  .route({
    method: 'POST',
    path: '/setChatPermissions',
    description:
      'Use this method to set default chat permissions for all members. The bot must be an administrator in the group or a supergroup for this to work and must have the *can\\_restrict\\_members* admin rights. Returns *True* on success.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
      ),
      permissions: ChatPermissionsSchema,
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
