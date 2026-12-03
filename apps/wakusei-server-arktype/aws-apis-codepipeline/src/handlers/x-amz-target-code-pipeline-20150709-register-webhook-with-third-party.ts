import { os } from '@orpc/server'
import {
  RegisterWebhookWithThirdPartyInputSchema,
  RegisterWebhookWithThirdPartyOutputSchema,
} from '../components'

export const postXAmzTargetCodePipeline20150709RegisterWebhookWithThirdParty = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty',
    description:
      'Configures a connection between the webhook that was created and the external tool with events to be detected.',
    successDescription: 'Success',
  })
  .input(RegisterWebhookWithThirdPartyInputSchema)
  .output(RegisterWebhookWithThirdPartyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
