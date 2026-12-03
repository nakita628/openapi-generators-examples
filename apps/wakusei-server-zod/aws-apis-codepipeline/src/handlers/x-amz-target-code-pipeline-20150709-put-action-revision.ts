import { os } from '@orpc/server'
import { PutActionRevisionInputSchema, PutActionRevisionOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709PutActionRevision = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.PutActionRevision',
    description: 'Provides information to CodePipeline about new revisions to a source.',
    successDescription: 'Success',
  })
  .input(PutActionRevisionInputSchema)
  .output(PutActionRevisionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
