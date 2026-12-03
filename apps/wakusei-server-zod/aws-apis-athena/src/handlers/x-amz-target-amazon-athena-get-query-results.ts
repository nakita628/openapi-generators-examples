import { os } from '@orpc/server'
import * as z from 'zod'
import { GetQueryResultsOutputSchema, QueryExecutionIdSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetQueryResults = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetQueryResults',
    description:
      '<p>Streams the results of a single query execution specified by <code>QueryExecutionId</code> from the Athena query results location in Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a> in the <i>Amazon Athena User Guide</i>. This request does not execute the query but returns results. Use <a>StartQueryExecution</a> to run a query.</p> <p>To stream query results successfully, the IAM principal with permission to call <code>GetQueryResults</code> also must have permissions to the Amazon S3 <code>GetObject</code> action for the Athena query results location.</p> <important> <p>IAM principals with permission to the Amazon S3 <code>GetObject</code> action for the query results location are able to retrieve query results from Amazon S3 even if permission to the <code>GetQueryResults</code> action is denied. To restrict user or role access, ensure that Amazon S3 permissions to the Athena query location are denied.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      QueryExecutionId: z.intersection(
        QueryExecutionIdSchema,
        z.any().meta({ description: 'The unique ID of the query execution.' }),
      ),
    }),
  )
  .output(GetQueryResultsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
