import { os } from '@orpc/server'
import {
  BatchGetQueryExecutionInputSchema,
  BatchGetQueryExecutionOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaBatchGetQueryExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.BatchGetQueryExecution',
    description:
      'Returns the details of a single query execution or a list of up to 50 query executions, which you provide as an array of query execution ID strings. Requires you to have access to the workgroup in which the queries ran. To get a list of query execution IDs, use <a>ListQueryExecutionsInput$WorkGroup</a>. Query executions differ from named (saved) queries. Use <a>BatchGetNamedQueryInput</a> to get details about named queries.',
    successDescription: 'Success',
  })
  .input(BatchGetQueryExecutionInputSchema)
  .output(BatchGetQueryExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
