import { os } from '@orpc/server'
import { CreateCertificateRequestSchema, CreateCertificateResultSchema } from '../components'

export const postXAmzTargetLightsail20161128CreateCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateCertificate',
    description:
      '<p>Creates an SSL/TLS certificate for an Amazon Lightsail content delivery network (CDN) distribution and a container service.</p> <p>After the certificate is valid, use the <code>AttachCertificateToDistribution</code> action to use the certificate and its domains with your distribution. Or use the <code>UpdateContainerService</code> action to use the certificate and its domains with your container service.</p> <important> <p>Only certificates created in the <code>us-east-1</code> Amazon Web Services Region can be attached to Lightsail distributions. Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the <code>us-east-1</code> Region.</p> </important>',
    successDescription: 'Success',
  })
  .input(CreateCertificateRequestSchema)
  .output(CreateCertificateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
