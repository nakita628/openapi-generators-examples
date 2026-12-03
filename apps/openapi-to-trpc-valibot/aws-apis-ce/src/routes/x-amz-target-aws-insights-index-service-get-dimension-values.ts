import { initTRPC, TRPCError } from '@trpc/server'
import { GetDimensionValuesRequestSchema, GetDimensionValuesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetDimensionValuesRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetDimensionValues: t.procedure
    .input(GetDimensionValuesRequestSchema)
    .output(GetDimensionValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
