import { os } from '@orpc/server'
import {
  UpdateNotebookInstanceInputSchema,
  UpdateNotebookInstanceOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerUpdateNotebookInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateNotebookInstance',
    description:
      'Updates a notebook instance. NotebookInstance updates include upgrading or downgrading the ML compute instance used for your notebook instance to accommodate changes in your workload requirements.',
    successDescription: 'Success',
  })
  .input(UpdateNotebookInstanceInputSchema)
  .output(UpdateNotebookInstanceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
