import { os } from '@orpc/server'
import { GetRepositoryTriggersInputSchema, GetRepositoryTriggersOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetRepositoryTriggers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers',
    description: 'Gets information about triggers configured for a repository.',
    successDescription: 'Success',
  })
  .input(GetRepositoryTriggersInputSchema)
  .output(GetRepositoryTriggersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
