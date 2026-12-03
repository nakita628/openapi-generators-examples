import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SimilarityRequestSchema, SimilarityResponseSchema } from '../components'

const t = initTRPC.create()

export const similarityRouter = t.router({
  postSimilarity: t.procedure
    .input(Schema.toStandardSchemaV1(SimilarityRequestSchema))
    .output(Schema.toStandardSchemaV1(SimilarityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
