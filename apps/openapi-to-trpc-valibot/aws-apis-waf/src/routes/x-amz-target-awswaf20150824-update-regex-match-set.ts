import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRegexMatchSetRequestSchema, UpdateRegexMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateRegexMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateRegexMatchSet: t.procedure
    .input(UpdateRegexMatchSetRequestSchema)
    .output(UpdateRegexMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
