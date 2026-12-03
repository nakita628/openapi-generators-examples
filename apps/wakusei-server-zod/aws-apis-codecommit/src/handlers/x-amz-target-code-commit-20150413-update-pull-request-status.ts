import { os } from '@orpc/server'
import {
  UpdatePullRequestStatusInputSchema,
  UpdatePullRequestStatusOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413UpdatePullRequestStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus',
    description: 'Updates the status of a pull request. ',
    successDescription: 'Success',
  })
  .input(UpdatePullRequestStatusInputSchema)
  .output(UpdatePullRequestStatusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
