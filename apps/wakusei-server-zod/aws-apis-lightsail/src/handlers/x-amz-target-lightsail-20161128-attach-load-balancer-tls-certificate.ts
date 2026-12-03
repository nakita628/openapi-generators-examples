import { os } from '@orpc/server'
import {
  AttachLoadBalancerTlsCertificateRequestSchema,
  AttachLoadBalancerTlsCertificateResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate',
    description:
      '<p>Attaches a Transport Layer Security (TLS) certificate to your load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p> <p>Once you create and validate your certificate, you can attach it to your load balancer. You can also use this API to rotate the certificates on your account. Use the <code>AttachLoadBalancerTlsCertificate</code> action with the non-attached certificate, and it will replace the existing one and become the attached certificate.</p> <p>The <code>AttachLoadBalancerTlsCertificate</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(AttachLoadBalancerTlsCertificateRequestSchema)
  .output(AttachLoadBalancerTlsCertificateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
