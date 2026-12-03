import { initTRPC, TRPCError } from '@trpc/server'
import { MultiModalOpenAIEmbeddingSchema, OpenAIEmbeddingResultSchema } from '../components'

const t = initTRPC.create()

export const embeddingsRouter = t.router({
  postEmbeddings: t.procedure
    .input(MultiModalOpenAIEmbeddingSchema)
    .output(OpenAIEmbeddingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
