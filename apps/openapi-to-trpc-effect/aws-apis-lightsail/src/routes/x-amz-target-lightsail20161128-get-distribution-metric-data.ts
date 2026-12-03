import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDistributionMetricDataRequestSchema,
  GetDistributionMetricDataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDistributionMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetDistributionMetricData: t.procedure
    .input(Schema.toStandardSchemaV1(GetDistributionMetricDataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDistributionMetricDataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
