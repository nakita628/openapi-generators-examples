import { os } from '@orpc/server'
import { UpdateEvaluationInputSchema, UpdateEvaluationOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212UpdateEvaluation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.UpdateEvaluation',
    description:
      '<p>Updates the <code>EvaluationName</code> of an <code>Evaluation</code>.</p> <p>You can use the <code>GetEvaluation</code> operation to view the contents of the updated data element.</p>',
    successDescription: 'Success',
  })
  .input(UpdateEvaluationInputSchema)
  .output(UpdateEvaluationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
