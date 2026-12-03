import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

export const postSendLocation = os
  .route({
    method: 'POST',
    path: '/sendLocation',
    description:
      'Use this method to send point on the map. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .input(
    type({
      'allow_sending_without_reply?': type('boolean').describe(
        'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      ),
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'disable_notification?': type('boolean').describe(
        'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      ),
      'heading?': type('number.integer').describe(
        'For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      ),
      'horizontal_accuracy?': type('number').describe(
        'The radius of uncertainty for the location, measured in meters; 0-1500',
      ),
      latitude: type('number').describe('Latitude of the location'),
      'live_period?': type('number.integer').describe(
        'Period in seconds for which the location will be updated (see [Live Locations](https://telegram.org/blog/live-locations), should be between 60 and 86400.',
      ),
      longitude: type('number').describe('Longitude of the location'),
      'proximity_alert_radius?': type('number.integer').describe(
        'For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      ),
      'reply_markup?': type(
        type(type(InlineKeyboardMarkupSchema).or(ReplyKeyboardMarkupSchema)).or(
          ReplyKeyboardRemoveSchema,
        ),
      )
        .or(ForceReplySchema)
        .describe(
          'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
        ),
      'reply_to_message_id?': type('number.integer').describe(
        'If the message is a reply, ID of the original message',
      ),
    }),
  )
  .output(type({ ok: 'boolean', result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
