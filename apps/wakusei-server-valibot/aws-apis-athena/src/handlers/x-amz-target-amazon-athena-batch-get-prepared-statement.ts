import { os } from '@orpc/server'
import {
  BatchGetPreparedStatementInputSchema,
  BatchGetPreparedStatementOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaBatchGetPreparedStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement',
    description:
      'Returns the details of a single prepared statement or a list of up to 256 prepared statements for the array of prepared statement names that you provide. Requires you to have access to the workgroup to which the prepared statements belong. If a prepared statement cannot be retrieved for the name specified, the statement is listed in <code>UnprocessedPreparedStatementNames</code>.',
    successDescription: 'Success',
  })
  .input(BatchGetPreparedStatementInputSchema)
  .output(BatchGetPreparedStatementOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
