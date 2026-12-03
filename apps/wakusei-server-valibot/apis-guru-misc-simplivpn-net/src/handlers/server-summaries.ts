import { os } from '@orpc/server'

export const getServerSummaries = os
  .route({
    method: 'GET',
    path: '/server-summaries',
    tags: ['SimpliVPNAPI'],
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
