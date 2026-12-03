import { os } from '@orpc/server'
import {
  CreateLoadBalancerTlsCertificateRequestSchema,
  CreateLoadBalancerTlsCertificateResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate',
    description:
      '<p>Creates an SSL/TLS certificate for an Amazon Lightsail load balancer.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p> <p>The <code>CreateLoadBalancerTlsCertificate</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateLoadBalancerTlsCertificateRequestSchema)
  .output(CreateLoadBalancerTlsCertificateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
