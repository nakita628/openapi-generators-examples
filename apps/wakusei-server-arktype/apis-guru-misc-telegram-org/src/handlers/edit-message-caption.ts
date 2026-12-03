import { os } from '@orpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, MessageEntitySchema, MessageSchema } from '../components'

export const postEditMessageCaption = os
  .route({
    method: 'POST',
    path: '/editMessageCaption',
    description:
      'Use this method to edit captions of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
  })
  .input(
    type({
      'caption?': type('string').describe(
        'New caption of the message, 0-1024 characters after entities parsing',
      ),
      'caption_entities?': type(MessageEntitySchema)
        .array()
        .describe(
          'List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
        ),
      'chat_id?': type('number.integer | string').describe(
        'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      'message_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
      ),
      'parse_mode?': type('string').describe(
        'Mode for parsing entities in the message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      ),
      'reply_markup?': InlineKeyboardMarkupSchema,
    }),
  )
  .output(type({ ok: 'boolean', result: type(MessageSchema).or('boolean') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
