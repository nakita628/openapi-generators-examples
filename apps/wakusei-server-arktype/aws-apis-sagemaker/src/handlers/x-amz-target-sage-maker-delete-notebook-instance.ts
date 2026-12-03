import { os } from '@orpc/server'
import { DeleteNotebookInstanceInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteNotebookInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteNotebookInstance',
    description:
      '<p> Deletes an SageMaker notebook instance. Before you can delete a notebook instance, you must call the <code>StopNotebookInstance</code> API. </p> <important> <p>When you delete a notebook instance, you lose all of your data. SageMaker removes the ML compute instance, and deletes the ML storage volume and the network interface associated with the notebook instance. </p> </important>',
    successDescription: 'Success',
  })
  .input(DeleteNotebookInstanceInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
