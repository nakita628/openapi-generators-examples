import { os } from '@orpc/server'

export const postResizeImage = os
  .route({
    method: 'POST',
    path: '/ResizeImage',
    tags: ['Files'],
    summary: 'Files - Resize Image',
    description: 'Resize an image',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
