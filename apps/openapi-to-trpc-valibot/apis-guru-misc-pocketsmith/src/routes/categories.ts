import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CategoryRuleSchema, CategorySchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategoriesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCategoriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        colour: v.optional(
          v.pipe(
            v.string(),
            v.description('A new CSS-style hex colour for the category.'),
            v.metadata({ examples: ['#e0e7ff'] }),
          ),
        ),
        is_bill: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set the category as a bill category.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_transfer: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set the category as a transfer category.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The unique identifier of a parent category for the category, making this category a child of that category.',
            ),
            v.metadata({ examples: [42] }),
          ),
        ),
        refund_behaviour: v.optional(
          v.pipe(
            v.nullable(v.picklist(['debits_are_deductions', 'credits_are_refunds'])),
            v.description('Set the refund behaviour of the category.'),
            v.metadata({ examples: ['credits_are_refunds'] }),
          ),
        ),
        roll_up: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set the category to be rolled up into its parent category.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('A new title for the category.'),
            v.metadata({ examples: ['Food'] }),
          ),
        ),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesIdCategoryRules: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          id: v.pipe(v.number(), v.integer()),
          apply_to_all: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Apply the created category rule to all transactions.'),
              v.metadata({ examples: [false] }),
            ),
          ),
          apply_to_uncategorised: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Apply the created category rule to all uncategorised transactions.'),
              v.metadata({ examples: [true] }),
            ),
          ),
          payee_matches: v.pipe(
            v.string(),
            v.description('The keyword/s to match the transaction payees.'),
            v.metadata({ examples: ['Countdown'] }),
          ),
        }),
        v.check((input) => ['category_id'].every((key) => key in input)),
      ),
    )
    .output(CategoryRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesIdTransactions: t.procedure
    .input(
      v.object({
        id: v.string(),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        updated_since: v.optional(v.string()),
        uncategorised: v.optional(v.pipe(v.number(), v.integer())),
        type: v.optional(v.picklist(['debit', 'credit'])),
        needs_review: v.optional(v.pipe(v.number(), v.integer())),
        search: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
