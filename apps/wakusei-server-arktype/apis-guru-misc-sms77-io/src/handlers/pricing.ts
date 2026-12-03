import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPricing = os
  .route({ method: 'GET', path: '/pricing', tags: ['pricing'] })
  .input(type({ 'country?': type('string'), 'format?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
