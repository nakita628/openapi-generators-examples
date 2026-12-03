import { os } from '@orpc/server'
import {
  DescribeNotebookExecutionInputSchema,
  DescribeNotebookExecutionOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceDescribeNotebookExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution',
    description: 'Provides details of a notebook execution.',
    successDescription: 'Success',
  })
  .input(DescribeNotebookExecutionInputSchema)
  .output(DescribeNotebookExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
