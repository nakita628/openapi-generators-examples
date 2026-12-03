import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateGeoMatchSetRequestSchema, UpdateGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateGeoMatchSet: t.procedure
    .input(UpdateGeoMatchSetRequestSchema)
    .output(UpdateGeoMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
