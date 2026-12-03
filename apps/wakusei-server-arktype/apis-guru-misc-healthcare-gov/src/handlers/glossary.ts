import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGlossaryPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/glossary/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
