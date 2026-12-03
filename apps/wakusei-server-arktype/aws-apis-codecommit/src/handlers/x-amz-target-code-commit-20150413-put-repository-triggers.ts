import { os } from '@orpc/server'
import { PutRepositoryTriggersInputSchema, PutRepositoryTriggersOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413PutRepositoryTriggers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers',
    description: 'Replaces all triggers for a repository. Used to create or delete triggers.',
    successDescription: 'Success',
  })
  .input(PutRepositoryTriggersInputSchema)
  .output(PutRepositoryTriggersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
