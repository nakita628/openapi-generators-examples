import { initTRPC, TRPCError } from '@trpc/server'
import { DetectKeyPhrasesRequestSchema, DetectKeyPhrasesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectKeyPhrasesRouter = t.router({
  postXAmzTargetComprehend20171127DetectKeyPhrases: t.procedure
    .input(DetectKeyPhrasesRequestSchema)
    .output(DetectKeyPhrasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
