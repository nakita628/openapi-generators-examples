import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageResponseSchema, MessagesSearchRequestSchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(MessagesSearchRequestSchema)
    .output(z.array(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
