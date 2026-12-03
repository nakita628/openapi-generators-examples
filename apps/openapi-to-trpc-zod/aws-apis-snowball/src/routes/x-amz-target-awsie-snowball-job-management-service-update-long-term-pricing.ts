import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateLongTermPricingRequestSchema,
  UpdateLongTermPricingResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricing: t.procedure
    .input(UpdateLongTermPricingRequestSchema)
    .output(UpdateLongTermPricingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
