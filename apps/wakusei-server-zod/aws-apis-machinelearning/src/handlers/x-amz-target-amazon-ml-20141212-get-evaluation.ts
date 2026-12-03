import { os } from '@orpc/server'
import { GetEvaluationInputSchema, GetEvaluationOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212GetEvaluation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.GetEvaluation',
    description:
      'Returns an <code>Evaluation</code> that includes metadata as well as the current status of the <code>Evaluation</code>.',
    successDescription: 'Success',
  })
  .input(GetEvaluationInputSchema)
  .output(GetEvaluationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
