import { os } from '@orpc/server'
import { ListSourceCredentialsInputSchema, ListSourceCredentialsOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006ListSourceCredentials = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListSourceCredentials',
    description: ' Returns a list of <code>SourceCredentialsInfo</code> objects. ',
    successDescription: 'Success',
  })
  .input(ListSourceCredentialsInputSchema)
  .output(ListSourceCredentialsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
