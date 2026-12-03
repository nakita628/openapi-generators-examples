import { os } from '@orpc/server'
import { type } from 'arktype'
import { Pc2MigrationItemFamilySchema } from '../components'

export const postPc2MigrationItemFamiliesPc2MigrationItemFamilyIdDelete = os
  .route({
    method: 'POST',
    path: '/pc2_migration_item_families/{pc2-migration-item-family-id}/delete',
    tags: ['pc2_migration_item_families'],
    summary: 'Delete draft family',
  })
  .input(type({ 'pc2-migration-item-family-id': type('string') }))
  .output(type({ is_deleted: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPc2MigrationItemFamiliesPc2MigrationItemFamilyId = os
  .route({
    method: 'GET',
    path: '/pc2_migration_item_families/{pc2-migration-item-family-id}',
    tags: ['pc2_migration_item_families'],
    summary: 'Retrieve a pc2 migration item family',
  })
  .input(type({ 'pc2-migration-item-family-id': type('string') }))
  .output(
    type({
      pc2_migration_item_family: Pc2MigrationItemFamilySchema.describe(
        'Resource object representing pc2_migration_item_family',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPc2MigrationItemFamiliesPc2MigrationItemFamilyId = os
  .route({
    method: 'POST',
    path: '/pc2_migration_item_families/{pc2-migration-item-family-id}',
    tags: ['pc2_migration_item_families'],
    summary: 'Update a pc2_migration_item_family',
  })
  .input(type({ 'pc2-migration-item-family-id': type('string') }))
  .output(
    type({
      pc2_migration_item_family: Pc2MigrationItemFamilySchema.describe(
        'Resource object representing pc2_migration_item_family',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPc2MigrationItemFamilies = os
  .route({
    method: 'GET',
    path: '/pc2_migration_item_families',
    tags: ['pc2_migration_item_families'],
    summary: 'List pc2 migration item families',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        )
        .describe('The number of resources to be returned.'),
      'offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
        ),
      pc2_migration_id: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }).describe('pc2_migration reference key'),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          pc2_migration_item_family: Pc2MigrationItemFamilySchema.describe(
            'Resource object representing pc2_migration_item_family',
          ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPc2MigrationItemFamilies = os
  .route({
    method: 'POST',
    path: '/pc2_migration_item_families',
    tags: ['pc2_migration_item_families'],
    summary: 'Create a pc2_migration_item_family',
  })
  .output(
    type({
      pc2_migration_item_family: Pc2MigrationItemFamilySchema.describe(
        'Resource object representing pc2_migration_item_family',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
