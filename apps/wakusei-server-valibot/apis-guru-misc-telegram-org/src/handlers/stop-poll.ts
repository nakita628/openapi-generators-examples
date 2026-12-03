import { os } from '@orpc/server'
import * as v from 'valibot'
import { InlineKeyboardMarkupSchema, PollSchema } from '../components'

export const postStopPoll = os
  .route({
    method: 'POST',
    path: '/stopPoll',
    description:
      'Use this method to stop a poll which was sent by the bot. On success, the stopped [Poll](https://core.telegram.org/bots/api/#poll) with the final results is returned.',
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      message_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Identifier of the original message with the poll'),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: PollSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
