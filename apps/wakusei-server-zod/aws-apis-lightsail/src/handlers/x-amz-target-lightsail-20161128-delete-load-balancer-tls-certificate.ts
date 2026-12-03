import { os } from '@orpc/server'
import {
  DeleteLoadBalancerTlsCertificateRequestSchema,
  DeleteLoadBalancerTlsCertificateResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate',
    description:
      '<p>Deletes an SSL/TLS certificate associated with a Lightsail load balancer.</p> <p>The <code>DeleteLoadBalancerTlsCertificate</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteLoadBalancerTlsCertificateRequestSchema)
  .output(DeleteLoadBalancerTlsCertificateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
