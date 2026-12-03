import { os } from '@orpc/server'
import {
  PutImageScanningConfigurationRequestSchema,
  PutImageScanningConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration',
    description:
      '<important> <p>The <code>PutImageScanningConfiguration</code> API is being deprecated, in favor of specifying the image scanning configuration at the registry level. For more information, see <a>PutRegistryScanningConfiguration</a>.</p> </important> <p>Updates the image scanning configuration for the specified repository.</p>',
    successDescription: 'Success',
  })
  .input(PutImageScanningConfigurationRequestSchema)
  .output(PutImageScanningConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
