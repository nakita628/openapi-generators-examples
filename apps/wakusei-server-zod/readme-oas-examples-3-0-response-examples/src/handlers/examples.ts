import { os } from '@orpc/server'

export const getExamples = os
  .route({
    method: 'GET',
    path: '/examples',
    description: 'Showcase of responses with an `examples` property present.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
