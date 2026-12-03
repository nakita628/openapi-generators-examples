import { os } from '@orpc/server'

export const getSubmissionsOptions = os
  .route({
    method: 'GET',
    path: '/submissions/options/',
    tags: ['submissions'],
    description: 'Options required for submitting activity report forms',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
