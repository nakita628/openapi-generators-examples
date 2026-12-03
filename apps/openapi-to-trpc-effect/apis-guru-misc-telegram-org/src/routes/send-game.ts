import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const sendGameRouter = t.router({
  postSendGame: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_sending_without_reply: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            }),
          ),
          chat_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier for the target chat',
          }),
          disable_notification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            }),
          ),
          game_short_name: Schema.String.annotate({
            description:
              'Short name of the game, serves as the unique identifier for the game. Set up your games via [Botfather](https://t.me/botfather).',
          }),
          reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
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
          result: MessageSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
