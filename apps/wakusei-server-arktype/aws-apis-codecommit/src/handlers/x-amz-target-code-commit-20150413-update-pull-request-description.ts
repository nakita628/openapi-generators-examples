import { os } from '@orpc/server'
import {
  UpdatePullRequestDescriptionInputSchema,
  UpdatePullRequestDescriptionOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413UpdatePullRequestDescription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription',
    description: 'Replaces the contents of the description of a pull request.',
    successDescription: 'Success',
  })
  .input(UpdatePullRequestDescriptionInputSchema)
  .output(UpdatePullRequestDescriptionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
