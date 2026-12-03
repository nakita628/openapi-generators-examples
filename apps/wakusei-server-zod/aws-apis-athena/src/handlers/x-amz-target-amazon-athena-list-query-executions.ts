import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      WorkGroup: z
        .intersection(
          WorkGroupNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the workgroup from which queries are being returned. If a workgroup is not specified, a list of available query execution IDs for the queries in the primary workgroup is returned.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListQueryExecutionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
