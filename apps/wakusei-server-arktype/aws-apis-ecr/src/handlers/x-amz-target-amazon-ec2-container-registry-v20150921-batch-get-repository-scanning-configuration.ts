import { os } from '@orpc/server'
import {
  BatchGetRepositoryScanningConfigurationRequestSchema,
  BatchGetRepositoryScanningConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfiguration =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration',
      description: 'Gets the scanning configuration for one or more repositories.',
      successDescription: 'Success',
    })
    .input(BatchGetRepositoryScanningConfigurationRequestSchema)
    .output(BatchGetRepositoryScanningConfigurationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
