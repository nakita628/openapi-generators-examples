import { initTRPC, TRPCError } from '@trpc/server'
import { CreateGeoMatchSetRequestSchema, CreateGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateGeoMatchSet: t.procedure
    .input(CreateGeoMatchSetRequestSchema)
    .output(CreateGeoMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
