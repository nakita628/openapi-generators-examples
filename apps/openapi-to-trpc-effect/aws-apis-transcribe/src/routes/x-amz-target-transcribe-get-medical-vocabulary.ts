import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetMedicalVocabularyRequestSchema,
  GetMedicalVocabularyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetMedicalVocabularyRouter = t.router({
  postXAmzTargetTranscribeGetMedicalVocabulary: t.procedure
    .input(Schema.toStandardSchemaV1(GetMedicalVocabularyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMedicalVocabularyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
