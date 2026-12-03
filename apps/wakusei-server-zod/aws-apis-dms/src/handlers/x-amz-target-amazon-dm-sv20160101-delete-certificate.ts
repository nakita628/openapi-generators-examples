import { os } from '@orpc/server'
import { DeleteCertificateMessageSchema, DeleteCertificateResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DeleteCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate',
    description: 'Deletes the specified certificate. ',
    successDescription: 'Success',
  })
  .input(DeleteCertificateMessageSchema)
  .output(DeleteCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
