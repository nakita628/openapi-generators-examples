import { os } from '@orpc/server'
import { IsVpcPeeredRequestSchema, IsVpcPeeredResultSchema } from '../components'

export const postXAmzTargetLightsail20161128IsVpcPeered = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.IsVpcPeered',
    description: 'Returns a Boolean value indicating whether your Lightsail VPC is peered.',
    successDescription: 'Success',
  })
  .input(IsVpcPeeredRequestSchema)
  .output(IsVpcPeeredResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
