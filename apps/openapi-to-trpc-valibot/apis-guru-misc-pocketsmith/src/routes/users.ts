import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        always_show_base_currency: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user wishes to have all monetary values converted to their base currency.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        base_currency_code: v.optional(
          v.pipe(
            v.string(),
            v.description('A new base currency code for the user.'),
            v.metadata({ examples: ['nzd'] }),
          ),
        ),
        beta_user: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user is a beta user, and wishes to try out new features.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('A new email address for the user.'),
            v.metadata({ examples: ['foo@bar.com'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A new name for the user.'),
            v.metadata({ examples: ['John Appleseed'] }),
          ),
        ),
        time_zone: v.optional(
          v.pipe(
            v.string(),
            v.description('A new time zone for the user.'),
            v.metadata({ examples: ['Auckland'] }),
          ),
        ),
        week_start_day: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdAccounts: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdAccounts: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        accounts: v.pipe(
          v.array(AccountSchema),
          v.description('List the account objects in their new display order.'),
        ),
      }),
    )
    .output(v.array(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdAccounts: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        currency_code: v.pipe(
          v.string(),
          v.description('A currency code for the account.'),
          v.metadata({ examples: ['NZD'] }),
        ),
        institution_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the institution to create this account in.'),
          v.metadata({ examples: [42] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('A title for the account.'),
          v.metadata({ examples: ['Foo'] }),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of the account.'),
          v.metadata({ examples: ['bank'] }),
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdAttachments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        unassigned: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdAttachments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        file_data: v.optional(
          v.pipe(
            v.pipe(v.string(), v.base64()),
            v.description(
              'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
            ),
          ),
        ),
        file_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The file name of the attachment.'),
            v.metadata({ examples: ['taxi.png'] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
            ),
            v.metadata({ examples: ['Invoice for taxi'] }),
          ),
        ),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdBudget: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), roll_up: v.optional(v.boolean()) }))
    .output(v.array(BudgetAnalysisPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdBudgetSummary: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        period: v.picklist(['weeks', 'months', 'years', 'event']),
        interval: v.pipe(v.number(), v.integer()),
        start_date: v.string(),
        end_date: v.string(),
      }),
    )
    .output(v.array(BudgetAnalysisPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCategories: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdCategories: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        colour: v.optional(
          v.pipe(
            v.string(),
            v.description('A CSS-style hex colour for the category.'),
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
            v.description('The unique identifier of a category to be the parent of this category.'),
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
        title: v.pipe(
          v.string(),
          v.description('A title for the category.'),
          v.metadata({ examples: ['Food'] }),
        ),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCategoryRules: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CategoryRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdEvents: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        start_date: v.string(),
        end_date: v.string(),
      }),
    )
    .output(v.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdForecastCache: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdInstitutions: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(InstitutionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdInstitutions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        currency_code: v.pipe(
          v.string(),
          v.description('A currency code for the institution.'),
          v.metadata({ examples: ['NZD'] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('A title for the institution.'),
          v.metadata({ examples: ['Bank of Foo'] }),
        ),
      }),
    )
    .output(InstitutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLabels: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdSavedSearches: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(SavedSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTransactionAccounts: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(TransactionAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTransactions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
  getUsersIdTrendAnalysis: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        period: v.picklist(['weeks', 'months', 'years', 'event']),
        interval: v.pipe(v.number(), v.integer()),
        start_date: v.string(),
        end_date: v.string(),
        categories: v.string(),
        scenarios: v.string(),
      }),
    )
    .output(v.array(BudgetAnalysisPackageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
