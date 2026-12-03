import { os } from '@orpc/server'
import { UpdateCertificateRequestSchema, UpdateCertificateResponseSchema } from '../components'

export const postXAmzTargetTransferServiceUpdateCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.UpdateCertificate',
    description: 'Updates the active and inactive dates for a certificate.',
    successDescription: 'Success',
  })
  .input(UpdateCertificateRequestSchema)
  .output(UpdateCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
