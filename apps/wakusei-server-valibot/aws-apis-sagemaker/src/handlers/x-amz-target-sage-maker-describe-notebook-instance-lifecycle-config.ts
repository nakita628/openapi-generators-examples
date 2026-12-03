import { os } from '@orpc/server'
import {
  DescribeNotebookInstanceLifecycleConfigInputSchema,
  DescribeNotebookInstanceLifecycleConfigOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig',
    description:
      '<p>Returns a description of a notebook instance lifecycle configuration.</p> <p>For information about notebook instance lifestyle configurations, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/notebook-lifecycle-config.html">Step 2.1: (Optional) Customize a Notebook Instance</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeNotebookInstanceLifecycleConfigInputSchema)
  .output(DescribeNotebookInstanceLifecycleConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
