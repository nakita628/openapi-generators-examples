import { os } from '@orpc/server'

export const getHealth = os
  .route({ method: 'GET', path: '/health', tags: ['Health'], summary: 'Check-Health' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
