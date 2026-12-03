import { os } from '@orpc/server'
import { ImportKeyPairRequestSchema, ImportKeyPairResultSchema } from '../components'

export const postXAmzTargetLightsail20161128ImportKeyPair = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.ImportKeyPair',
    description: 'Imports a public SSH key from a specific key pair.',
    successDescription: 'Success',
  })
  .input(ImportKeyPairRequestSchema)
  .output(ImportKeyPairResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
