import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Pc2MigrationItemFamilySchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationItemFamiliesRouter = t.router({
  postPc2MigrationItemFamiliesPc2MigrationItemFamilyIdDelete: t.procedure
    .input(z.object({ 'pc2-migration-item-family-id': z.string() }))
    .output(
      z
        .object({ is_deleted: z.boolean().meta({ examples: [null], deprecated: false }) })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationItemFamiliesPc2MigrationItemFamilyId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemFamiliesPc2MigrationItemFamilyId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationItemFamilies: t.procedure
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
          .meta({
            description: 'pc2_migration reference key',
            examples: [null],
            deprecated: false,
          }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemFamilies: t.procedure
    .output(
      z
        .object({
          pc2_migration_item_family: Pc2MigrationItemFamilySchema.meta({
            description: 'Resource object representing pc2_migration_item_family',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
