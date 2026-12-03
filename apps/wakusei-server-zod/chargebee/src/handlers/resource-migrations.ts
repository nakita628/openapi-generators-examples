import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      from_site: z
        .string()
        .min(4)
        .max(50)
        .meta({ examples: [null], deprecated: false }),
      entity_type: z.literal('customer').meta({ examples: [null], deprecated: false }),
      entity_id: z
        .string()
        .max(100)
        .meta({ examples: [null], deprecated: false }),
    }),
  )
  .output(
    z
      .object({
        resource_migration: ResourceMigrationSchema.meta({
          description: 'Resource object representing resource_migration\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
