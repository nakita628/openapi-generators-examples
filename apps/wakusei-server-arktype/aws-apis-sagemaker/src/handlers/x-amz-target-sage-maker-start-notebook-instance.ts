import { os } from '@orpc/server'
import { StartNotebookInstanceInputSchema } from '../components'

export const postXAmzTargetSageMakerStartNotebookInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StartNotebookInstance',
    description:
      "Launches an ML compute instance with the latest version of the libraries and attaches your ML storage volume. After configuring the notebook instance, SageMaker sets the notebook instance status to <code>InService</code>. A notebook instance's status must be <code>InService</code> before you can connect to your Jupyter notebook. ",
    successDescription: 'Success',
  })
  .input(StartNotebookInstanceInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
