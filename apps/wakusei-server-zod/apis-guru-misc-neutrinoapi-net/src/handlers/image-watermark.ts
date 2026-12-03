import { os } from '@orpc/server'
import * as z from 'zod'

export const postImageWatermark = os
  .route({
    method: 'POST',
    path: '/image-watermark',
    tags: ['Imaging'],
    summary: 'Image Watermark',
    description: 'Watermark one image with another image',
  })
  .output(z.file().default(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
