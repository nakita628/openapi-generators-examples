import { os } from '@orpc/server'
import { type } from 'arktype'

export const postImageResize = os
  .route({
    method: 'POST',
    path: '/image-resize',
    tags: ['Imaging'],
    summary: 'Image Resize',
    description: 'Resize an image and output as either JPEG or PNG',
  })
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
