import { os } from '@orpc/server'
import { GetBlobInputSchema, GetBlobOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetBlob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetBlob',
    description: 'Returns the base-64 encoded content of an individual blob in a repository.',
    successDescription: 'Success',
  })
  .input(GetBlobInputSchema)
  .output(GetBlobOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
