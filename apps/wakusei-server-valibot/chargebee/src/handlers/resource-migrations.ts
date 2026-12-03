import { os } from '@orpc/server'
import * as v from 'valibot'
import { ResourceMigrationSchema } from '../components'

export const getResourceMigrationsRetrieveLatest = os
  .route({
    method: 'GET',
    path: '/resource_migrations/retrieve_latest',
    tags: ['resource_migrations'],
    summary: 'Retrieve latest migration details',
    description: 'Gets the last migration details.\n',
  })
  .input(
    v.object({
      from_site: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(50)),
        v.metadata({ examples: [null], deprecated: false }),
      ),
      entity_type: v.pipe(
        v.literal('customer'),
        v.metadata({ examples: [null], deprecated: false }),
      ),
      entity_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.metadata({ examples: [null], deprecated: false }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        resource_migration: v.pipe(
          ResourceMigrationSchema,
          v.description('Resource object representing resource_migration\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
