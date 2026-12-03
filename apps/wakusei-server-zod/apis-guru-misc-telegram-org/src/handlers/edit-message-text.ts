import { os } from '@orpc/server'
import * as z from 'zod'
import { InlineKeyboardMarkupSchema, MessageEntitySchema, MessageSchema } from '../components'

export const postEditMessageText = os
  .route({
    method: 'POST',
    path: '/editMessageText',
    description:
      'Use this method to edit text and [game](https://core.telegram.org/bots/api/#games) messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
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
      disable_web_page_preview: z
        .boolean()
        .meta({ description: 'Disables link previews for links in this message' })
        .exactOptional(),
      entities: z
        .array(MessageEntitySchema)
        .meta({
          description:
            'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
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
            'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
        })
        .exactOptional(),
      reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
      text: z
        .string()
        .meta({ description: 'New text of the message, 1-4096 characters after entities parsing' }),
    }),
  )
  .output(
    z.object({
      ok: z.boolean().default(true),
      result: z.union([MessageSchema, z.boolean().default(true)]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
