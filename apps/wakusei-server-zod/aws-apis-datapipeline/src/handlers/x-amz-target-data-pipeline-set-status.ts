import { os } from '@orpc/server'
import { SetStatusInputSchema } from '../components'

export const postXAmzTargetDataPipelineSetStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.SetStatus',
    description:
      'Requests that the status of the specified physical or logical pipeline objects be updated in the specified pipeline. This update might not occur immediately, but is eventually consistent. The status that can be set depends on the type of object (for example, DataNode or Activity). You cannot perform this operation on <code>FINISHED</code> pipelines and attempting to do so returns <code>InvalidRequestException</code>.',
    successDescription: 'Success',
  })
  .input(SetStatusInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
