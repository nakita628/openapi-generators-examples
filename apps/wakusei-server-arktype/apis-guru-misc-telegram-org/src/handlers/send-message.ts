import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageEntitySchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

export const postSendMessage = os
  .route({
    method: 'POST',
    path: '/sendMessage',
    description:
      'Use this method to send text messages. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .input(
    type({
      'allow_sending_without_reply?': type('boolean').describe(
        'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      ),
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'disable_notification?': type('boolean').describe(
        'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      ),
      'disable_web_page_preview?': type('boolean').describe(
        'Disables link previews for links in this message',
      ),
      'entities?': type(MessageEntitySchema)
        .array()
        .describe(
          'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
        ),
      'parse_mode?': type('string').describe(
        'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      ),
      'reply_markup?': type(
        type(type(InlineKeyboardMarkupSchema).or(ReplyKeyboardMarkupSchema)).or(
          ReplyKeyboardRemoveSchema,
        ),
      )
        .or(ForceReplySchema)
        .describe(
          'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
        ),
      'reply_to_message_id?': type('number.integer').describe(
        'If the message is a reply, ID of the original message',
      ),
      text: type('string').describe(
        'Text of the message to be sent, 1-4096 characters after entities parsing',
      ),
    }),
  )
  .output(type({ ok: 'boolean', result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
