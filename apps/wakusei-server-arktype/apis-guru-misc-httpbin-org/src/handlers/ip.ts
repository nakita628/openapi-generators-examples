import { os } from '@orpc/server'

export const getIp = os
  .route({
    method: 'GET',
    path: '/ip',
    tags: ['Request inspection'],
    summary: "Returns the requester's IP Address.",
    successDescription: "The Requester's IP Address.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
