import { os } from '@orpc/server'
import * as z from 'zod'

export const postLeaveChat = os
  .route({
    method: 'POST',
    path: '/leaveChat',
    description:
      'Use this method for your bot to leave a group, supergroup or channel. Returns *True* on success.',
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
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
