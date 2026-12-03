import { os } from '@orpc/server'
import { UpdateWebhookInputSchema, UpdateWebhookOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006UpdateWebhook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.UpdateWebhook',
    description:
      '<p> Updates the webhook associated with an CodeBuild build project. </p> <note> <p> If you use Bitbucket for your repository, <code>rotateSecret</code> is ignored. </p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateWebhookInputSchema)
  .output(UpdateWebhookOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
