import { os } from '@orpc/server'
import { type } from 'arktype'

export const postQrCode = os
  .route({
    method: 'POST',
    path: '/qr-code',
    tags: ['Imaging'],
    summary: 'QR Code',
    description: 'Generate a QR code as a PNG image',
  })
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
