import { os } from '@orpc/server'
import { ExecuteTransactionInputSchema, ExecuteTransactionOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ExecuteTransaction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ExecuteTransaction',
    description:
      '<p>This operation allows you to perform transactional reads or writes on data stored in DynamoDB, using PartiQL.</p> <note> <p>The entire transaction must consist of either read statements or write statements, you cannot mix both in one transaction. The EXISTS function is an exception and can be used to check the condition of specific attributes of the item in a similar manner to <code>ConditionCheck</code> in the <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html#transaction-apis-txwriteitems">TransactWriteItems</a> API.</p> </note>',
    successDescription: 'Success',
  })
  .input(ExecuteTransactionInputSchema)
  .output(ExecuteTransactionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
