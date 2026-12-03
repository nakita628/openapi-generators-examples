import { os } from '@orpc/server'
import { DescribeForecastRequestSchema, DescribeForecastResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastDescribeForecast = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribeForecast',
    description:
      '<p>Describes a forecast created using the <a>CreateForecast</a> operation.</p> <p>In addition to listing the properties provided in the <code>CreateForecast</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>DatasetGroupArn</code> - The dataset group that provided the training data.</p> </li> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Message</code> - If an error occurred, information about the error.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribeForecastRequestSchema)
  .output(DescribeForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
