import { os } from '@orpc/server'
import { AcknowledgeJobInputSchema, AcknowledgeJobOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709AcknowledgeJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob',
    description:
      'Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only.',
    successDescription: 'Success',
  })
  .input(AcknowledgeJobInputSchema)
  .output(AcknowledgeJobOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
