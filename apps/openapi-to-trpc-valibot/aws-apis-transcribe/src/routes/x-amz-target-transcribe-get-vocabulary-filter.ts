import { initTRPC, TRPCError } from '@trpc/server'
import { GetVocabularyFilterRequestSchema, GetVocabularyFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetVocabularyFilterRouter = t.router({
  postXAmzTargetTranscribeGetVocabularyFilter: t.procedure
    .input(GetVocabularyFilterRequestSchema)
    .output(GetVocabularyFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
