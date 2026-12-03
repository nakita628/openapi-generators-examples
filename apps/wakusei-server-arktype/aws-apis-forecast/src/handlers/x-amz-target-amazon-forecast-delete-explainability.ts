import { os } from '@orpc/server'
import { DeleteExplainabilityRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeleteExplainability = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeleteExplainability',
    description:
      '<p>Deletes an Explainability resource.</p> <p>You can delete only predictor that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeExplainability</a> operation.</p>',
    successDescription: 'Success',
  })
  .input(DeleteExplainabilityRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
