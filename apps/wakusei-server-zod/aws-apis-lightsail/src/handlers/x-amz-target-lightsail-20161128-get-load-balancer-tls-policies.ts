import { os } from '@orpc/server'
import {
  GetLoadBalancerTlsPoliciesRequestSchema,
  GetLoadBalancerTlsPoliciesResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetLoadBalancerTlsPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies',
    description:
      '<p>Returns a list of TLS security policies that you can apply to Lightsail load balancers.</p> <p>For more information about load balancer TLS security policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(GetLoadBalancerTlsPoliciesRequestSchema)
  .output(GetLoadBalancerTlsPoliciesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
