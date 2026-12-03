import { os } from '@orpc/server'
import * as z from 'zod'
import { Pc2MigrationItemFamilySchema } from '../components'

export const postPc2MigrationItemFamiliesPc2MigrationItemFamilyIdDelete = os
  .route({
    method: 'POST',
    path: '/pc2_migration_item_families/{pc2-migration-item-family-id}/delete',
    tags: ['pc2_migration_item_families'],
    summary: 'Delete draft family',
  })
  .input(z.object({ 'pc2-migration-item-family-id': z.string() }))
  .output(
    z
      .object({ is_deleted: z.boolean().meta({ examples: [null], deprecated: false }) })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPc2MigrationItemFamiliesPc2MigrationItemFamilyId = os
  .route({
    method: 'GET',
    path: '/pc2_migration_item_families/{pc2-migration-item-family-id}',
    tags: ['pc2_migration_item_families'],
    summary: 'Retrieve a pc2 migration item family',
  })
  .input(z.object({ 'pc2-migration-item-family-id': z.string() }))
  .output(
    z
      .object({
        pc2_migration_item_family: Pc2MigrationItemFamilySchema.meta({
          description: 'Resource object representing pc2_migration_item_family',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPc2MigrationItemFamiliesPc2MigrationItemFamilyId = os
  .route({
    method: 'POST',
    path: '/pc2_migration_item_families/{pc2-migration-item-family-id}',
    tags: ['pc2_migration_item_families'],
    summary: 'Update a pc2_migration_item_family',
  })
  .input(z.object({ 'pc2-migration-item-family-id': z.string() }))
  .output(
    z
      .object({
        pc2_migration_item_family: Pc2MigrationItemFamilySchema.meta({
          description: 'Resource object representing pc2_migration_item_family',
        }),
      })
      .meta({ examples: [null] }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ description: 'The number of resources to be returned.' })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({
          description:
            "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
        })
        .exactOptional(),
      pc2_migration_id: z.preprocess(
        (val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        },
        z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'pc2_migration reference key',
            examples: [null],
            deprecated: false,
          }),
      ),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                pc2_migration_item_family: Pc2MigrationItemFamilySchema.meta({
                  description: 'Resource object representing pc2_migration_item_family',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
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
    z
      .object({
        pc2_migration_item_family: Pc2MigrationItemFamilySchema.meta({
          description: 'Resource object representing pc2_migration_item_family',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
