import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteVocabularyFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteVocabularyFilterRouter = t.router({
  postXAmzTargetTranscribeDeleteVocabularyFilter: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVocabularyFilterRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
