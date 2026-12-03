import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageDecodedResponseSchema, MessageResponseSchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessagesMessageId: t.procedure
    .input(z.object({ messageId: z.string() }))
    .output(MessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMessageIdDecoded: t.procedure
    .input(z.object({ messageId: z.string() }))
    .output(MessageDecodedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
