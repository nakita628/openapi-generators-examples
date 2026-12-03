import { os } from '@orpc/server'
import {
  CreatePresignedNotebookUrlRequestSchema,
  CreatePresignedNotebookUrlResponseSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaCreatePresignedNotebookUrl = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl',
    description:
      'Gets an authentication token and the URL at which the notebook can be accessed. During programmatic access, <code>CreatePresignedNotebookUrl</code> must be called every 10 minutes to refresh the authentication token. For information about granting programmatic access, see <a href="https://docs.aws.amazon.com/athena/latest/ug/setting-up.html#setting-up-grant-programmatic-access">Grant programmatic access</a>.',
    successDescription: 'Success',
  })
  .input(CreatePresignedNotebookUrlRequestSchema)
  .output(CreatePresignedNotebookUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
