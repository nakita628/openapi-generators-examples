import { os } from '@orpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, PollSchema } from '../components'

export const postStopPoll = os
  .route({
    method: 'POST',
    path: '/stopPoll',
    description:
      'Use this method to stop a poll which was sent by the bot. On success, the stopped [Poll](https://core.telegram.org/bots/api/#poll) with the final results is returned.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      message_id: type('number.integer').describe(
        'Identifier of the original message with the poll',
      ),
      'reply_markup?': InlineKeyboardMarkupSchema,
    }),
  )
  .output(type({ ok: 'boolean', result: PollSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
