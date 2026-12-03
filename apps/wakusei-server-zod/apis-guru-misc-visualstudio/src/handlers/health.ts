import { os } from '@orpc/server'

export const getHealth = os
  .route({ method: 'GET', path: '/health', tags: ['Health'], successDescription: 'Success' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
