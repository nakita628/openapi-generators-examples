import { os } from '@orpc/server'
import { BatchGetNamedQueryInputSchema, BatchGetNamedQueryOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaBatchGetNamedQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.BatchGetNamedQuery',
    description:
      'Returns the details of a single named query or a list of up to 50 queries, which you provide as an array of query ID strings. Requires you to have access to the workgroup in which the queries were saved. Use <a>ListNamedQueriesInput</a> to get the list of named query IDs in the specified workgroup. If information could not be retrieved for a submitted query ID, information about the query ID submitted is listed under <a>UnprocessedNamedQueryId</a>. Named queries differ from executed queries. Use <a>BatchGetQueryExecutionInput</a> to get details about each unique query execution, and <a>ListQueryExecutionsInput</a> to get a list of query execution IDs.',
    successDescription: 'Success',
  })
  .input(BatchGetNamedQueryInputSchema)
  .output(BatchGetNamedQueryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
