import { os } from '@orpc/server'
import { DeleteEvaluationInputSchema, DeleteEvaluationOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212DeleteEvaluation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.DeleteEvaluation',
    description:
      '<p>Assigns the <code>DELETED</code> status to an <code>Evaluation</code>, rendering it unusable.</p> <p>After invoking the <code>DeleteEvaluation</code> operation, you can use the <code>GetEvaluation</code> operation to verify that the status of the <code>Evaluation</code> changed to <code>DELETED</code>.</p> <p> <b>Caution:</b> The results of the <code>DeleteEvaluation</code> operation are irreversible.</p>',
    successDescription: 'Success',
  })
  .input(DeleteEvaluationInputSchema)
  .output(DeleteEvaluationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
