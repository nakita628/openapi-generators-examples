import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDetectKeyPhrasesRequestSchema,
  BatchDetectKeyPhrasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectKeyPhrasesRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectKeyPhrases: t.procedure
    .input(BatchDetectKeyPhrasesRequestSchema)
    .output(BatchDetectKeyPhrasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
