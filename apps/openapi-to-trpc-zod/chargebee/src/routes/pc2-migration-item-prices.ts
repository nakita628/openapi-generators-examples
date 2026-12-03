import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Pc2MigrationItemPriceSchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationItemPricesRouter = t.router({
  getPc2MigrationItemPrices: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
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
        pc2_migration_id: z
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
          .meta({ description: 'pc2_migration reference key', examples: [null], deprecated: false })
          .exactOptional(),
        pc2_migration_item_id: z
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
          .meta({ description: 'item reference key', examples: [null], deprecated: false })
          .exactOptional(),
        is_invalid_pc1_id: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'check if pc1 autocorrection required',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        pc1_item_type: z
          .object({
            is: z
              .enum(['plan', 'addon'])
              .meta({ description: '* `plan` - PLAN\n* `addon` - ADDON', examples: [null] })
              .exactOptional(),
            is_not: z
              .enum(['plan', 'addon'])
              .meta({ description: '* `plan` - PLAN\n* `addon` - ADDON', examples: [null] })
              .exactOptional(),
            in: z
              .enum(['plan', 'addon'])
              .meta({ description: '* `plan` - PLAN\n* `addon` - ADDON', examples: [null] })
              .exactOptional(),
            not_in: z
              .enum(['plan', 'addon'])
              .meta({ description: '* `plan` - PLAN\n* `addon` - ADDON', examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        is_recurring: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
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
                  pc2_migration_item_price: Pc2MigrationItemPriceSchema.meta({
                    description: 'Resource object representing pc2_migration_item_price',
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemPricesPc2MigrationItemPriceIdDelete: t.procedure
    .input(z.object({ 'pc2-migration-item-price-id': z.string() }))
    .output(
      z
        .object({ is_deleted: z.boolean().meta({ examples: [null], deprecated: false }) })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationItemPricesPc2MigrationItemPriceId: t.procedure
    .input(z.object({ 'pc2-migration-item-price-id': z.string() }))
    .output(
      z
        .object({
          pc2_migration_item_price: Pc2MigrationItemPriceSchema.meta({
            description: 'Resource object representing pc2_migration_item_price',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemPricesPc2MigrationItemPriceId: t.procedure
    .input(z.object({ 'pc2-migration-item-price-id': z.string() }))
    .output(
      z
        .object({
          pc2_migration_item_price: Pc2MigrationItemPriceSchema.meta({
            description: 'Resource object representing pc2_migration_item_price',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
