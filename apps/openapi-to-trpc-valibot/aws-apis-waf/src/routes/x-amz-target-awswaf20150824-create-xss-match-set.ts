import { initTRPC, TRPCError } from '@trpc/server'
import { CreateXssMatchSetRequestSchema, CreateXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateXssMatchSet: t.procedure
    .input(CreateXssMatchSetRequestSchema)
    .output(CreateXssMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
