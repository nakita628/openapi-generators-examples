import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ MessageID: v.string(), status: v.optional(v.string(), 'read') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
