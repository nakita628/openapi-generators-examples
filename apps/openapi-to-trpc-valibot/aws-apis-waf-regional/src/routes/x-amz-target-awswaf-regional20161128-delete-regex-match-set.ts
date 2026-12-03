import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRegexMatchSetRequestSchema, DeleteRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteRegexMatchSet: t.procedure
    .input(DeleteRegexMatchSetRequestSchema)
    .output(DeleteRegexMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
