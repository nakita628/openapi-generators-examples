import { os } from '@orpc/server'

export const postCropImage = os
  .route({
    method: 'POST',
    path: '/CropImage',
    tags: ['Files'],
    summary: 'Files - Crop Image',
    description: 'Crop an image',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
