import { os } from '@orpc/server'
import { DescribeMonitorRequestSchema, DescribeMonitorResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastDescribeMonitor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribeMonitor',
    description:
      '<p>Describes a monitor resource. In addition to listing the properties provided in the <a>CreateMonitor</a> request, this operation lists the following properties:</p> <ul> <li> <p> <code>Baseline</code> </p> </li> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastEvaluationTime</code> </p> </li> <li> <p> <code>LastEvaluationState</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Message</code> </p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribeMonitorRequestSchema)
  .output(DescribeMonitorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
