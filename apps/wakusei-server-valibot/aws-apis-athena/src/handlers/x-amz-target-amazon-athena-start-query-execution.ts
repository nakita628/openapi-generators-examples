import { os } from '@orpc/server'
import { StartQueryExecutionInputSchema, StartQueryExecutionOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaStartQueryExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.StartQueryExecution',
    description:
      'Runs the SQL query statements contained in the <code>Query</code>. Requires you to have access to the workgroup in which the query ran. Running queries against an external catalog requires <a>GetDataCatalog</a> permission to the catalog. For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.',
    successDescription: 'Success',
  })
  .input(StartQueryExecutionInputSchema)
  .output(StartQueryExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
