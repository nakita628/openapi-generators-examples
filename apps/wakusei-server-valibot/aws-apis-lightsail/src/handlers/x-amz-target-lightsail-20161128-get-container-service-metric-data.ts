import { os } from '@orpc/server'
import {
  GetContainerServiceMetricDataRequestSchema,
  GetContainerServiceMetricDataResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetContainerServiceMetricData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData',
    description:
      '<p>Returns the data points of a specific metric of your Amazon Lightsail container service.</p> <p>Metrics report the utilization of your resources. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>',
    successDescription: 'Success',
  })
  .input(GetContainerServiceMetricDataRequestSchema)
  .output(GetContainerServiceMetricDataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
