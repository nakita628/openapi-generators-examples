import { os } from '@orpc/server'
import { BatchExecuteStatementInputSchema, BatchExecuteStatementOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810BatchExecuteStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.BatchExecuteStatement',
    description:
      '<p>This operation allows you to perform batch reads or writes on data stored in DynamoDB, using PartiQL. Each read statement in a <code>BatchExecuteStatement</code> must specify an equality condition on all key attributes. This enforces that each <code>SELECT</code> statement in a batch returns at most a single item.</p> <note> <p>The entire batch must consist of either read statements or write statements, you cannot mix both in one batch.</p> </note> <important> <p>A HTTP 200 response does not mean that all statements in the BatchExecuteStatement succeeded. Error details for individual statements can be found under the <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchStatementResponse.html#DDB-Type-BatchStatementResponse-Error">Error</a> field of the <code>BatchStatementResponse</code> for each statement.</p> </important>',
    successDescription: 'Success',
  })
  .input(BatchExecuteStatementInputSchema)
  .output(BatchExecuteStatementOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
