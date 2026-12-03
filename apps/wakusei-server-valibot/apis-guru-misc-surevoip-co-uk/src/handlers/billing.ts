import { os } from '@orpc/server'

export const getBilling = os
  .route({
    method: 'GET',
    path: '/billing',
    tags: ['billing'],
    summary: 'List global billing detail',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
