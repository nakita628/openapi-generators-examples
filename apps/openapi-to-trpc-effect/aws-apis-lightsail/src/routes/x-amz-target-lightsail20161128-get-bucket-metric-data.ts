import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBucketMetricDataRequestSchema, GetBucketMetricDataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBucketMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetBucketMetricData: t.procedure
    .input(Schema.toStandardSchemaV1(GetBucketMetricDataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetBucketMetricDataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
