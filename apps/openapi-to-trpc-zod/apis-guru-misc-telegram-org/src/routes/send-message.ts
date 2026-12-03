import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_sending_without_reply: z
          .boolean()
          .meta({
            description:
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
          })
          .exactOptional(),
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
        disable_notification: z
          .boolean()
          .meta({
            description:
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          })
          .exactOptional(),
        disable_web_page_preview: z
          .boolean()
          .meta({ description: 'Disables link previews for links in this message' })
          .exactOptional(),
        entities: z
          .array(MessageEntitySchema)
          .meta({
            description:
              'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
          })
          .exactOptional(),
        parse_mode: z
          .string()
          .meta({
            description:
              'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          })
          .exactOptional(),
        reply_markup: z
          .union([
            InlineKeyboardMarkupSchema,
            ReplyKeyboardMarkupSchema,
            ReplyKeyboardRemoveSchema,
            ForceReplySchema,
          ])
          .meta({
            description:
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
          })
          .exactOptional(),
        reply_to_message_id: z
          .int()
          .meta({ description: 'If the message is a reply, ID of the original message' })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description: 'Text of the message to be sent, 1-4096 characters after entities parsing',
          }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
