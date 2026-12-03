import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateGeoMatchSetRequestSchema, UpdateGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateGeoMatchSet: t.procedure
    .input(UpdateGeoMatchSetRequestSchema)
    .output(UpdateGeoMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
