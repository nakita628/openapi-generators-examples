import { os } from '@orpc/server'
import { PeerVpcRequestSchema, PeerVpcResultSchema } from '../components'

export const postXAmzTargetLightsail20161128PeerVpc = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.PeerVpc',
    description: "Peers the Lightsail VPC with the user's default VPC.",
    successDescription: 'Success',
  })
  .input(PeerVpcRequestSchema)
  .output(PeerVpcResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
