import { os } from '@orpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, MessageEntitySchema, MessageSchema } from '../components'

export const postEditMessageText = os
  .route({
    method: 'POST',
    path: '/editMessageText',
    description:
      'Use this method to edit text and [game](https://core.telegram.org/bots/api/#games) messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
  })
  .input(
    type({
      'chat_id?': type('number.integer | string').describe(
        'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'disable_web_page_preview?': type('boolean').describe(
        'Disables link previews for links in this message',
      ),
      'entities?': type(MessageEntitySchema)
        .array()
        .describe(
          'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
        ),
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      'message_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
      ),
      'parse_mode?': type('string').describe(
        'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      ),
      'reply_markup?': InlineKeyboardMarkupSchema,
      text: type('string').describe(
        'New text of the message, 1-4096 characters after entities parsing',
      ),
    }),
  )
  .output(type({ ok: 'boolean', result: type(MessageSchema).or('boolean') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
