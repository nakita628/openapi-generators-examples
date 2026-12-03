import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { Pc2MigrationItemPriceSchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationItemPricesRouter = t.router({
  getPc2MigrationItemPrices: t.procedure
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
          pc2_migration_item_id: Schema.optionalKey(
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
              description: 'item reference key',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          is_invalid_pc1_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({
              description: 'check if pc1 autocorrection required',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          pc1_item_type: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['plan', 'addon']).annotate({
                  description: '* `plan` - PLAN\n* `addon` - ADDON',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals(['plan', 'addon']).annotate({
                  description: '* `plan` - PLAN\n* `addon` - ADDON',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['plan', 'addon']).annotate({
                  description: '* `plan` - PLAN\n* `addon` - ADDON',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals(['plan', 'addon']).annotate({
                  description: '* `plan` - PLAN\n* `addon` - ADDON',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          is_recurring: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              pc2_migration_item_price: Pc2MigrationItemPriceSchema.annotate({
                description: 'Resource object representing pc2_migration_item_price',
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
  postPc2MigrationItemPricesPc2MigrationItemPriceIdDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-item-price-id': Schema.String })),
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
  getPc2MigrationItemPricesPc2MigrationItemPriceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-item-price-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration_item_price: Pc2MigrationItemPriceSchema.annotate({
            description: 'Resource object representing pc2_migration_item_price',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemPricesPc2MigrationItemPriceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-item-price-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration_item_price: Pc2MigrationItemPriceSchema.annotate({
            description: 'Resource object representing pc2_migration_item_price',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
