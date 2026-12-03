import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectKeyPhrasesRequestSchema, DetectKeyPhrasesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectKeyPhrasesRouter = t.router({
  postXAmzTargetComprehend20171127DetectKeyPhrases: t.procedure
    .input(Schema.toStandardSchemaV1(DetectKeyPhrasesRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectKeyPhrasesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
