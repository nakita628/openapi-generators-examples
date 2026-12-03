import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CategoryRuleSchema, CategorySchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategoriesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCategoriesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        colour: z
          .string()
          .meta({
            description: 'A new CSS-style hex colour for the category.',
            examples: ['#e0e7ff'],
          })
          .exactOptional(),
        is_bill: z
          .boolean()
          .meta({ description: 'Set the category as a bill category.', examples: [true] })
          .exactOptional(),
        is_transfer: z
          .boolean()
          .meta({ description: 'Set the category as a transfer category.', examples: [false] })
          .exactOptional(),
        parent_id: z
          .int()
          .meta({
            description:
              'The unique identifier of a parent category for the category, making this category a child of that category.',
            examples: [42],
          })
          .exactOptional(),
        refund_behaviour: z
          .enum(['debits_are_deductions', 'credits_are_refunds'])
          .nullable()
          .meta({
            description: 'Set the refund behaviour of the category.',
            examples: ['credits_are_refunds'],
          })
          .exactOptional(),
        roll_up: z
          .boolean()
          .meta({
            description: 'Set the category to be rolled up into its parent category.',
            examples: [false],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'A new title for the category.', examples: ['Food'] })
          .exactOptional(),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCategoriesIdCategoryRules: t.procedure
    .input(
      z
        .looseObject({
          id: z.int(),
          apply_to_all: z
            .boolean()
            .meta({
              description: 'Apply the created category rule to all transactions.',
              examples: [false],
            })
            .exactOptional(),
          apply_to_uncategorised: z
            .boolean()
            .meta({
              description: 'Apply the created category rule to all uncategorised transactions.',
              examples: [true],
            })
            .exactOptional(),
          payee_matches: z
            .string()
            .meta({
              description: 'The keyword/s to match the transaction payees.',
              examples: ['Countdown'],
            }),
        })
        .refine((val) => ['category_id'].every((key) => key in val)),
    )
    .output(CategoryRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesIdTransactions: t.procedure
    .input(
      z.object({
        id: z.string(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        updated_since: z.string().exactOptional(),
        uncategorised: z.int().exactOptional(),
        type: z.enum(['debit', 'credit']).exactOptional(),
        needs_review: z.int().exactOptional(),
        search: z.string().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
