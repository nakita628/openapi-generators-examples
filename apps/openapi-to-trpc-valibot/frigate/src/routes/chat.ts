import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChatCompletionRequestSchema, ToolExecuteRequestSchema } from '../components'

const t = initTRPC.create()

export const chatRouter = t.router({
  getChatTools: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postChatExecute: t.procedure
    .input(ToolExecuteRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatCompletion: t.procedure
    .input(ChatCompletionRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
