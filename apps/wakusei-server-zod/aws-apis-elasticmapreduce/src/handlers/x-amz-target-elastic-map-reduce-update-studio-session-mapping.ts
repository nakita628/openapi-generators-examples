import { os } from '@orpc/server'
import { UpdateStudioSessionMappingInputSchema } from '../components'

export const postXAmzTargetElasticMapReduceUpdateStudioSessionMapping = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping',
    description:
      'Updates the session policy attached to the user or group for the specified Amazon EMR Studio.',
    successDescription: 'Success',
  })
  .input(UpdateStudioSessionMappingInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
