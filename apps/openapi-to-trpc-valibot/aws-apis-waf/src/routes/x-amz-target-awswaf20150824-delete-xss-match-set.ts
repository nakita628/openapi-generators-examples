import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteXssMatchSetRequestSchema, DeleteXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteXssMatchSet: t.procedure
    .input(DeleteXssMatchSetRequestSchema)
    .output(DeleteXssMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
