import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MessageDecodedResponseSchema, MessageResponseSchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessagesMessageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMessageIdDecoded: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MessageDecodedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
