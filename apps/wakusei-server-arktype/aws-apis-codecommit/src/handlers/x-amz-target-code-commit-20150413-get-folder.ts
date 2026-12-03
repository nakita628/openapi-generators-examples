import { os } from '@orpc/server'
import { GetFolderInputSchema, GetFolderOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetFolder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetFolder',
    description: 'Returns the contents of a specified folder in a repository.',
    successDescription: 'Success',
  })
  .input(GetFolderInputSchema)
  .output(GetFolderOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
