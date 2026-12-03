import { os } from '@orpc/server'
import * as z from 'zod'

export const postSetChatDescription = os
  .route({
    method: 'POST',
    path: '/setChatDescription',
    description:
      'Use this method to change the description of a group, a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.',
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      description: z
        .string()
        .meta({ description: 'New chat description, 0-255 characters' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
