import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListWebhooksOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709ListWebhooks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListWebhooks',
    description:
      'Gets a listing of all the webhooks in this Amazon Web Services Region for this account. The output lists all webhooks and includes the webhook URL and ARN and the configuration for each webhook.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListWebhooksOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
