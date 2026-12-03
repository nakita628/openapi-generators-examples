import { os } from '@orpc/server'

export const getXml = os
  .route({
    method: 'GET',
    path: '/xml',
    tags: ['Response formats'],
    summary: 'Returns a simple XML document.',
    successDescription: 'An XML document.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
