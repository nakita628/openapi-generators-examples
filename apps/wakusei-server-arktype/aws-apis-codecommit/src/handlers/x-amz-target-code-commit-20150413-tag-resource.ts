import { os } from '@orpc/server'
import { TagResourceInputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.TagResource',
    description:
      'Adds or updates tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.',
    successDescription: 'Success',
  })
  .input(TagResourceInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
