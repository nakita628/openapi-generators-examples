import { initTRPC, TRPCError } from '@trpc/server'
import { OpenAICompatRequestSchema, OpenAICompatResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Embeddings: t.procedure
    .input(OpenAICompatRequestSchema)
    .output(OpenAICompatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
