import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const stopMessageLiveLocationRouter = t.router({
  postStopMessageLiveLocation: t.procedure
    .input(
      z.object({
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
              'Required if *inline\\_message\\_id* is not specified. Identifier of the message with live location to stop',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
