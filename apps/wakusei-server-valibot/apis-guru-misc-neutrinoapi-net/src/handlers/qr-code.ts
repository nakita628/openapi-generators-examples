import { os } from '@orpc/server'
import * as v from 'valibot'

export const postQrCode = os
  .route({
    method: 'POST',
    path: '/qr-code',
    tags: ['Imaging'],
    summary: 'QR Code',
    description: 'Generate a QR code as a PNG image',
  })
  .output(v.optional(v.file(), ''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
