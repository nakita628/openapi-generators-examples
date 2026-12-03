import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFeatureType = os
  .route({
    method: 'GET',
    path: '/feature-type',
    tags: ['Feature'],
    summary: 'Feature Type Collection',
    description: 'Return a collection of Feature Types.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
