import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          always_show_base_currency: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the user wishes to have all monetary values converted to their base currency.',
              jsonSchemaExamples: [true],
            }),
          ),
          base_currency_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new base currency code for the user.',
              jsonSchemaExamples: ['nzd'],
            }),
          ),
          beta_user: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user is a beta user, and wishes to try out new features.',
              jsonSchemaExamples: [true],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new email address for the user.',
              jsonSchemaExamples: ['foo@bar.com'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new name for the user.',
              jsonSchemaExamples: ['John Appleseed'],
            }),
          ),
          time_zone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new time zone for the user.',
              jsonSchemaExamples: ['Auckland'],
            }),
          ),
          week_start_day: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          accounts: Schema.Array(AccountSchema).annotate({
            description: 'List the account objects in their new display order.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          currency_code: Schema.String.annotate({
            description: 'A currency code for the account.',
            jsonSchemaExamples: ['NZD'],
          }),
          institution_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the institution to create this account in.',
            jsonSchemaExamples: [42],
          }),
          title: Schema.String.annotate({
            description: 'A title for the account.',
            jsonSchemaExamples: ['Foo'],
          }),
          type: Schema.Literals([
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
          ]).annotate({ description: 'The type of the account.', jsonSchemaExamples: ['bank'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          unassigned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          file_data: Schema.optionalKey(
            Schema.String.check(Schema.isBase64()).annotate({
              description:
                'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
            }),
          ),
          file_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The file name of the attachment.',
              jsonSchemaExamples: ['taxi.png'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
              jsonSchemaExamples: ['Invoice for taxi'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdBudget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          roll_up: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BudgetAnalysisPackageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdBudgetSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          period: Schema.Literals(['weeks', 'months', 'years', 'event']),
          interval: Schema.Number.check(Schema.isInt()),
          start_date: Schema.String,
          end_date: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BudgetAnalysisPackageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCategories: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          colour: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A CSS-style hex colour for the category.',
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
              description: 'The unique identifier of a category to be the parent of this category.',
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
          title: Schema.String.annotate({
            description: 'A title for the category.',
            jsonSchemaExamples: ['Food'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCategoryRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CategoryRuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          start_date: Schema.String,
          end_date: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdForecastCache: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdInstitutions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(InstitutionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdInstitutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          currency_code: Schema.String.annotate({
            description: 'A currency code for the institution.',
            jsonSchemaExamples: ['NZD'],
          }),
          title: Schema.String.annotate({
            description: 'A title for the institution.',
            jsonSchemaExamples: ['Bank of Foo'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstitutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdSavedSearches: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SavedSearchSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTransactionAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TransactionAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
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
  getUsersIdTrendAnalysis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          period: Schema.Literals(['weeks', 'months', 'years', 'event']),
          interval: Schema.Number.check(Schema.isInt()),
          start_date: Schema.String,
          end_date: Schema.String,
          categories: Schema.String,
          scenarios: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BudgetAnalysisPackageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
