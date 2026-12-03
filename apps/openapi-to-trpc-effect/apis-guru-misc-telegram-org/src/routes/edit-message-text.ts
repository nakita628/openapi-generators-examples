import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { InlineKeyboardMarkupSchema, MessageEntitySchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const editMessageTextRouter = t.router({
  postEditMessageText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
            }),
          ),
          disable_web_page_preview: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Disables link previews for links in this message',
            }),
          ),
          entities: Schema.optionalKey(
            Schema.Array(MessageEntitySchema).annotate({
              description:
                'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
            }),
          ),
          inline_message_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            }),
          ),
          message_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
            }),
          ),
          parse_mode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            }),
          ),
          reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
          text: Schema.String.annotate({
            description: 'New text of the message, 1-4096 characters after entities parsing',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: Schema.Union([
            MessageSchema,
            Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
