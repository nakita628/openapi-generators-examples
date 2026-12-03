import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const stopMessageLiveLocationRouter = t.router({
  postStopMessageLiveLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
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
                'Required if *inline\\_message\\_id* is not specified. Identifier of the message with live location to stop',
            }),
          ),
          reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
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
