import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { Pc2MigrationItemFamilySchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationItemFamiliesRouter = t.router({
  postPc2MigrationItemFamiliesPc2MigrationItemFamilyIdDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-item-family-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_deleted: Schema.Boolean.annotate({
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationItemFamiliesPc2MigrationItemFamilyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-item-family-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration_item_family: Pc2MigrationItemFamilySchema.annotate({
            description: 'Resource object representing pc2_migration_item_family',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemFamiliesPc2MigrationItemFamilyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-item-family-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration_item_family: Pc2MigrationItemFamilySchema.annotate({
            description: 'Resource object representing pc2_migration_item_family',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationItemFamilies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'The number of resources to be returned.' }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
            }),
          ),
          pc2_migration_id: Schema.Struct({
            is: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            is_not: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            starts_with: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
          }).annotate({
            description: 'pc2_migration reference key',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              pc2_migration_item_family: Pc2MigrationItemFamilySchema.annotate({
                description: 'Resource object representing pc2_migration_item_family',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemFamilies: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration_item_family: Pc2MigrationItemFamilySchema.annotate({
            description: 'Resource object representing pc2_migration_item_family',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
