import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRegexMatchSetRequestSchema, UpdateRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateRegexMatchSet: t.procedure
    .input(UpdateRegexMatchSetRequestSchema)
    .output(UpdateRegexMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
