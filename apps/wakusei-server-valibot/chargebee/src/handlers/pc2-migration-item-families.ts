import { os } from '@orpc/server'
import * as v from 'valibot'
import { Pc2MigrationItemFamilySchema } from '../components'

export const postPc2MigrationItemFamiliesPc2MigrationItemFamilyIdDelete = os
  .route({
    method: 'POST',
    path: '/pc2_migration_item_families/{pc2-migration-item-family-id}/delete',
    tags: ['pc2_migration_item_families'],
    summary: 'Delete draft family',
  })
  .input(v.object({ 'pc2-migration-item-family-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        is_deleted: v.pipe(v.boolean(), v.metadata({ examples: [null], deprecated: false })),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPc2MigrationItemFamiliesPc2MigrationItemFamilyId = os
  .route({
    method: 'GET',
    path: '/pc2_migration_item_families/{pc2-migration-item-family-id}',
    tags: ['pc2_migration_item_families'],
    summary: 'Retrieve a pc2 migration item family',
  })
  .input(v.object({ 'pc2-migration-item-family-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        pc2_migration_item_family: v.pipe(
          Pc2MigrationItemFamilySchema,
          v.description('Resource object representing pc2_migration_item_family'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPc2MigrationItemFamiliesPc2MigrationItemFamilyId = os
  .route({
    method: 'POST',
    path: '/pc2_migration_item_families/{pc2-migration-item-family-id}',
    tags: ['pc2_migration_item_families'],
    summary: 'Update a pc2_migration_item_family',
  })
  .input(v.object({ 'pc2-migration-item-family-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        pc2_migration_item_family: v.pipe(
          Pc2MigrationItemFamilySchema,
          v.description('Resource object representing pc2_migration_item_family'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description('The number of resources to be returned.'),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description(
            "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
          ),
        ),
      ),
      pc2_migration_id: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
          const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
            (acc, [key, value]) => {
              const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
              return name === undefined ? acc : { ...acc, [name]: value }
            },
            {},
          )
          return Object.keys(out).length > 0 ? out : input
        }),
        v.partial(
          v.object({
            is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
            is_not: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.metadata({ examples: [null] }),
            ),
            starts_with: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.metadata({ examples: [null] }),
            ),
          }),
        ),
        v.description('pc2_migration reference key'),
        v.metadata({ examples: [null], deprecated: false }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                pc2_migration_item_family: v.pipe(
                  Pc2MigrationItemFamilySchema,
                  v.description('Resource object representing pc2_migration_item_family'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.pipe(
      v.object({
        pc2_migration_item_family: v.pipe(
          Pc2MigrationItemFamilySchema,
          v.description('Resource object representing pc2_migration_item_family'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
