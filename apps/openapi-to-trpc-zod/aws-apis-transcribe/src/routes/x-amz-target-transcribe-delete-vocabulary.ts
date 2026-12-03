import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteVocabularyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteVocabularyRouter = t.router({
  postXAmzTargetTranscribeDeleteVocabulary: t.procedure
    .input(DeleteVocabularyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
