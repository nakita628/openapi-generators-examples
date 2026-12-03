import { os } from '@orpc/server'
import { PutFileInputSchema, PutFileOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413PutFile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.PutFile',
    description:
      'Adds or updates a file in a branch in an AWS CodeCommit repository, and generates a commit for the addition in the specified branch.',
    successDescription: 'Success',
  })
  .input(PutFileInputSchema)
  .output(PutFileOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
