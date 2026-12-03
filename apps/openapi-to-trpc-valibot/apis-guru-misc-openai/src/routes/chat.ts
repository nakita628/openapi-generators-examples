import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateChatCompletionRequestSchema,
  CreateChatCompletionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const chatRouter = t.router({
  postChatCompletions: t.procedure
    .input(CreateChatCompletionRequestSchema)
    .output(CreateChatCompletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
