import { os } from '@orpc/server'
import { type } from 'arktype'

export const postImageWatermark = os
  .route({
    method: 'POST',
    path: '/image-watermark',
    tags: ['Imaging'],
    summary: 'Image Watermark',
    description: 'Watermark one image with another image',
  })
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
