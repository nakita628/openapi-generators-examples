import { os } from '@orpc/server'
import {
  GetLoadBalancerTlsCertificatesRequestSchema,
  GetLoadBalancerTlsCertificatesResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetLoadBalancerTlsCertificates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates',
    description:
      '<p>Returns information about the TLS certificates that are associated with the specified Lightsail load balancer.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p> <p>You can have a maximum of 2 certificates associated with a Lightsail load balancer. One is active and the other is inactive.</p>',
    successDescription: 'Success',
  })
  .input(GetLoadBalancerTlsCertificatesRequestSchema)
  .output(GetLoadBalancerTlsCertificatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
