import { os } from '@orpc/server'
import { AutoQRCodeBatchSchema } from '../components'

export const postBatchQrcode = os
  .route({
    method: 'POST',
    path: '/batch/qrcode',
    tags: ['Multiple QR Codes'],
    summary: 'QR Code Batch',
    description:
      'This endpoint allows you to generate an archive containing multiple QR Codes with a single request. The endpoint response is the archive containing the generated image files and `items.json` file which is a record of the specifications of each of the files in the archive.',
    successDescription: 'Return an images bundle',
  })
  .input(AutoQRCodeBatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
