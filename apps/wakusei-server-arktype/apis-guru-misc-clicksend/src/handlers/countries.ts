import { os } from '@orpc/server'

export const getCountries = os
  .route({ method: 'GET', path: '/countries', tags: ['Countries'], summary: 'Get all Countries' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
