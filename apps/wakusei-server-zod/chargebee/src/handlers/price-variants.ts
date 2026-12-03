import { os } from '@orpc/server'
import * as z from 'zod'
import { PriceVariantSchema } from '../components'

export const postPriceVariantsPriceVariantIdDelete = os
  .route({
    method: 'POST',
    path: '/price_variants/{price-variant-id}/delete',
    tags: ['price_variants'],
    summary: 'Delete a price variant',
    description:
      'Deletes the price variant. This is not allowed if price variant is attached to any [item price](/docs/api/item_prices). Once deleted, the `id` and `name` of the price variant can be reused.\n',
  })
  .input(z.object({ 'price-variant-id': z.string() }))
  .output(
    z
      .object({
        price_variant: PriceVariantSchema.meta({
          description: 'Resource object representing price_variant\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPriceVariants = os
  .route({
    method: 'GET',
    path: '/price_variants',
    tags: ['price_variants'],
    summary: 'List price variants',
    description: 'This endpoint is used to retrieve a list of price variants.\n',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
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
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['basic'], deprecated: false }),
        )
        .exactOptional(),
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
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
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['basic'], deprecated: false }),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['active', 'archived'])
                .meta({
                  description: '* `active` - Active\n* `archived` - Archived',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['active', 'archived'])
                .meta({
                  description: '* `active` - Active\n* `archived` - Archived',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['active', 'archived'])
                .meta({
                  description: '* `active` - Active\n* `archived` - Archived',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['active', 'archived'])
                .meta({
                  description: '* `active` - Active\n* `archived` - Archived',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['active'], deprecated: false }),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              after: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              before: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[\d{10},\d{10}\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1243545465'], deprecated: false }),
        )
        .exactOptional(),
      created_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              after: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              before: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[\d{10},\d{10}\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1243545465'], deprecated: false }),
        )
        .exactOptional(),
      business_entity_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_present: z
                .enum(['true', 'false'])
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['business_entity_id'], deprecated: false }),
        )
        .exactOptional(),
      include_site_level_resources: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['true', 'false'])
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
        )
        .exactOptional(),
      sort_by: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .looseObject({
              asc: z
                .enum(['name', 'id', 'status', 'created_at', 'updated_at'])
                .meta({ examples: [null] })
                .exactOptional(),
              desc: z
                .enum(['name', 'id', 'status', 'created_at', 'updated_at'])
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null] }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                price_variant: PriceVariantSchema.meta({
                  description: 'Resource object representing price_variant',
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
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPriceVariants = os
  .route({
    method: 'POST',
    path: '/price_variants',
    tags: ['price_variants'],
    summary: 'Create a price variant',
    description:
      'This endpoint allows the creation of a new price variant that can be attached to [item prices](/docs/api/item_prices).\n',
  })
  .output(
    z
      .object({
        price_variant: PriceVariantSchema.meta({
          description: 'Resource object representing price_variant\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPriceVariantsPriceVariantId = os
  .route({
    method: 'GET',
    path: '/price_variants/{price-variant-id}',
    tags: ['price_variants'],
    summary: 'Retrieve a price variant',
    description:
      'This endpoint retrieves the details of a specific price variant using its unique identifier.\n',
  })
  .input(z.object({ 'price-variant-id': z.string() }))
  .output(
    z
      .object({
        price_variant: PriceVariantSchema.meta({
          description: 'Resource object representing price_variant\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPriceVariantsPriceVariantId = os
  .route({
    method: 'POST',
    path: '/price_variants/{price-variant-id}',
    tags: ['price_variants'],
    summary: 'Update a price variant',
    description: 'This endpoint modifies the details of an existing price variant.\n',
  })
  .input(z.object({ 'price-variant-id': z.string() }))
  .output(
    z
      .object({
        price_variant: PriceVariantSchema.meta({
          description: 'Resource object representing price_variant\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
