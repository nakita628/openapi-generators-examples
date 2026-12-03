import { os } from '@orpc/server'
import {
  DeregisterWebhookWithThirdPartyInputSchema,
  DeregisterWebhookWithThirdPartyOutputSchema,
} from '../components'

export const postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdParty = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty',
    description:
      'Removes the connection between the webhook that was created by CodePipeline and the external tool with events to be detected. Currently supported only for webhooks that target an action type of GitHub.',
    successDescription: 'Success',
  })
  .input(DeregisterWebhookWithThirdPartyInputSchema)
  .output(DeregisterWebhookWithThirdPartyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
