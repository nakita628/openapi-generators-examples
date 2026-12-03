import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AccountingCategoryResponseSchema,
  CreateAccountingCategoryRequestSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountingCategoriesRouter = t.router({
  getAccountingCategories: t.procedure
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
          accounting_categories: Schema.Array(AccountingCategoryResponseSchema).annotate({
            description: 'The list of accounting categories.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingCategories: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccountingCategoryRequestSchema))
    .output(Schema.toStandardSchemaV1(ResourceCreatedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCategoriesAccountingCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accounting_category_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['64a2d310-e2a0-43c2-872f-969098141ebb'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountingCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingCategoriesAccountingCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accounting_category_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['64a2d310-e2a0-43c2-872f-969098141ebb'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingCategoriesAccountingCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accounting_category_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['64a2d310-e2a0-43c2-872f-969098141ebb'],
          }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({
              description: 'The new full name for the accounting category.',
              jsonSchemaExamples: ['Work From Home equipment'],
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The new code name for the accounting category.',
              jsonSchemaExamples: ['WFH'],
            }),
          ),
          default_tax_rate_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
              jsonSchemaExamples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
