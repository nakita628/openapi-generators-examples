import { initTRPC, TRPCError } from '@trpc/server'
import {
  OpenAIChatCompletionRequestSchema,
  OpenAIChatCompletionResponseSchema,
  OpenAIModelListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Models: t.procedure.output(OpenAIModelListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ChatCompletions: t.procedure
    .input(OpenAIChatCompletionRequestSchema)
    .output(OpenAIChatCompletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
