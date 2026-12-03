import { os } from '@orpc/server'
import {
  DescribeWhatIfForecastRequestSchema,
  DescribeWhatIfForecastResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastDescribeWhatIfForecast = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribeWhatIfForecast',
    description:
      '<p>Describes the what-if forecast created using the <a>CreateWhatIfForecast</a> operation.</p> <p>In addition to listing the properties provided in the <code>CreateWhatIfForecast</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Message</code> - If an error occurred, information about the error.</p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribeWhatIfForecastRequestSchema)
  .output(DescribeWhatIfForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
