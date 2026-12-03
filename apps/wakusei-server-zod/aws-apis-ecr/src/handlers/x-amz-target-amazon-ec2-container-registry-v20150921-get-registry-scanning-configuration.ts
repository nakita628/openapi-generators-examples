import { os } from '@orpc/server'
import {
  GetRegistryScanningConfigurationRequestSchema,
  GetRegistryScanningConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration',
    description: 'Retrieves the scanning configuration for a registry.',
    successDescription: 'Success',
  })
  .input(GetRegistryScanningConfigurationRequestSchema)
  .output(GetRegistryScanningConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
