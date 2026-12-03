import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRegions = os
  .route({ method: 'GET', path: '/regions', tags: ['Regions'] })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
