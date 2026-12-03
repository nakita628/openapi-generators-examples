import { os } from '@orpc/server'
import * as z from 'zod'
import { InlineKeyboardMarkupSchema, MessageEntitySchema, MessageSchema } from '../components'

export const postEditMessageCaption = os
  .route({
    method: 'POST',
    path: '/editMessageCaption',
    description:
      'Use this method to edit captions of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
  })
  .input(
    z.object({
      caption: z
        .string()
        .meta({
          description: 'New caption of the message, 0-1024 characters after entities parsing',
        })
        .exactOptional(),
      caption_entities: z
        .array(MessageEntitySchema)
        .meta({
          description:
            'List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
        })
        .exactOptional(),
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        })
        .exactOptional(),
      inline_message_id: z
        .string()
        .meta({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        })
        .exactOptional(),
      message_id: z
        .int()
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        })
        .exactOptional(),
      parse_mode: z
        .string()
        .meta({
          description:
            'Mode for parsing entities in the message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
