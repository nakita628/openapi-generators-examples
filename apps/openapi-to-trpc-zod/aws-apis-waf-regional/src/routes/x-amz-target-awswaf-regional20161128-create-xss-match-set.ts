import { initTRPC, TRPCError } from '@trpc/server'
import { CreateXssMatchSetRequestSchema, CreateXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateXssMatchSet: t.procedure
    .input(CreateXssMatchSetRequestSchema)
    .output(CreateXssMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
