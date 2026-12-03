import { os } from '@orpc/server'
import { UntagResourceInputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UntagResource',
    description:
      'Removes tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.',
    successDescription: 'Success',
  })
  .input(UntagResourceInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
