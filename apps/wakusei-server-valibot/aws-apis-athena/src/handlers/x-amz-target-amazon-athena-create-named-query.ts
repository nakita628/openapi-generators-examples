import { os } from '@orpc/server'
import { CreateNamedQueryInputSchema, CreateNamedQueryOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaCreateNamedQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.CreateNamedQuery',
    description:
      '<p>Creates a named query in the specified workgroup. Requires that you have access to the workgroup.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(CreateNamedQueryInputSchema)
  .output(CreateNamedQueryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
