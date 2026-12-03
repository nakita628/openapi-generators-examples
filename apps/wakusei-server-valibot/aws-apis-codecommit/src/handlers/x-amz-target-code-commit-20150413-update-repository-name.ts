import { os } from '@orpc/server'
import { UpdateRepositoryNameInputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413UpdateRepositoryName = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName',
    description:
      'Renames a repository. The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. The suffix .git is prohibited. For more information about the limits on repository names, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html">Limits</a> in the AWS CodeCommit User Guide.',
    successDescription: 'Success',
  })
  .input(UpdateRepositoryNameInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
