import { initTRPC, TRPCError } from '@trpc/server'
import { GetRegexMatchSetRequestSchema, GetRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetRegexMatchSet: t.procedure
    .input(GetRegexMatchSetRequestSchema)
    .output(GetRegexMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
