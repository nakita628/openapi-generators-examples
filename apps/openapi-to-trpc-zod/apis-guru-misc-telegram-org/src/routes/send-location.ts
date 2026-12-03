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

export const sendLocationRouter = t.router({
  postSendLocation: t.procedure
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
        heading: z
          .int()
          .meta({
            description:
              'For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
          })
          .exactOptional(),
        horizontal_accuracy: z
          .number()
          .meta({
            description: 'The radius of uncertainty for the location, measured in meters; 0-1500',
          })
          .exactOptional(),
        latitude: z.number().meta({ description: 'Latitude of the location' }),
        live_period: z
          .int()
          .meta({
            description:
              'Period in seconds for which the location will be updated (see [Live Locations](https://telegram.org/blog/live-locations), should be between 60 and 86400.',
          })
          .exactOptional(),
        longitude: z.number().meta({ description: 'Longitude of the location' }),
        proximity_alert_radius: z
          .int()
          .meta({
            description:
              'For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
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
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
