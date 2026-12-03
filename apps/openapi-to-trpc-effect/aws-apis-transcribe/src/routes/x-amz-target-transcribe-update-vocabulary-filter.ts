import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateVocabularyFilterRequestSchema,
  UpdateVocabularyFilterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeUpdateVocabularyFilterRouter = t.router({
  postXAmzTargetTranscribeUpdateVocabularyFilter: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVocabularyFilterRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateVocabularyFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
