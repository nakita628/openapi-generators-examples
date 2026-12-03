import { os } from '@orpc/server'
import { RunStatementRequestSchema, RunStatementResponseSchema } from '../components'

export const postXAmzTargetAWSGlueRunStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.RunStatement',
    description: 'Executes the statement.',
    successDescription: 'Success',
  })
  .input(RunStatementRequestSchema)
  .output(RunStatementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
