import { os } from '@orpc/server'
import { ImportCertificateRequestSchema, ImportCertificateResponseSchema } from '../components'

export const postXAmzTargetTransferServiceImportCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ImportCertificate',
    description:
      'Imports the signing and encryption certificates that you need to create local (AS2) profiles and partner profiles.',
    successDescription: 'Success',
  })
  .input(ImportCertificateRequestSchema)
  .output(ImportCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
