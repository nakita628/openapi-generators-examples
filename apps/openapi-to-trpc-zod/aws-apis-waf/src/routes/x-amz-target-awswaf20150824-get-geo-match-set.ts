import { initTRPC, TRPCError } from '@trpc/server'
import { GetGeoMatchSetRequestSchema, GetGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetGeoMatchSet: t.procedure
    .input(GetGeoMatchSetRequestSchema)
    .output(GetGeoMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
