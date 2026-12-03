import { os } from '@orpc/server'
import { GetBucketMetricDataRequestSchema, GetBucketMetricDataResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetBucketMetricData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetBucketMetricData',
    description:
      '<p>Returns the data points of a specific metric for an Amazon Lightsail bucket.</p> <p>Metrics report the utilization of a bucket. View and collect metric data regularly to monitor the number of objects stored in a bucket (including object versions) and the storage space used by those objects.</p>',
    successDescription: 'Success',
  })
  .input(GetBucketMetricDataRequestSchema)
  .output(GetBucketMetricDataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
