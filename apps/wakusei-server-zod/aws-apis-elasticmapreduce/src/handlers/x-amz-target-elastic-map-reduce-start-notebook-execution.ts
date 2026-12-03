import { os } from '@orpc/server'
import {
  StartNotebookExecutionInputSchema,
  StartNotebookExecutionOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceStartNotebookExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.StartNotebookExecution',
    description: 'Starts a notebook execution.',
    successDescription: 'Success',
  })
  .input(StartNotebookExecutionInputSchema)
  .output(StartNotebookExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
