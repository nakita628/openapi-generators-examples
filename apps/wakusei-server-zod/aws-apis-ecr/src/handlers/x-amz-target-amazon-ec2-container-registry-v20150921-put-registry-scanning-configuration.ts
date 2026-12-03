import { os } from '@orpc/server'
import {
  PutRegistryScanningConfigurationRequestSchema,
  PutRegistryScanningConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration',
    description: 'Creates or updates the scanning configuration for your private registry.',
    successDescription: 'Success',
  })
  .input(PutRegistryScanningConfigurationRequestSchema)
  .output(PutRegistryScanningConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
