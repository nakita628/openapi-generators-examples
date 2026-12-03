import { os } from '@orpc/server'
import { CreateRepositoryInputSchema, CreateRepositoryOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413CreateRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.CreateRepository',
    description: 'Creates a new, empty repository.',
    successDescription: 'Success',
  })
  .input(CreateRepositoryInputSchema)
  .output(CreateRepositoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
