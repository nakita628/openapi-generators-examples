import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteMedicalVocabularyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteMedicalVocabularyRouter = t.router({
  postXAmzTargetTranscribeDeleteMedicalVocabulary: t.procedure
    .input(DeleteMedicalVocabularyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
