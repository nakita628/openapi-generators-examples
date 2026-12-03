import { os } from '@orpc/server'
import * as v from 'valibot'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

export const postEditMessageReplyMarkup = os
  .route({
    method: 'POST',
    path: '/editMessageReplyMarkup',
    description:
      'Use this method to edit only the reply markup of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
  })
  .input(
    v.partial(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        inline_message_id: v.pipe(
          v.string(),
          v.description(
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          ),
        ),
        message_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
          ),
        ),
        reply_markup: InlineKeyboardMarkupSchema,
      }),
    ),
  )
  .output(
    v.object({
      ok: v.optional(v.boolean(), true),
      result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
