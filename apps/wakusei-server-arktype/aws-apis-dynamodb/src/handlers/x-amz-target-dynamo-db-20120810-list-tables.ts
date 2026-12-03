import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTablesOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListTables = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListTables',
    description:
      'Returns an array of table names associated with the current account and endpoint. The output from <code>ListTables</code> is paginated, with each page returning a maximum of 100 table names.',
    successDescription: 'Success',
  })
  .input(type({ 'Limit?': type('string'), 'ExclusiveStartTableName?': type('string') }))
  .output(ListTablesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
