import { os } from '@orpc/server'

export const postWatermarkImage = os
  .route({
    method: 'POST',
    path: '/WatermarkImage',
    tags: ['Files'],
    summary: 'Files - Watermark Image',
    description: 'Add watermark text to an image',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
