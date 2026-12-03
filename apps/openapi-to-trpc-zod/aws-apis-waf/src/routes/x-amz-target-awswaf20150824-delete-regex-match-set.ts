import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRegexMatchSetRequestSchema, DeleteRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteRegexMatchSet: t.procedure
    .input(DeleteRegexMatchSetRequestSchema)
    .output(DeleteRegexMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
