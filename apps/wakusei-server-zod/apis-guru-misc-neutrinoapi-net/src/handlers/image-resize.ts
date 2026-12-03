import { os } from '@orpc/server'
import * as z from 'zod'

export const postImageResize = os
  .route({
    method: 'POST',
    path: '/image-resize',
    tags: ['Imaging'],
    summary: 'Image Resize',
    description: 'Resize an image and output as either JPEG or PNG',
  })
  .output(z.file().default(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
