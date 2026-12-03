import { os } from '@orpc/server'
import { InputQRCodeSchema } from '../components'

export const postGenerateQRCode = os
  .route({
    method: 'POST',
    path: '/GenerateQRCode',
    tags: ['Files'],
    summary: 'Files - Generate QR code',
    description: 'Generate a QR code image',
  })
  .input(InputQRCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
