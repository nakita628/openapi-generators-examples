import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageEntitySchema,
  MessageIdSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

export const postCopyMessage = os
  .route({
    method: 'POST',
    path: '/copyMessage',
    description:
      "Use this method to copy messages of any kind. The method is analogous to the method [forwardMessages](https://core.telegram.org/bots/api/#forwardmessages), but the copied message doesn't have a link to the original message. Returns the [MessageId](https://core.telegram.org/bots/api/#messageid) of the sent message on success.",
  })
  .input(
    type({
      'allow_sending_without_reply?': type('boolean').describe(
        'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      ),
      'caption?': type('string').describe(
        'New caption for media, 0-1024 characters after entities parsing. If not specified, the original caption is kept',
      ),
      'caption_entities?': type(MessageEntitySchema)
        .array()
        .describe(
          'List of special entities that appear in the new caption, which can be specified instead of *parse\\_mode*',
        ),
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'disable_notification?': type('boolean').describe(
        'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      ),
      from_chat_id: type('number.integer | string').describe(
        'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
      ),
      message_id: type('number.integer').describe(
        'Message identifier in the chat specified in *from\\_chat\\_id*',
      ),
      'parse_mode?': type('string').describe(
        'Mode for parsing entities in the new caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
    }),
  )
  .output(type({ ok: 'boolean', result: MessageIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
