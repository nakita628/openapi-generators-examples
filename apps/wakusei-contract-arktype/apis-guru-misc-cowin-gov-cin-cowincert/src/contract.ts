import { oc } from '@orpc/contract'
import { CertificateRequestSchema } from './components'

export const contract = {
  postPdfCertificate: oc
    .route({
      method: 'POST',
      path: '/pdf/certificate',
      tags: ['certificate'],
      summary: 'Download the certificate in pdf format',
      successStatus: 201,
    })
    .input(CertificateRequestSchema),
}
