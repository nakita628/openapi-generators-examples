import { os } from '@orpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

export const postEditMessageReplyMarkup = os
  .route({
    method: 'POST',
    path: '/editMessageReplyMarkup',
    description:
      'Use this method to edit only the reply markup of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
  })
  .input(
    type({
      'chat_id?': type('number.integer | string').describe(
        'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      'message_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
      ),
      'reply_markup?': InlineKeyboardMarkupSchema,
    }),
  )
  .output(type({ ok: 'boolean', result: type(MessageSchema).or('boolean') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
