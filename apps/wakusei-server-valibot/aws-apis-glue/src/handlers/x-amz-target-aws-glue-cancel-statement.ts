import { os } from '@orpc/server'
import { CancelStatementRequestSchema, CancelStatementResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCancelStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CancelStatement',
    description: 'Cancels the statement.',
    successDescription: 'Success',
  })
  .input(CancelStatementRequestSchema)
  .output(CancelStatementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
