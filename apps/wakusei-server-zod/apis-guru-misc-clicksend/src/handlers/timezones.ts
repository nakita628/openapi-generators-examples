import { os } from '@orpc/server'

export const getTimezones = os
  .route({
    method: 'GET',
    path: '/timezones',
    tags: ['Timezones'],
    summary: 'Get Timezones',
    description: 'Get supported list of timezones.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
