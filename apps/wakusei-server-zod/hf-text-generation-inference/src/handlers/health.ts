import { os } from '@orpc/server'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Text Generation Inference'],
    summary: 'Health check method',
    successDescription: 'Everything is working fine',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
