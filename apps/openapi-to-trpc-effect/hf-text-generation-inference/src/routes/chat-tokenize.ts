import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ChatRequestSchema, ChatTokenizeResponseSchema } from '../components'

const t = initTRPC.create()

export const chatTokenizeRouter = t.router({
  postChatTokenize: t.procedure
    .input(Schema.toStandardSchemaV1(ChatRequestSchema))
    .output(Schema.toStandardSchemaV1(ChatTokenizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
