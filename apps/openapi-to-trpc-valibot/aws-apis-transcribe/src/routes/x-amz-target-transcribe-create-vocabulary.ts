import { initTRPC, TRPCError } from '@trpc/server'
import { CreateVocabularyRequestSchema, CreateVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeCreateVocabularyRouter = t.router({
  postXAmzTargetTranscribeCreateVocabulary: t.procedure
    .input(CreateVocabularyRequestSchema)
    .output(CreateVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
