import { os } from '@orpc/server'
import { DeleteWebhookInputSchema, DeleteWebhookOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006DeleteWebhook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DeleteWebhook',
    description:
      'For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, stops CodeBuild from rebuilding the source code every time a code change is pushed to the repository.',
    successDescription: 'Success',
  })
  .input(DeleteWebhookInputSchema)
  .output(DeleteWebhookOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
