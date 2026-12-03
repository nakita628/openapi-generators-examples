import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateXssMatchSetRequestSchema, UpdateXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateXssMatchSet: t.procedure
    .input(UpdateXssMatchSetRequestSchema)
    .output(UpdateXssMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
