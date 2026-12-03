import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MessageDecodedResponseSchema, MessageResponseSchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessagesMessageId: t.procedure
    .input(v.object({ messageId: v.string() }))
    .output(MessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMessageIdDecoded: t.procedure
    .input(v.object({ messageId: v.string() }))
    .output(MessageDecodedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
