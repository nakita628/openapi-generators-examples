import { os } from '@orpc/server'
import { DeleteNotebookInstanceLifecycleConfigInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig',
    description: 'Deletes a notebook instance lifecycle configuration.',
    successDescription: 'Success',
  })
  .input(DeleteNotebookInstanceLifecycleConfigInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
