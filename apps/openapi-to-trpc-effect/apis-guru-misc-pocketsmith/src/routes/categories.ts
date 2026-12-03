import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CategoryRuleSchema, CategorySchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategoriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          colour: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new CSS-style hex colour for the category.',
              jsonSchemaExamples: ['#e0e7ff'],
            }),
          ),
          is_bill: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set the category as a bill category.',
              jsonSchemaExamples: [true],
            }),
          ),
          is_transfer: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set the category as a transfer category.',
              jsonSchemaExamples: [false],
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The unique identifier of a parent category for the category, making this category a child of that category.',
              jsonSchemaExamples: [42],
            }),
          ),
          refund_behaviour: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['debits_are_deductions', 'credits_are_refunds']),
            ).annotate({
              description: 'Set the refund behaviour of the category.',
              jsonSchemaExamples: ['credits_are_refunds'],
            }),
          ),
          roll_up: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set the category to be rolled up into its parent category.',
              jsonSchemaExamples: [false],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new title for the category.',
              jsonSchemaExamples: ['Food'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesIdCategoryRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            apply_to_all: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Apply the created category rule to all transactions.',
                jsonSchemaExamples: [false],
              }),
            ),
            apply_to_uncategorised: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Apply the created category rule to all uncategorised transactions.',
                jsonSchemaExamples: [true],
              }),
            ),
            payee_matches: Schema.String.annotate({
              description: 'The keyword/s to match the transaction payees.',
              jsonSchemaExamples: ['Countdown'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['category_id'].every((key) => key in input))),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategoryRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          updated_since: Schema.optionalKey(Schema.String),
          uncategorised: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(Schema.Literals(['debit', 'credit'])),
          needs_review: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransactionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
