import { os } from '@orpc/server'
import { DeleteWhatIfAnalysisRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeleteWhatIfAnalysis = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis',
    description:
      "<p>Deletes a what-if analysis created using the <a>CreateWhatIfAnalysis</a> operation. You can delete only what-if analyses that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeWhatIfAnalysis</a> operation. </p> <p>You can't delete a what-if analysis while any of its forecasts are being exported.</p>",
    successDescription: 'Success',
  })
  .input(DeleteWhatIfAnalysisRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
