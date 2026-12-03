import { os } from '@orpc/server'
import {
  DescribeWhatIfAnalysisRequestSchema,
  DescribeWhatIfAnalysisResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastDescribeWhatIfAnalysis = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribeWhatIfAnalysis',
    description:
      '<p>Describes the what-if analysis created using the <a>CreateWhatIfAnalysis</a> operation.</p> <p>In addition to listing the properties provided in the <code>CreateWhatIfAnalysis</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Message</code> - If an error occurred, information about the error.</p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribeWhatIfAnalysisRequestSchema)
  .output(DescribeWhatIfAnalysisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
