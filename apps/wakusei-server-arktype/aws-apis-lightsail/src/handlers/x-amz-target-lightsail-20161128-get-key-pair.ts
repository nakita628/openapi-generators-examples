import { os } from '@orpc/server'
import { GetKeyPairRequestSchema, GetKeyPairResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetKeyPair = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetKeyPair',
    description: 'Returns information about a specific key pair.',
    successDescription: 'Success',
  })
  .input(GetKeyPairRequestSchema)
  .output(GetKeyPairResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
