import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageEntitySchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

const t = initTRPC.create()

export const sendMessageRouter = t.router({
  postSendMessage: t.procedure
    .input(
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        disable_web_page_preview: v.optional(
          v.pipe(v.boolean(), v.description('Disables link previews for links in this message')),
        ),
        entities: v.optional(
          v.pipe(
            v.array(MessageEntitySchema),
            v.description(
              'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
            ),
          ),
        ),
        parse_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            ),
          ),
        ),
        reply_markup: v.optional(
          v.pipe(
            v.union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]),
            v.description(
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
            ),
          ),
        ),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('Text of the message to be sent, 1-4096 characters after entities parsing'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
