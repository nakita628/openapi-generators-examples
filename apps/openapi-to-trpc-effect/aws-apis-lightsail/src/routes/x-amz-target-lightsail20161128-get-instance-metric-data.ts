import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetInstanceMetricDataRequestSchema,
  GetInstanceMetricDataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetInstanceMetricData: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstanceMetricDataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInstanceMetricDataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
