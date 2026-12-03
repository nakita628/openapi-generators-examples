import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InlineKeyboardMarkupSchema, PollSchema } from '../components'

const t = initTRPC.create()

export const stopPollRouter = t.router({
  postStopPoll: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
        message_id: z
          .int()
          .meta({ description: 'Identifier of the original message with the poll' }),
        reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: PollSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
