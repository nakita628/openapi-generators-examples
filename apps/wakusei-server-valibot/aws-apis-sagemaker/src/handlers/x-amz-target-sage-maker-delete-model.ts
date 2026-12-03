import { os } from '@orpc/server'
import { DeleteModelInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteModel',
    description:
      'Deletes a model. The <code>DeleteModel</code> API deletes only the model entry that was created in SageMaker when you called the <code>CreateModel</code> API. It does not delete model artifacts, inference code, or the IAM role that you specified when creating the model. ',
    successDescription: 'Success',
  })
  .input(DeleteModelInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
