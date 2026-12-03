import { os } from '@orpc/server'
import * as z from 'zod'

export const postRefresh = os
  .route({
    method: 'POST',
    path: '/refresh',
    tags: ['Entity'],
    description: 'Refresh the entity related to entityRef.',
    successDescription: 'Refreshed',
  })
  .input(
    z
      .strictObject({
        authorizationToken: z.string().exactOptional(),
        entityRef: z
          .string()
          .meta({ description: 'The reference to a single entity that should be refreshed' }),
      })
      .meta({ description: 'Options for requesting a refresh of entities in the catalog.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
