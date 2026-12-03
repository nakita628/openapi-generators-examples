import { os } from '@orpc/server'
import { CreateCommitInputSchema, CreateCommitOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413CreateCommit = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.CreateCommit',
    description: 'Creates a commit for a repository on the tip of a specified branch.',
    successDescription: 'Success',
  })
  .input(CreateCommitInputSchema)
  .output(CreateCommitOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
