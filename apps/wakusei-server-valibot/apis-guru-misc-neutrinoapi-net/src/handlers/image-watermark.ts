import { os } from '@orpc/server'
import * as v from 'valibot'

export const postImageWatermark = os
  .route({
    method: 'POST',
    path: '/image-watermark',
    tags: ['Imaging'],
    summary: 'Image Watermark',
    description: 'Watermark one image with another image',
  })
  .output(v.optional(v.file(), ''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
