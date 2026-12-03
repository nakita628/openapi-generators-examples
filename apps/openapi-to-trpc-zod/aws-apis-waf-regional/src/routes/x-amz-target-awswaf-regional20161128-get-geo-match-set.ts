import { initTRPC, TRPCError } from '@trpc/server'
import { GetGeoMatchSetRequestSchema, GetGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetGeoMatchSet: t.procedure
    .input(GetGeoMatchSetRequestSchema)
    .output(GetGeoMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
