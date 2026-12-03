import { os } from '@orpc/server'
import { DeleteBGPPeerRequestSchema, DeleteBGPPeerResponseSchema } from '../components'

export const postXAmzTargetOvertureServiceDeleteBGPPeer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DeleteBGPPeer',
    description:
      '<p>Deletes the specified BGP peer on the specified virtual interface with the specified customer address and ASN.</p> <p>You cannot delete the last BGP peer from a virtual interface.</p>',
    successDescription: 'Success',
  })
  .input(DeleteBGPPeerRequestSchema)
  .output(DeleteBGPPeerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
