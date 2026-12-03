import { os } from '@orpc/server'
import {
  AttachCertificateToDistributionRequestSchema,
  AttachCertificateToDistributionResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128AttachCertificateToDistribution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution',
    description:
      '<p>Attaches an SSL/TLS certificate to your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After the certificate is attached, your distribution accepts HTTPS traffic for all of the domains that are associated with the certificate.</p> <p>Use the <code>CreateCertificate</code> action to create a certificate that you can attach to your distribution.</p> <important> <p>Only certificates created in the <code>us-east-1</code> Amazon Web Services Region can be attached to Lightsail distributions. Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the <code>us-east-1</code> Region.</p> </important>',
    successDescription: 'Success',
  })
  .input(AttachCertificateToDistributionRequestSchema)
  .output(AttachCertificateToDistributionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
