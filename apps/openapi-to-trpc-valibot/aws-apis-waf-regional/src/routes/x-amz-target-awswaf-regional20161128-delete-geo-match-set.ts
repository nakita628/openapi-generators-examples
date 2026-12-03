import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteGeoMatchSetRequestSchema, DeleteGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteGeoMatchSet: t.procedure
    .input(DeleteGeoMatchSetRequestSchema)
    .output(DeleteGeoMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
