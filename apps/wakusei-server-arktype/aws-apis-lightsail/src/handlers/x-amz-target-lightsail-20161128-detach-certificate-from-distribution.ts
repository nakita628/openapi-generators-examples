import { os } from '@orpc/server'
import {
  DetachCertificateFromDistributionRequestSchema,
  DetachCertificateFromDistributionResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128DetachCertificateFromDistribution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution',
    description:
      '<p>Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After the certificate is detached, your distribution stops accepting traffic for all of the domains that are associated with the certificate.</p>',
    successDescription: 'Success',
  })
  .input(DetachCertificateFromDistributionRequestSchema)
  .output(DetachCertificateFromDistributionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
