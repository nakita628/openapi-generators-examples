import { os } from '@orpc/server'
import * as z from 'zod'
import { ChatPermissionsSchema } from '../components'

export const postSetChatPermissions = os
  .route({
    method: 'POST',
    path: '/setChatPermissions',
    description:
      'Use this method to set default chat permissions for all members. The bot must be an administrator in the group or a supergroup for this to work and must have the *can\\_restrict\\_members* admin rights. Returns *True* on success.',
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        }),
      permissions: ChatPermissionsSchema,
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
