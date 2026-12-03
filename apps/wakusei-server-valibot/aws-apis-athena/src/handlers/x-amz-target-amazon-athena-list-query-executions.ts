import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListQueryExecutionsOutputSchema, WorkGroupNameSchema } from '../components'

export const postXAmzTargetAmazonAthenaListQueryExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListQueryExecutions',
    description:
      '<p>Provides a list of available query execution IDs for the queries in the specified workgroup. If a workgroup is not specified, returns a list of query execution IDs for the primary workgroup. Requires you to have access to the workgroup in which the queries ran.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WorkGroup: v.optional(
        v.intersect([
          WorkGroupNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the workgroup from which queries are being returned. If a workgroup is not specified, a list of available query execution IDs for the queries in the primary workgroup is returned.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListQueryExecutionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
