import { os } from '@orpc/server'
import { DeleteCertificateRequestSchema, DeleteCertificateResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteCertificate',
    description:
      '<p>Deletes an SSL/TLS certificate for your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>Certificates that are currently attached to a distribution cannot be deleted. Use the <code>DetachCertificateFromDistribution</code> action to detach a certificate from a distribution.</p>',
    successDescription: 'Success',
  })
  .input(DeleteCertificateRequestSchema)
  .output(DeleteCertificateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
