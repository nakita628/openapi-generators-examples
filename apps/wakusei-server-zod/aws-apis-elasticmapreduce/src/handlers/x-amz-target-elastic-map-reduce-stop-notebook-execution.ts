import { os } from '@orpc/server'
import { StopNotebookExecutionInputSchema } from '../components'

export const postXAmzTargetElasticMapReduceStopNotebookExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.StopNotebookExecution',
    description: 'Stops a notebook execution.',
    successDescription: 'Success',
  })
  .input(StopNotebookExecutionInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
