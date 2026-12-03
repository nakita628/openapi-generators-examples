import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStateNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/{stateName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(v.object({ mediaTypeExtension: v.literal('.json'), stateName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
