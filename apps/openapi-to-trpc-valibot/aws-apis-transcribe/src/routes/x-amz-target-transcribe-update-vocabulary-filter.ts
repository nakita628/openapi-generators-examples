import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateVocabularyFilterRequestSchema,
  UpdateVocabularyFilterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeUpdateVocabularyFilterRouter = t.router({
  postXAmzTargetTranscribeUpdateVocabularyFilter: t.procedure
    .input(UpdateVocabularyFilterRequestSchema)
    .output(UpdateVocabularyFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
