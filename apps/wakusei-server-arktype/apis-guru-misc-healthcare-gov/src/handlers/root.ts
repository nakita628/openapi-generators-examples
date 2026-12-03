import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStateNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/{stateName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(type({ mediaTypeExtension: type("'.json'"), stateName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
