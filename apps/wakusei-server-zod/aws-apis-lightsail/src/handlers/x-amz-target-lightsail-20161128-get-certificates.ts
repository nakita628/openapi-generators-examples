import { os } from '@orpc/server'
import { GetCertificatesRequestSchema, GetCertificatesResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetCertificates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetCertificates',
    description:
      '<p>Returns information about one or more Amazon Lightsail SSL/TLS certificates.</p> <note> <p>To get a summary of a certificate, ommit <code>includeCertificateDetails</code> from your request. The response will include only the certificate Amazon Resource Name (ARN), certificate name, domain name, and tags.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetCertificatesRequestSchema)
  .output(GetCertificatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
