import { os } from '@orpc/server'
import { SetIpAddressTypeRequestSchema, SetIpAddressTypeResultSchema } from '../components'

export const postXAmzTargetLightsail20161128SetIpAddressType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.SetIpAddressType',
    description:
      '<p>Sets the IP address type for an Amazon Lightsail resource.</p> <p>Use this action to enable dual-stack for a resource, which enables IPv4 and IPv6 for the specified resource. Alternately, you can use this action to disable dual-stack, and enable IPv4 only.</p>',
    successDescription: 'Success',
  })
  .input(SetIpAddressTypeRequestSchema)
  .output(SetIpAddressTypeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
