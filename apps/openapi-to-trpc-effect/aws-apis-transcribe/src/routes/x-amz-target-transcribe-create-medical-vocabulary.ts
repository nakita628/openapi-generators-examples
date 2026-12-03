import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateMedicalVocabularyRequestSchema,
  CreateMedicalVocabularyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeCreateMedicalVocabularyRouter = t.router({
  postXAmzTargetTranscribeCreateMedicalVocabulary: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMedicalVocabularyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMedicalVocabularyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
