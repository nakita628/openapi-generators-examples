import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const deleteMessageRouter = t.router({
  postDeleteMessage: t.procedure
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
          v.description('Identifier of the message to delete'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
