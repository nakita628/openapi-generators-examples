import { os } from '@orpc/server'
import * as v from 'valibot'
import { Pc2MigrationApplicableItemSchema, Pc2MigrationItemSchema } from '../components'

export const getPc2MigrationItemsPc2MigrationItemId = os
  .route({
    method: 'GET',
    path: '/pc2_migration_items/{pc2-migration-item-id}',
    tags: ['pc2_migration_items'],
    summary: 'Retrieve a pc2 migration item',
  })
  .input(v.object({ 'pc2-migration-item-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        pc2_migration_item: v.pipe(
          Pc2MigrationItemSchema,
          v.description('Resource object representing pc2_migration_item'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPc2MigrationItemsPc2MigrationItemId = os
  .route({
    method: 'POST',
    path: '/pc2_migration_items/{pc2-migration-item-id}',
    tags: ['pc2_migration_items'],
    summary: 'Update a pc2_migration_item',
  })
  .input(v.object({ 'pc2-migration-item-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        pc2_migration_item: v.pipe(
          Pc2MigrationItemSchema,
          v.description('Resource object representing pc2_migration_item'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPc2MigrationItemsPc2MigrationItemIdDelete = os
  .route({
    method: 'POST',
    path: '/pc2_migration_items/{pc2-migration-item-id}/delete',
    tags: ['pc2_migration_items'],
    summary: 'Delete draft item',
  })
  .input(v.object({ 'pc2-migration-item-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        is_deleted: v.pipe(v.boolean(), v.metadata({ examples: [null], deprecated: false })),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPc2MigrationItems = os
  .route({
    method: 'GET',
    path: '/pc2_migration_items',
    tags: ['pc2_migration_items'],
    summary: 'List pc2 migration items',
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
      pc2_migration_item_family: v.pipe(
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
            pc2_migration_id: v.pipe(
              v.partial(
                v.object({
                  is: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.metadata({ examples: [null] }),
                  ),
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
        ),
        v.description('Parameters for pc2_migration_item_family'),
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
                pc2_migration_item: v.pipe(
                  Pc2MigrationItemSchema,
                  v.description('Resource object representing pc2_migration_item'),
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

export const postPc2MigrationItems = os
  .route({
    method: 'POST',
    path: '/pc2_migration_items',
    tags: ['pc2_migration_items'],
    summary: 'Create a pc2_migration_item',
  })
  .output(
    v.pipe(
      v.object({
        pc2_migration_item: v.pipe(
          Pc2MigrationItemSchema,
          v.description('Resource object representing pc2_migration_item'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPc2MigrationItemsApplicableItems = os
  .route({
    method: 'GET',
    path: '/pc2_migration_items/applicable_items',
    tags: ['pc2_migration_items'],
    summary: 'Applicable_items a pc2_migration_item',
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
      is_recurring: v.pipe(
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
          v.object({ is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })) }),
        ),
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
                pc2_migration_applicable_item: v.pipe(
                  Pc2MigrationApplicableItemSchema,
                  v.description('Resource object representing pc2_migration_applicable_item'),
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
