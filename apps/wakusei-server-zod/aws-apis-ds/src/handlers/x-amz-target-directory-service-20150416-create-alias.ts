import { os } from '@orpc/server'
import { CreateAliasRequestSchema, CreateAliasResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416CreateAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.CreateAlias',
    description:
      '<p>Creates an alias for a directory and assigns the alias to the directory. The alias is used to construct the access URL for the directory, such as <code>http://&lt;alias&gt;.awsapps.com</code>.</p> <important> <p>After an alias has been created, it cannot be deleted or reused, so this operation should only be used when absolutely necessary.</p> </important>',
    successDescription: 'Success',
  })
  .input(CreateAliasRequestSchema)
  .output(CreateAliasResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
