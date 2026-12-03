import { os } from '@orpc/server'
import * as z from 'zod'
import { InlineKeyboardMarkupSchema, PollSchema } from '../components'

export const postStopPoll = os
  .route({
    method: 'POST',
    path: '/stopPoll',
    description:
      'Use this method to stop a poll which was sent by the bot. On success, the stopped [Poll](https://core.telegram.org/bots/api/#poll) with the final results is returned.',
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      message_id: z.int().meta({ description: 'Identifier of the original message with the poll' }),
      reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: PollSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
