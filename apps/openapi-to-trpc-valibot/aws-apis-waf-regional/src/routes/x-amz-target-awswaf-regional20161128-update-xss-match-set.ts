import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateXssMatchSetRequestSchema, UpdateXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateXssMatchSet: t.procedure
    .input(UpdateXssMatchSetRequestSchema)
    .output(UpdateXssMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
