import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChatMemberSchema } from '../components'

const t = initTRPC.create()

export const getChatMemberRouter = t.router({
  postGetChatMember: t.procedure
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
          ),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the target user'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: ChatMemberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
