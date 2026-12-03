import { os } from '@orpc/server'
import {
  UpdateNotebookInstanceLifecycleConfigInputSchema,
  UpdateNotebookInstanceLifecycleConfigOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig',
    description:
      'Updates a notebook instance lifecycle configuration created with the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateNotebookInstanceLifecycleConfig.html">CreateNotebookInstanceLifecycleConfig</a> API.',
    successDescription: 'Success',
  })
  .input(UpdateNotebookInstanceLifecycleConfigInputSchema)
  .output(UpdateNotebookInstanceLifecycleConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
