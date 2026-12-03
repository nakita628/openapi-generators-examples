import { os } from '@orpc/server'
import * as v from 'valibot'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

export const postEditMessageLiveLocation = os
  .route({
    method: 'POST',
    path: '/editMessageLiveLocation',
    description:
      'Use this method to edit live location messages. A location can be edited until its *live\\_period* expires or editing is explicitly disabled by a call to [stopMessageLiveLocation](https://core.telegram.org/bots/api/#stopmessagelivelocation). On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
  })
  .input(
    v.object({
      chat_id: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
      ),
      heading: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
          ),
        ),
      ),
      horizontal_accuracy: v.optional(
        v.pipe(
          v.number(),
          v.description('The radius of uncertainty for the location, measured in meters; 0-1500'),
        ),
      ),
      inline_message_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          ),
        ),
      ),
      latitude: v.pipe(v.number(), v.description('Latitude of new location')),
      longitude: v.pipe(v.number(), v.description('Longitude of new location')),
      message_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
          ),
        ),
      ),
      proximity_alert_radius: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
          ),
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
    }),
  )
  .output(
    v.object({
      ok: v.optional(v.boolean(), true),
      result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
