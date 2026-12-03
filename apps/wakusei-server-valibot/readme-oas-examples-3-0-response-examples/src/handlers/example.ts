import { os } from '@orpc/server'

export const getExample = os
  .route({
    method: 'GET',
    path: '/example',
    description: 'Showcase of responses with an `example` property present.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
