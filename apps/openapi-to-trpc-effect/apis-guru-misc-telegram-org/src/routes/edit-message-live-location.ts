import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const editMessageLiveLocationRouter = t.router({
  postEditMessageLiveLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
            }),
          ),
          heading: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
            }),
          ),
          horizontal_accuracy: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The radius of uncertainty for the location, measured in meters; 0-1500',
            }),
          ),
          inline_message_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            }),
          ),
          latitude: Schema.Number.annotate({ description: 'Latitude of new location' }),
          longitude: Schema.Number.annotate({ description: 'Longitude of new location' }),
          message_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
            }),
          ),
          proximity_alert_radius: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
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
