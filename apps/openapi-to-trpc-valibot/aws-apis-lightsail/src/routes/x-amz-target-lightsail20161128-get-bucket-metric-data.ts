import { initTRPC, TRPCError } from '@trpc/server'
import { GetBucketMetricDataRequestSchema, GetBucketMetricDataResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBucketMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetBucketMetricData: t.procedure
    .input(GetBucketMetricDataRequestSchema)
    .output(GetBucketMetricDataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
