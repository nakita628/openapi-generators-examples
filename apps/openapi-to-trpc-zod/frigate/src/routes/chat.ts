import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChatCompletionRequestSchema, ToolExecuteRequestSchema } from '../components'

const t = initTRPC.create()

export const chatRouter = t.router({
  getChatTools: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postChatExecute: t.procedure
    .input(ToolExecuteRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatCompletion: t.procedure
    .input(ChatCompletionRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
