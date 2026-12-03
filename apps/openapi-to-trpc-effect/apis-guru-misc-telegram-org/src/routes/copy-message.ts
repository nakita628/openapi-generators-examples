import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageEntitySchema,
  MessageIdSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

const t = initTRPC.create()

export const copyMessageRouter = t.router({
  postCopyMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_sending_without_reply: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            }),
          ),
          caption: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'New caption for media, 0-1024 characters after entities parsing. If not specified, the original caption is kept',
            }),
          ),
          caption_entities: Schema.optionalKey(
            Schema.Array(MessageEntitySchema).annotate({
              description:
                'List of special entities that appear in the new caption, which can be specified instead of *parse\\_mode*',
            }),
          ),
          chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
          disable_notification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            }),
          ),
          from_chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate(
            {
              description:
                'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
            },
          ),
          message_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Message identifier in the chat specified in *from\\_chat\\_id*',
          }),
          parse_mode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Mode for parsing entities in the new caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            }),
          ),
          reply_markup: Schema.optionalKey(
            Schema.Union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]).annotate({
              description:
                'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
            }),
          ),
          reply_to_message_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'If the message is a reply, ID of the original message',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: MessageIdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
