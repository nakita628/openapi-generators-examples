import { os } from '@orpc/server'
import { GetStatementRequestSchema, GetStatementResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetStatement',
    description: 'Retrieves the statement.',
    successDescription: 'Success',
  })
  .input(GetStatementRequestSchema)
  .output(GetStatementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
