import { initTRPC, TRPCError } from '@trpc/server'
import { BatchDetectSyntaxRequestSchema, BatchDetectSyntaxResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectSyntaxRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectSyntax: t.procedure
    .input(BatchDetectSyntaxRequestSchema)
    .output(BatchDetectSyntaxResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
