import { os } from '@orpc/server'
import {
  ImportSourceCredentialsInputSchema,
  ImportSourceCredentialsOutputSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006ImportSourceCredentials = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ImportSourceCredentials',
    description:
      ' Imports the source repository credentials for an CodeBuild project that has its source code stored in a GitHub, GitHub Enterprise, or Bitbucket repository. ',
    successDescription: 'Success',
  })
  .input(ImportSourceCredentialsInputSchema)
  .output(ImportSourceCredentialsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
