import { os } from '@orpc/server'
import { CreateActionRequestSchema, CreateActionResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateAction',
    description:
      'Creates an <i>action</i>. An action is a lineage tracking entity that represents an action or activity. For example, a model deployment or an HPO job. Generally, an action involves at least one input or output artifact. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
    successDescription: 'Success',
  })
  .input(CreateActionRequestSchema)
  .output(CreateActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
