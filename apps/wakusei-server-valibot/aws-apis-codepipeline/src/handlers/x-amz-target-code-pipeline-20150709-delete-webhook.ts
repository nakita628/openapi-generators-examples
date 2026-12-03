import { os } from '@orpc/server'
import { DeleteWebhookInputSchema, DeleteWebhookOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709DeleteWebhook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.DeleteWebhook',
    description:
      'Deletes a previously created webhook by name. Deleting the webhook stops CodePipeline from starting a pipeline every time an external event occurs. The API returns successfully when trying to delete a webhook that is already deleted. If a deleted webhook is re-created by calling PutWebhook with the same name, it will have a different URL.',
    successDescription: 'Success',
  })
  .input(DeleteWebhookInputSchema)
  .output(DeleteWebhookOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
