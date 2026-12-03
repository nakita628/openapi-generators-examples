import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetVocabularyRequestSchema, GetVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetVocabularyRouter = t.router({
  postXAmzTargetTranscribeGetVocabulary: t.procedure
    .input(Schema.toStandardSchemaV1(GetVocabularyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetVocabularyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
