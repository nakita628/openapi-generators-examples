import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InlineKeyboardMarkupSchema, MessageEntitySchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const editMessageTextRouter = t.router({
  postEditMessageText: t.procedure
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
          .meta({
            description: 'New text of the message, 1-4096 characters after entities parsing',
          }),
      }),
    )
    .output(
      z.object({
        ok: z.boolean().default(true),
        result: z.union([MessageSchema, z.boolean().default(true)]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
