import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        address: z.string().meta({ description: 'Address of the venue' }),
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
        foursquare_id: z
          .string()
          .meta({ description: 'Foursquare identifier of the venue' })
          .exactOptional(),
        foursquare_type: z
          .string()
          .meta({
            description:
              'Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
          })
          .exactOptional(),
        google_place_id: z
          .string()
          .meta({ description: 'Google Places identifier of the venue' })
          .exactOptional(),
        google_place_type: z
          .string()
          .meta({
            description:
              'Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
          })
          .exactOptional(),
        latitude: z.number().meta({ description: 'Latitude of the venue' }),
        longitude: z.number().meta({ description: 'Longitude of the venue' }),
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
        title: z.string().meta({ description: 'Name of the venue' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
