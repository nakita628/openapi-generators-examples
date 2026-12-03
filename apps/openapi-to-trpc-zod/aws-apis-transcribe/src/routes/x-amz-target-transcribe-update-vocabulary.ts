import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateVocabularyRequestSchema, UpdateVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeUpdateVocabularyRouter = t.router({
  postXAmzTargetTranscribeUpdateVocabulary: t.procedure
    .input(UpdateVocabularyRequestSchema)
    .output(UpdateVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
