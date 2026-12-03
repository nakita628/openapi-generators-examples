import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateTaxRateRequestSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
  TaxRateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const taxRatesRouter = t.router({
  getTaxRates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          page_token: Schema.optionalKey(PageTokenSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_page_token: Schema.optionalKey(PageTokenSchema),
          tax_rates: Schema.Array(TaxRateResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxRates: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTaxRateRequestSchema))
    .output(Schema.toStandardSchemaV1(ResourceCreatedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxRatesTaxRateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tax_rate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxRateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaxRatesTaxRateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tax_rate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTaxRatesTaxRateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tax_rate_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'],
          }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ).annotate({ description: 'The new name for the tax rate.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
