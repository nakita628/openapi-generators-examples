import { os } from '@orpc/server'
import {
  DeleteSourceCredentialsInputSchema,
  DeleteSourceCredentialsOutputSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006DeleteSourceCredentials = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DeleteSourceCredentials',
    description: ' Deletes a set of GitHub, GitHub Enterprise, or Bitbucket source credentials. ',
    successDescription: 'Success',
  })
  .input(DeleteSourceCredentialsInputSchema)
  .output(DeleteSourceCredentialsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
