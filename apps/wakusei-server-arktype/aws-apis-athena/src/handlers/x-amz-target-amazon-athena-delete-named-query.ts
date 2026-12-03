import { os } from '@orpc/server'
import { DeleteNamedQueryInputSchema, DeleteNamedQueryOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaDeleteNamedQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.DeleteNamedQuery',
    description:
      '<p>Deletes the named query if you have access to the workgroup in which the query was saved.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteNamedQueryInputSchema)
  .output(DeleteNamedQueryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
