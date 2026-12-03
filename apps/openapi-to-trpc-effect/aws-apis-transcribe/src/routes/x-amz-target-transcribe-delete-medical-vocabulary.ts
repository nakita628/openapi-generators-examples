import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteMedicalVocabularyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteMedicalVocabularyRouter = t.router({
  postXAmzTargetTranscribeDeleteMedicalVocabulary: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMedicalVocabularyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
