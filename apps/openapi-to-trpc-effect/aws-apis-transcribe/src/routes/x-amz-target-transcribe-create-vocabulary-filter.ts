import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateVocabularyFilterRequestSchema,
  CreateVocabularyFilterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeCreateVocabularyFilterRouter = t.router({
  postXAmzTargetTranscribeCreateVocabularyFilter: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVocabularyFilterRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateVocabularyFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
