import { os } from '@orpc/server'
import * as z from 'zod'

export const postSetChatAdministratorCustomTitle = os
  .route({
    method: 'POST',
    path: '/setChatAdministratorCustomTitle',
    description:
      'Use this method to set a custom title for an administrator in a supergroup promoted by the bot. Returns *True* on success.',
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        }),
      custom_title: z
        .string()
        .meta({
          description:
            'New custom title for the administrator; 0-16 characters, emoji are not allowed',
        }),
      user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
