import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessageResponseSchema, MessagesSearchRequestSchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(MessagesSearchRequestSchema)
    .output(v.array(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
