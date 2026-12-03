import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageResponseSchema, SendMessageRequestBodySchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(SendMessageRequestBodySchema)
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMessagesMessageID: t.procedure
    .input(z.object({ MessageID: z.string(), status: z.string().default('read') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
