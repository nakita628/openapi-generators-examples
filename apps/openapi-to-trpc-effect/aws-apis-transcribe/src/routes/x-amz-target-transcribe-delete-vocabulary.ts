import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteVocabularyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteVocabularyRouter = t.router({
  postXAmzTargetTranscribeDeleteVocabulary: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVocabularyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
