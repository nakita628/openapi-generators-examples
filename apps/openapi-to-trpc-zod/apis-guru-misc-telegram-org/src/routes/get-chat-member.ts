import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChatMemberSchema } from '../components'

const t = initTRPC.create()

export const getChatMemberRouter = t.router({
  postGetChatMember: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
          }),
        user_id: z.int().meta({ description: 'Unique identifier of the target user' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: ChatMemberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
