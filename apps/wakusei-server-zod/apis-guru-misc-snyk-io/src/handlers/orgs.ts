import { os } from '@orpc/server'

export const getOrgs = os
  .route({
    method: 'GET',
    path: '/orgs',
    tags: ['Organizations'],
    summary: 'List all the organizations a user belongs to',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
