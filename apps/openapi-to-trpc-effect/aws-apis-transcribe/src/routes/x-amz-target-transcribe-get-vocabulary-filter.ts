import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetVocabularyFilterRequestSchema, GetVocabularyFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetVocabularyFilterRouter = t.router({
  postXAmzTargetTranscribeGetVocabularyFilter: t.procedure
    .input(Schema.toStandardSchemaV1(GetVocabularyFilterRequestSchema))
    .output(Schema.toStandardSchemaV1(GetVocabularyFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
