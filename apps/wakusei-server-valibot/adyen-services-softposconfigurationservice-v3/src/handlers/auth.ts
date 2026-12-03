import { os } from '@orpc/server'
import { CertificateLoadingRequestSchema, CertificateLoadingResponseSchema } from '../components'

export const postAuthCertificate = os
  .route({
    method: 'POST',
    path: '/auth/certificate',
    tags: ['Session authentication'],
    summary: 'Create a communication session',
    description:
      'Establishes a secure communication session between the Mobile SDK and the Adyen payments platform, through mutual authentication. The request sends a setup token that identifies the SDK and the device. The response returns a session token that the SDK can use to authenticate responses received from the Adyen payments platform.',
    successStatus: 201,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CertificateLoadingRequestSchema)
  .output(CertificateLoadingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
