import { os } from '@orpc/server'
import { CreateStreamingURLRequestSchema, CreateStreamingURLResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateStreamingURL = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL',
    description:
      'Creates a temporary URL to start an AppStream 2.0 streaming session for the specified user. A streaming URL enables application streaming to be tested without user setup. ',
    successDescription: 'Success',
  })
  .input(CreateStreamingURLRequestSchema)
  .output(CreateStreamingURLResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
