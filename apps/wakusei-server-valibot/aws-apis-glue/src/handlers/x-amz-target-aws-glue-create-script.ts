import { os } from '@orpc/server'
import { CreateScriptRequestSchema, CreateScriptResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateScript = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateScript',
    description: 'Transforms a directed acyclic graph (DAG) into code.',
    successDescription: 'Success',
  })
  .input(CreateScriptRequestSchema)
  .output(CreateScriptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
