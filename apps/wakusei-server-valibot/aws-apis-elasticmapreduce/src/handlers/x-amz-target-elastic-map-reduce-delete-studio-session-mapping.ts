import { os } from '@orpc/server'
import { DeleteStudioSessionMappingInputSchema } from '../components'

export const postXAmzTargetElasticMapReduceDeleteStudioSessionMapping = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping',
    description: 'Removes a user or group from an Amazon EMR Studio.',
    successDescription: 'Success',
  })
  .input(DeleteStudioSessionMappingInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
