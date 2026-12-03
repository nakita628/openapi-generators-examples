import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountSchema,
  AttachmentSchema,
  BudgetAnalysisPackageSchema,
  CategoryRuleSchema,
  CategorySchema,
  EventSchema,
  InstitutionSchema,
  SavedSearchSchema,
  TransactionAccountSchema,
  TransactionSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        always_show_base_currency: z
          .boolean()
          .meta({
            description:
              'Whether the user wishes to have all monetary values converted to their base currency.',
            examples: [true],
          })
          .exactOptional(),
        base_currency_code: z
          .string()
          .meta({ description: 'A new base currency code for the user.', examples: ['nzd'] })
          .exactOptional(),
        beta_user: z
          .boolean()
          .meta({
            description: 'Whether the user is a beta user, and wishes to try out new features.',
            examples: [true],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'A new email address for the user.', examples: ['foo@bar.com'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A new name for the user.', examples: ['John Appleseed'] })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'A new time zone for the user.', examples: ['Auckland'] })
          .exactOptional(),
        week_start_day: z
          .int()
          .meta({
            description:
              'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
            examples: [1],
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdAccounts: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdAccounts: t.procedure
    .input(
      z.object({
        id: z.int(),
        accounts: z
          .array(AccountSchema)
          .meta({ description: 'List the account objects in their new display order.' }),
      }),
    )
    .output(z.array(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdAccounts: t.procedure
    .input(
      z.object({
        id: z.int(),
        currency_code: z
          .string()
          .meta({ description: 'A currency code for the account.', examples: ['NZD'] }),
        institution_id: z
          .int()
          .meta({
            description: 'The ID of the institution to create this account in.',
            examples: [42],
          }),
        title: z.string().meta({ description: 'A title for the account.', examples: ['Foo'] }),
        type: z
          .enum([
            'bank',
            'credits',
            'cash',
            'loans',
            'mortgage',
            'stocks',
            'vehicle',
            'property',
            'insurance',
            'other_asset',
            'other_liability',
          ])
          .meta({ description: 'The type of the account.', examples: ['bank'] }),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdAttachments: t.procedure
    .input(z.object({ id: z.int(), unassigned: z.int().exactOptional() }))
    .output(z.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdAttachments: t.procedure
    .input(
      z.object({
        id: z.int(),
        file_data: z
          .base64()
          .meta({
            description:
              'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
          })
          .exactOptional(),
        file_name: z
          .string()
          .meta({ description: 'The file name of the attachment.', examples: ['taxi.png'] })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
            examples: ['Invoice for taxi'],
          })
          .exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdBudget: t.procedure
    .input(z.object({ id: z.int(), roll_up: z.boolean().exactOptional() }))
    .output(z.array(BudgetAnalysisPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdBudgetSummary: t.procedure
    .input(
      z.object({
        id: z.int(),
        period: z.enum(['weeks', 'months', 'years', 'event']),
        interval: z.int(),
        start_date: z.string(),
        end_date: z.string(),
      }),
    )
    .output(z.array(BudgetAnalysisPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCategories: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdCategories: t.procedure
    .input(
      z.object({
        id: z.int(),
        colour: z
          .string()
          .meta({ description: 'A CSS-style hex colour for the category.', examples: ['#e0e7ff'] })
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
            description: 'The unique identifier of a category to be the parent of this category.',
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
        title: z.string().meta({ description: 'A title for the category.', examples: ['Food'] }),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCategoryRules: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(CategoryRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdEvents: t.procedure
    .input(z.object({ id: z.int(), start_date: z.string(), end_date: z.string() }))
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdForecastCache: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdInstitutions: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(InstitutionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdInstitutions: t.procedure
    .input(
      z.object({
        id: z.int(),
        currency_code: z
          .string()
          .meta({ description: 'A currency code for the institution.', examples: ['NZD'] }),
        title: z
          .string()
          .meta({ description: 'A title for the institution.', examples: ['Bank of Foo'] }),
      }),
    )
    .output(InstitutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLabels: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdSavedSearches: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(SavedSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTransactionAccounts: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(TransactionAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTransactions: t.procedure
    .input(
      z.object({
        id: z.int(),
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
  getUsersIdTrendAnalysis: t.procedure
    .input(
      z.object({
        id: z.int(),
        period: z.enum(['weeks', 'months', 'years', 'event']),
        interval: z.int(),
        start_date: z.string(),
        end_date: z.string(),
        categories: z.string(),
        scenarios: z.string(),
      }),
    )
    .output(z.array(BudgetAnalysisPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
