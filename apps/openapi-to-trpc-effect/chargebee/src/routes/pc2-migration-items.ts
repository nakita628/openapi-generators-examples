import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { Pc2MigrationApplicableItemSchema, Pc2MigrationItemSchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationItemsRouter = t.router({
  getPc2MigrationItemsPc2MigrationItemId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-item-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration_item: Pc2MigrationItemSchema.annotate({
            description: 'Resource object representing pc2_migration_item',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemsPc2MigrationItemId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-item-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration_item: Pc2MigrationItemSchema.annotate({
            description: 'Resource object representing pc2_migration_item',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemsPc2MigrationItemIdDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-item-id': Schema.String })))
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
  getPc2MigrationItems: t.procedure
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
          pc2_migration_item_family: Schema.Struct({
            pc2_migration_id: Schema.optionalKey(
              Schema.Struct({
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
            ),
          }).annotate({
            description: 'Parameters for pc2_migration_item_family',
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
              pc2_migration_item: Pc2MigrationItemSchema.annotate({
                description: 'Resource object representing pc2_migration_item',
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
  postPc2MigrationItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration_item: Pc2MigrationItemSchema.annotate({
            description: 'Resource object representing pc2_migration_item',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationItemsApplicableItems: t.procedure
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
          is_recurring: Schema.Struct({
            is: Schema.optionalKey(
              Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
            ),
          }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              pc2_migration_applicable_item: Pc2MigrationApplicableItemSchema.annotate({
                description: 'Resource object representing pc2_migration_applicable_item',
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
})
