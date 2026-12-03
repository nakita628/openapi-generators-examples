import { os } from '@orpc/server'
import { ListStatementsRequestSchema, ListStatementsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueListStatements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListStatements',
    description: 'Lists statements for the session.',
    successDescription: 'Success',
  })
  .input(ListStatementsRequestSchema)
  .output(ListStatementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
