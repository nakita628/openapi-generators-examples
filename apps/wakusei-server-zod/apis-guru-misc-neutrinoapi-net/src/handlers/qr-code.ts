import { os } from '@orpc/server'
import * as z from 'zod'

export const postQrCode = os
  .route({
    method: 'POST',
    path: '/qr-code',
    tags: ['Imaging'],
    summary: 'QR Code',
    description: 'Generate a QR code as a PNG image',
  })
  .output(z.file().default(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
