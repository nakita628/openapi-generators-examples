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

export const sendLocationRouter = t.router({
  postSendLocation: t.procedure
    .input(
      v.object({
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
        heading: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
            ),
          ),
        ),
        horizontal_accuracy: v.optional(
          v.pipe(
            v.number(),
            v.description('The radius of uncertainty for the location, measured in meters; 0-1500'),
          ),
        ),
        latitude: v.pipe(v.number(), v.description('Latitude of the location')),
        live_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Period in seconds for which the location will be updated (see [Live Locations](https://telegram.org/blog/live-locations), should be between 60 and 86400.',
            ),
          ),
        ),
        longitude: v.pipe(v.number(), v.description('Longitude of the location')),
        proximity_alert_radius: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
            ),
          ),
        ),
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
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
