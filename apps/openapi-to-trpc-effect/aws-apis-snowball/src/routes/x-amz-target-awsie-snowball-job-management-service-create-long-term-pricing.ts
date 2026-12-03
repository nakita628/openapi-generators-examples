import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLongTermPricingRequestSchema,
  CreateLongTermPricingResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricing: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLongTermPricingRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLongTermPricingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
