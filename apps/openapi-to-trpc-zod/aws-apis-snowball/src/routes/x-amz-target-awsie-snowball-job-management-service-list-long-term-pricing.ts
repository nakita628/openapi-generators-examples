import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListLongTermPricingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListLongTermPricingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
