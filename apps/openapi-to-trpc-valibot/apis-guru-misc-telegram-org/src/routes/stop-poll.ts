import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InlineKeyboardMarkupSchema, PollSchema } from '../components'

const t = initTRPC.create()

export const stopPollRouter = t.router({
  postStopPoll: t.procedure
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        message_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Identifier of the original message with the poll'),
        ),
        reply_markup: v.optional(InlineKeyboardMarkupSchema),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: PollSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
