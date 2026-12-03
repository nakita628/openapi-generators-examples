import { os } from '@orpc/server'

export const getGetChannels = os
  .route({
    method: 'GET',
    path: '/get_channels',
    summary: 'get all channels',
    successDescription: 'list of channels',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
