import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MultiModalOpenAIEmbeddingSchema, OpenAIEmbeddingResultSchema } from '../components'

const t = initTRPC.create()

export const embeddingsRouter = t.router({
  postEmbeddings: t.procedure
    .input(Schema.toStandardSchemaV1(MultiModalOpenAIEmbeddingSchema))
    .output(Schema.toStandardSchemaV1(OpenAIEmbeddingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
