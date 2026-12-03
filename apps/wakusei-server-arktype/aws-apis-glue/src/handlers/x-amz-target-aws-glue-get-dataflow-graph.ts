import { os } from '@orpc/server'
import { GetDataflowGraphRequestSchema, GetDataflowGraphResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetDataflowGraph = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDataflowGraph',
    description: 'Transforms a Python script into a directed acyclic graph (DAG). ',
    successDescription: 'Success',
  })
  .input(GetDataflowGraphRequestSchema)
  .output(GetDataflowGraphResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
