import { os } from '@orpc/server'
import { GetKeyPairsRequestSchema, GetKeyPairsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetKeyPairs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetKeyPairs',
    description: "Returns information about all key pairs in the user's account.",
    successDescription: 'Success',
  })
  .input(GetKeyPairsRequestSchema)
  .output(GetKeyPairsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
