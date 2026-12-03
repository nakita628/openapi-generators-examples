import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CreditUnitSchema } from '../components'

const t = initTRPC.create()

export const creditUnitsRouter = t.router({
  getCreditUnits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['active', 'archived']).annotate({
                  description:
                    '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['active', 'archived']).annotate({
                  description:
                    '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['active'], jsonSchemaDeprecated: false }),
          ),
          id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['ai-tokens'], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              credit_unit: CreditUnitSchema.annotate({
                description: 'Resource object representing credit_unit',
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
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnits: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_unit: CreditUnitSchema.annotate({
            description: 'Resource object representing credit unit\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitIdArchiveCommand: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'credit-unit-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_unit: CreditUnitSchema.annotate({
            description: 'Resource object representing credit unit\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'credit-unit-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_unit: CreditUnitSchema.annotate({
            description: 'Resource object representing credit unit\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitIdReactivateCommand: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'credit-unit-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_unit: CreditUnitSchema.annotate({
            description: 'Resource object representing credit unit\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
