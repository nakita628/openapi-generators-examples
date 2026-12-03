import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getChatMembersCountRouter = t.router({
  postGetChatMembersCount: t.procedure
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
          ),
        ),
      }),
    )
    .output(
      v.object({ ok: v.optional(v.boolean(), true), result: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
