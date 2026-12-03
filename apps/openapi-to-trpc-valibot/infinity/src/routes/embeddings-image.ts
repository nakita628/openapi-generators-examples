import { initTRPC, TRPCError } from '@trpc/server'
import { ImageEmbeddingInputSchema, OpenAIEmbeddingResultSchema } from '../components'

const t = initTRPC.create()

export const embeddingsImageRouter = t.router({
  postEmbeddingsImage: t.procedure
    .input(ImageEmbeddingInputSchema)
    .output(OpenAIEmbeddingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
