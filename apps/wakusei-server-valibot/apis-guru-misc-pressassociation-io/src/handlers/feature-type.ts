import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFeatureType = os
  .route({
    method: 'GET',
    path: '/feature-type',
    tags: ['Feature'],
    summary: 'Feature Type Collection',
    description: 'Return a collection of Feature Types.',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
