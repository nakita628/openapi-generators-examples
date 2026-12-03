import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        address: v.pipe(v.string(), v.description('Address of the venue')),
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
        foursquare_id: v.optional(
          v.pipe(v.string(), v.description('Foursquare identifier of the venue')),
        ),
        foursquare_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
            ),
          ),
        ),
        google_place_id: v.optional(
          v.pipe(v.string(), v.description('Google Places identifier of the venue')),
        ),
        google_place_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
            ),
          ),
        ),
        latitude: v.pipe(v.number(), v.description('Latitude of the venue')),
        longitude: v.pipe(v.number(), v.description('Longitude of the venue')),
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
        title: v.pipe(v.string(), v.description('Name of the venue')),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
