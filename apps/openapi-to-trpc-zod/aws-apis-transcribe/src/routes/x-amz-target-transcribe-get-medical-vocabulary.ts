import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetMedicalVocabularyRequestSchema,
  GetMedicalVocabularyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetMedicalVocabularyRouter = t.router({
  postXAmzTargetTranscribeGetMedicalVocabulary: t.procedure
    .input(GetMedicalVocabularyRequestSchema)
    .output(GetMedicalVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
