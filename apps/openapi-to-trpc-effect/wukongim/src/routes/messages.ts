import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MessageResponseSchema, MessagesSearchRequestSchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(Schema.toStandardSchemaV1(MessagesSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(MessageResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
