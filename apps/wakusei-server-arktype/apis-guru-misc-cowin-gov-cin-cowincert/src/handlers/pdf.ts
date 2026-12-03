import { os } from '@orpc/server'
import { CertificateRequestSchema } from '../components'

export const postPdfCertificate = os
  .route({
    method: 'POST',
    path: '/pdf/certificate',
    tags: ['certificate'],
    summary: 'Download the certificate in pdf format',
    successStatus: 201,
  })
  .input(CertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
