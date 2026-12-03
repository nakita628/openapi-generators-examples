import { os } from '@orpc/server'
import {
  CreateImageBuilderStreamingURLRequestSchema,
  CreateImageBuilderStreamingURLResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURL = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL',
    description: 'Creates a URL to start an image builder streaming session.',
    successDescription: 'Success',
  })
  .input(CreateImageBuilderStreamingURLRequestSchema)
  .output(CreateImageBuilderStreamingURLResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
