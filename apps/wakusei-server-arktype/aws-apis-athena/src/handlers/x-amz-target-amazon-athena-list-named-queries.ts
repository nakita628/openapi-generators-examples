import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListNamedQueriesOutputSchema, WorkGroupNameSchema } from '../components'

export const postXAmzTargetAmazonAthenaListNamedQueries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListNamedQueries',
    description:
      '<p>Provides a list of available query IDs only for queries saved in the specified workgroup. Requires that you have access to the specified workgroup. If a workgroup is not specified, lists the saved queries for the primary workgroup.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'WorkGroup?': type(WorkGroupNameSchema).and(
        type('unknown').describe(
          'The name of the workgroup from which the named queries are being returned. If a workgroup is not specified, the saved queries for the primary workgroup are returned.',
        ),
      ),
    }),
  )
  .output(ListNamedQueriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
