import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTablesOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListTables = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListTables',
    description:
      'Returns an array of table names associated with the current account and endpoint. The output from <code>ListTables</code> is paginated, with each page returning a maximum of 100 table names.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Limit: v.optional(v.string()), ExclusiveStartTableName: v.optional(v.string()) }),
  )
  .output(ListTablesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
