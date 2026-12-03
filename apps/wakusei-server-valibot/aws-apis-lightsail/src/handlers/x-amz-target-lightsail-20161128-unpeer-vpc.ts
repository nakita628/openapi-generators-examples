import { os } from '@orpc/server'
import { UnpeerVpcRequestSchema, UnpeerVpcResultSchema } from '../components'

export const postXAmzTargetLightsail20161128UnpeerVpc = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.UnpeerVpc',
    description: "Unpeers the Lightsail VPC from the user's default VPC.",
    successDescription: 'Success',
  })
  .input(UnpeerVpcRequestSchema)
  .output(UnpeerVpcResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
