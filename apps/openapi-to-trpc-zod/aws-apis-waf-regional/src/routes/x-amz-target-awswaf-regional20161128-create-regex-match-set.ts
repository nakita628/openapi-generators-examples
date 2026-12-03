import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRegexMatchSetRequestSchema, CreateRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateRegexMatchSet: t.procedure
    .input(CreateRegexMatchSetRequestSchema)
    .output(CreateRegexMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
