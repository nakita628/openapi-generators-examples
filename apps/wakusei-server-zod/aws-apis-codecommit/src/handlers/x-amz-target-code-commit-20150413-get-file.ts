import { os } from '@orpc/server'
import { GetFileInputSchema, GetFileOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetFile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetFile',
    description: 'Returns the base-64 encoded contents of a specified file and its metadata.',
    successDescription: 'Success',
  })
  .input(GetFileInputSchema)
  .output(GetFileOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
