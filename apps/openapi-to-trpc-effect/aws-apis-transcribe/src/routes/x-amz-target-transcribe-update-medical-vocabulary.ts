import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateMedicalVocabularyRequestSchema,
  UpdateMedicalVocabularyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeUpdateMedicalVocabularyRouter = t.router({
  postXAmzTargetTranscribeUpdateMedicalVocabulary: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMedicalVocabularyRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateMedicalVocabularyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
