import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      from_site: type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      entity_type: type("'customer'"),
      entity_id: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    }),
  )
  .output(
    type({
      resource_migration: ResourceMigrationSchema.describe(
        'Resource object representing resource_migration\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
