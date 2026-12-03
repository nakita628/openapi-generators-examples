import { os } from '@orpc/server'
import { DescribeDatasetRequestSchema, DescribeDatasetResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastDescribeDataset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribeDataset',
    description:
      '<p>Describes an Amazon Forecast dataset created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation.</p> <p>In addition to listing the parameters specified in the <code>CreateDataset</code> request, this operation includes the following dataset properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribeDatasetRequestSchema)
  .output(DescribeDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
