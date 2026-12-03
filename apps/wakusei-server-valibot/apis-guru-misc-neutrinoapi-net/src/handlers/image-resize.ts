import { os } from '@orpc/server'
import * as v from 'valibot'

export const postImageResize = os
  .route({
    method: 'POST',
    path: '/image-resize',
    tags: ['Imaging'],
    summary: 'Image Resize',
    description: 'Resize an image and output as either JPEG or PNG',
  })
  .output(v.optional(v.file(), ''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
