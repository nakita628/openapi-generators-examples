import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

const t = initTRPC.create()

export const sendVenueRouter = t.router({
  postSendVenue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.annotate({ description: 'Address of the venue' }),
          allow_sending_without_reply: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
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
          foursquare_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Foursquare identifier of the venue' }),
          ),
          foursquare_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
            }),
          ),
          google_place_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Google Places identifier of the venue' }),
          ),
          google_place_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
            }),
          ),
          latitude: Schema.Number.annotate({ description: 'Latitude of the venue' }),
          longitude: Schema.Number.annotate({ description: 'Longitude of the venue' }),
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
          title: Schema.String.annotate({ description: 'Name of the venue' }),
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
