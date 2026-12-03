import { os } from '@orpc/server'
import * as z from 'zod'

export const postSetChatTitle = os
  .route({
    method: 'POST',
    path: '/setChatTitle',
    description:
      "Use this method to change the title of a chat. Titles can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.",
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      title: z.string().meta({ description: 'New chat title, 1-255 characters' }),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
