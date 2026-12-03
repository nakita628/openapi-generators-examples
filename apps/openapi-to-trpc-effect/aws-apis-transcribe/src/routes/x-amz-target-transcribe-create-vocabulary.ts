import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateVocabularyRequestSchema, CreateVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeCreateVocabularyRouter = t.router({
  postXAmzTargetTranscribeCreateVocabulary: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVocabularyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateVocabularyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
