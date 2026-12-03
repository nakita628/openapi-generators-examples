import { os } from '@orpc/server'
import { StopQueryExecutionInputSchema, StopQueryExecutionOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaStopQueryExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.StopQueryExecution',
    description:
      '<p>Stops a query execution. Requires you to have access to the workgroup in which the query ran.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(StopQueryExecutionInputSchema)
  .output(StopQueryExecutionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
