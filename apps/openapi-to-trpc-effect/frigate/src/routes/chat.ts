import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ChatCompletionRequestSchema, ToolExecuteRequestSchema } from '../components'

const t = initTRPC.create()

export const chatRouter = t.router({
  getChatTools: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postChatExecute: t.procedure
    .input(Schema.toStandardSchemaV1(ToolExecuteRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatCompletion: t.procedure
    .input(Schema.toStandardSchemaV1(ChatCompletionRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
