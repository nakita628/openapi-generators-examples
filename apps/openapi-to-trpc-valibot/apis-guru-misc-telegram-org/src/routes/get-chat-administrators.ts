import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChatMemberSchema } from '../components'

const t = initTRPC.create()

export const getChatAdministratorsRouter = t.router({
  postGetChatAdministrators: t.procedure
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
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(ChatMemberSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
