import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDetectKeyPhrasesRequestSchema,
  BatchDetectKeyPhrasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectKeyPhrasesRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectKeyPhrases: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDetectKeyPhrasesRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDetectKeyPhrasesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
