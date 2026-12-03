import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImageEmbeddingInputSchema, OpenAIEmbeddingResultSchema } from '../components'

const t = initTRPC.create()

export const embeddingsImageRouter = t.router({
  postEmbeddingsImage: t.procedure
    .input(Schema.toStandardSchemaV1(ImageEmbeddingInputSchema))
    .output(Schema.toStandardSchemaV1(OpenAIEmbeddingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
