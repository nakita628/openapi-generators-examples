import { os } from '@orpc/server'
import {
  DescribeNotebookInstanceInputSchema,
  DescribeNotebookInstanceOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeNotebookInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeNotebookInstance',
    description: 'Returns information about a notebook instance.',
    successDescription: 'Success',
  })
  .input(DescribeNotebookInstanceInputSchema)
  .output(DescribeNotebookInstanceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
