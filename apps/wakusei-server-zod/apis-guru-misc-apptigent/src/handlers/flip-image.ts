import { os } from '@orpc/server'

export const postFlipImage = os
  .route({
    method: 'POST',
    path: '/FlipImage',
    tags: ['Files'],
    summary: 'Files - Flip Image',
    description: 'Flip an image (horizontal or vertical)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
