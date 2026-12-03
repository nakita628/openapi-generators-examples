import { os } from '@orpc/server'
import {
  DescribeForecastExportJobRequestSchema,
  DescribeForecastExportJobResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastDescribeForecastExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribeForecastExportJob',
    description:
      '<p>Describes a forecast export job created using the <a>CreateForecastExportJob</a> operation.</p> <p>In addition to listing the properties provided by the user in the <code>CreateForecastExportJob</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Message</code> - If an error occurred, information about the error.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribeForecastExportJobRequestSchema)
  .output(DescribeForecastExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
