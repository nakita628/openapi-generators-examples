import { os } from '@orpc/server'
import * as v from 'valibot'

export const postRefresh = os
  .route({
    method: 'POST',
    path: '/refresh',
    tags: ['Entity'],
    description: 'Refresh the entity related to entityRef.',
    successDescription: 'Refreshed',
  })
  .input(
    v.pipe(
      v.strictObject({
        authorizationToken: v.optional(v.string()),
        entityRef: v.pipe(
          v.string(),
          v.description('The reference to a single entity that should be refreshed'),
        ),
      }),
      v.description('Options for requesting a refresh of entities in the catalog.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
