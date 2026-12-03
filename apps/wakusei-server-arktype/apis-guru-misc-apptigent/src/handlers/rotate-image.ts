import { os } from '@orpc/server'

export const postRotateImage = os
  .route({
    method: 'POST',
    path: '/RotateImage',
    tags: ['Files'],
    summary: 'Files - Rotate Image',
    description: 'Rotate an image by specified number of degrees',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
