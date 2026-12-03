import { os } from '@orpc/server'
import { type } from 'arktype'

export const postRefresh = os
  .route({
    method: 'POST',
    path: '/refresh',
    tags: ['Entity'],
    description: 'Refresh the entity related to entityRef.',
    successDescription: 'Refreshed',
  })
  .input(
    type({
      'authorizationToken?': 'string',
      entityRef: type('string').describe(
        'The reference to a single entity that should be refreshed',
      ),
      '+': 'reject',
    }).describe('Options for requesting a refresh of entities in the catalog.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
