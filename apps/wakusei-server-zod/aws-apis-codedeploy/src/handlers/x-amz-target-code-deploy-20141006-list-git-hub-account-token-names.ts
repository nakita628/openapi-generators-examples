import { os } from '@orpc/server'
import {
  ListGitHubAccountTokenNamesInputSchema,
  ListGitHubAccountTokenNamesOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006ListGitHubAccountTokenNames = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.ListGitHubAccountTokenNames',
    description: 'Lists the names of stored connections to GitHub accounts.',
    successDescription: 'Success',
  })
  .input(ListGitHubAccountTokenNamesInputSchema)
  .output(ListGitHubAccountTokenNamesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
