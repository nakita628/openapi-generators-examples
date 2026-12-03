import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteGeoMatchSetRequestSchema, DeleteGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteGeoMatchSet: t.procedure
    .input(DeleteGeoMatchSetRequestSchema)
    .output(DeleteGeoMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
