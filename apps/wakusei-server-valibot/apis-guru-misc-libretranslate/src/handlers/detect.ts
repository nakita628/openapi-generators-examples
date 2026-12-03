import { os } from '@orpc/server'

export const postDetect = os
  .route({
    method: 'POST',
    path: '/detect',
    tags: ['translate'],
    summary: 'Detect the language of a single text',
    successDescription: 'Detections',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
