import { initTRPC, TRPCError } from '@trpc/server'
import { GetRegexMatchSetRequestSchema, GetRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetRegexMatchSet: t.procedure
    .input(GetRegexMatchSetRequestSchema)
    .output(GetRegexMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
