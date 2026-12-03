import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateLongTermPricingRequestSchema,
  UpdateLongTermPricingResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricing: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLongTermPricingRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLongTermPricingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
