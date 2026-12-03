import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateVocabularyRequestSchema, UpdateVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeUpdateVocabularyRouter = t.router({
  postXAmzTargetTranscribeUpdateVocabulary: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVocabularyRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateVocabularyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
