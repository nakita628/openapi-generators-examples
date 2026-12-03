import { os } from '@orpc/server'

export const getGetSettings = os
  .route({
    method: 'GET',
    path: '/get_settings',
    summary: 'get notification settings',
    successDescription: 'notification settings',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
