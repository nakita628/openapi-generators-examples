import { os } from '@orpc/server'
import { EvaluateExpressionInputSchema, EvaluateExpressionOutputSchema } from '../components'

export const postXAmzTargetDataPipelineEvaluateExpression = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.EvaluateExpression',
    description:
      'Task runners call <code>EvaluateExpression</code> to evaluate a string in the context of the specified object. For example, a task runner can evaluate SQL queries stored in Amazon S3.',
    successDescription: 'Success',
  })
  .input(EvaluateExpressionInputSchema)
  .output(EvaluateExpressionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
