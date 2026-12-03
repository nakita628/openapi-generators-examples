import { initTRPC, TRPCError } from '@trpc/server'
import { ChatRequestSchema, ChatTokenizeResponseSchema } from '../components'

const t = initTRPC.create()

export const chatTokenizeRouter = t.router({
  postChatTokenize: t.procedure
    .input(ChatRequestSchema)
    .output(ChatTokenizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
