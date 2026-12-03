import { os } from '@orpc/server'
import {
  DescribeWhatIfForecastExportRequestSchema,
  DescribeWhatIfForecastExportResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastDescribeWhatIfForecastExport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribeWhatIfForecastExport',
    description:
      '<p>Describes the what-if forecast export created using the <a>CreateWhatIfForecastExport</a> operation.</p> <p>In addition to listing the properties provided in the <code>CreateWhatIfForecastExport</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Message</code> - If an error occurred, information about the error.</p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribeWhatIfForecastExportRequestSchema)
  .output(DescribeWhatIfForecastExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
