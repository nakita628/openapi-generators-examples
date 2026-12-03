import { os } from '@orpc/server'
import { ImportCertificateMessageSchema, ImportCertificateResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101ImportCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.ImportCertificate',
    description: 'Uploads the specified certificate.',
    successDescription: 'Success',
  })
  .input(ImportCertificateMessageSchema)
  .output(ImportCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
