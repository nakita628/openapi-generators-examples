import { os } from '@orpc/server'
import {
  GetStudioSessionMappingInputSchema,
  GetStudioSessionMappingOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceGetStudioSessionMapping = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping',
    description:
      'Fetches mapping details for the specified Amazon EMR Studio and identity (user or group).',
    successDescription: 'Success',
  })
  .input(GetStudioSessionMappingInputSchema)
  .output(GetStudioSessionMappingOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
