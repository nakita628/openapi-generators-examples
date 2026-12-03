import { os } from '@orpc/server'
import {
  DeleteGitHubAccountTokenInputSchema,
  DeleteGitHubAccountTokenOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006DeleteGitHubAccountToken = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.DeleteGitHubAccountToken',
    description: 'Deletes a GitHub account connection.',
    successDescription: 'Success',
  })
  .input(DeleteGitHubAccountTokenInputSchema)
  .output(DeleteGitHubAccountTokenOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
