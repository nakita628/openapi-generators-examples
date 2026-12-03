import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AudioEmbeddingInputSchema, OpenAIEmbeddingResultSchema } from '../components'

const t = initTRPC.create()

export const embeddingsAudioRouter = t.router({
  postEmbeddingsAudio: t.procedure
    .input(Schema.toStandardSchemaV1(AudioEmbeddingInputSchema))
    .output(Schema.toStandardSchemaV1(OpenAIEmbeddingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
