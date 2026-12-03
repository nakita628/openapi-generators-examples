import { os } from '@orpc/server'
import { DeleteFileInputSchema, DeleteFileOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413DeleteFile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.DeleteFile',
    description:
      'Deletes a specified file from a specified branch. A commit is created on the branch that contains the revision. The file still exists in the commits earlier to the commit that contains the deletion.',
    successDescription: 'Success',
  })
  .input(DeleteFileInputSchema)
  .output(DeleteFileOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
