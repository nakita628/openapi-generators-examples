import { os } from '@orpc/server'
import * as z from 'zod'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

export const postEditMessageLiveLocation = os
  .route({
    method: 'POST',
    path: '/editMessageLiveLocation',
    description:
      'Use this method to edit live location messages. A location can be edited until its *live\\_period* expires or editing is explicitly disabled by a call to [stopMessageLiveLocation](https://core.telegram.org/bots/api/#stopmessagelivelocation). On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        })
        .exactOptional(),
      heading: z
        .int()
        .meta({
          description:
            'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
        })
        .exactOptional(),
      horizontal_accuracy: z
        .number()
        .meta({
          description: 'The radius of uncertainty for the location, measured in meters; 0-1500',
        })
        .exactOptional(),
      inline_message_id: z
        .string()
        .meta({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        })
        .exactOptional(),
      latitude: z.number().meta({ description: 'Latitude of new location' }),
      longitude: z.number().meta({ description: 'Longitude of new location' }),
      message_id: z
        .int()
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        })
        .exactOptional(),
      proximity_alert_radius: z
        .int()
        .meta({
          description:
            'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
        })
        .exactOptional(),
      reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      ok: z.boolean().default(true),
      result: z.union([MessageSchema, z.boolean().default(true)]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
