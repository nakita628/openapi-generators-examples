import { os } from '@orpc/server'
import * as z from 'zod'
import { ListWebhooksOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709ListWebhooks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListWebhooks',
    description:
      'Gets a listing of all the webhooks in this Amazon Web Services Region for this account. The output lists all webhooks and includes the webhook URL and ARN and the configuration for each webhook.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListWebhooksOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
