import { os } from '@orpc/server'
import * as z from 'zod'

export const postGetChatMembersCount = os
  .route({
    method: 'POST',
    path: '/getChatMembersCount',
    description:
      'Use this method to get the number of members in a chat. Returns *Int* on success.',
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
        }),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.int() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
