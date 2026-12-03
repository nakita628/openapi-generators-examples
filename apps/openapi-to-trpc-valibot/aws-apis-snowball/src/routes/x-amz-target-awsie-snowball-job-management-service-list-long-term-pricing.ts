import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListLongTermPricingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListLongTermPricingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
