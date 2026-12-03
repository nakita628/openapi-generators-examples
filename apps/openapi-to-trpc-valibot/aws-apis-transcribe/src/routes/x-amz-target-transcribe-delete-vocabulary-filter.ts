import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteVocabularyFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteVocabularyFilterRouter = t.router({
  postXAmzTargetTranscribeDeleteVocabularyFilter: t.procedure
    .input(DeleteVocabularyFilterRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
