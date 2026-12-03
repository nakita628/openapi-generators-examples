import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z
          .int()
          .min(1)
          .max(500)
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        page_token: PageTokenSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_page_token: PageTokenSchema.exactOptional(),
        accounting_categories: z
          .array(AccountingCategoryResponseSchema)
          .meta({ description: 'The list of accounting categories.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingCategories: t.procedure
    .input(CreateAccountingCategoryRequestSchema)
    .output(ResourceCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCategoriesAccountingCategoryId: t.procedure
    .input(
      z.object({
        accounting_category_id: z
          .uuid()
          .meta({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
      }),
    )
    .output(AccountingCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingCategoriesAccountingCategoryId: t.procedure
    .input(
      z.object({
        accounting_category_id: z
          .uuid()
          .meta({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingCategoriesAccountingCategoryId: t.procedure
    .input(
      z.object({
        accounting_category_id: z
          .uuid()
          .meta({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
        name: z
          .string()
          .min(1)
          .max(60)
          .meta({
            description: 'The new full name for the accounting category.',
            examples: ['Work From Home equipment'],
          })
          .exactOptional(),
        code: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description: 'The new code name for the accounting category.',
            examples: ['WFH'],
          })
          .exactOptional(),
        default_tax_rate_id: z
          .uuid()
          .meta({
            description:
              'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
            examples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
