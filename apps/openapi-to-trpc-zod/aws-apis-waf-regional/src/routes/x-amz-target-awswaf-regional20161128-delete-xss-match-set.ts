import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteXssMatchSetRequestSchema, DeleteXssMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteXssMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteXssMatchSet: t.procedure
    .input(DeleteXssMatchSetRequestSchema)
    .output(DeleteXssMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
