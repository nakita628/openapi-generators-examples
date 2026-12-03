import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PriceRampSchema } from '../components'

const t = initTRPC.create()

export const priceRampsRouter = t.router({
  getPriceRamps: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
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
          .meta({ examples: ['basic'], deprecated: false })
          .exactOptional(),
        item_price_id: z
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
          .meta({ examples: ['basic'], deprecated: false })
          .exactOptional(),
        status: z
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
          .meta({ examples: ['active'], deprecated: false })
          .exactOptional(),
        updated_at: z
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
          .meta({ examples: ['1243545465'], deprecated: false })
          .exactOptional(),
        business_entity_id: z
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
          .meta({ examples: ['business_entity_id'], deprecated: false })
          .exactOptional(),
        include_site_level_resources: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .enum(['id', 'status', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .enum(['id', 'status', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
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
                  price_ramp: PriceRampSchema.meta({
                    description: 'Resource object representing price_ramp',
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPriceRamps: t.procedure
    .output(
      z
        .object({ price_ramp: PriceRampSchema.meta({ description: '' }) })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPriceRampsPriceRampIdDelete: t.procedure
    .input(z.object({ 'price-ramp-id': z.string() }))
    .output(
      z
        .object({ price_ramp: PriceRampSchema.meta({ description: '' }) })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPriceRampsPriceRampId: t.procedure
    .input(z.object({ 'price-ramp-id': z.string() }))
    .output(
      z
        .object({ price_ramp: PriceRampSchema.meta({ description: '' }) })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPriceRampsPriceRampId: t.procedure
    .input(z.object({ 'price-ramp-id': z.string() }))
    .output(
      z
        .object({ price_ramp: PriceRampSchema.meta({ description: '' }) })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
