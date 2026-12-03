import { os } from '@orpc/server'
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

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Get user',
    description:
      'Gets a user by ID. You must be authorised as the target user in order to make this request.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({
    method: 'PUT',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Update user',
    description:
      'Updates the user by their ID. You must be authorised as the target user in order to make this request.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdAccounts = os
  .route({
    method: 'GET',
    path: '/users/{id}/accounts',
    tags: ['Accounts'],
    summary: 'List accounts in user',
    description: 'Lists all accounts belonging to the user by their ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdAccounts = os
  .route({
    method: 'POST',
    path: '/users/{id}/accounts',
    tags: ['Accounts'],
    summary: 'Create an account in user',
    description: 'Creates and returns an account belonging to the user by their ID.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdAccounts = os
  .route({
    method: 'PUT',
    path: '/users/{id}/accounts',
    tags: ['Accounts'],
    summary: 'Update the display order of accounts in user',
    description:
      'Updates the display order of accounts belonging to the user, by accepting an array of accounts in their new display order.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      accounts: v.pipe(
        v.array(AccountSchema),
        v.description('List the account objects in their new display order.'),
      ),
    }),
  )
  .output(v.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdAttachments = os
  .route({
    method: 'GET',
    path: '/users/{id}/attachments',
    tags: ['Attachments'],
    summary: 'Lists attachments in user',
    description: 'Lists attachments belonging to a user by their ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      unassigned: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(AttachmentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdAttachments = os
  .route({
    method: 'POST',
    path: '/users/{id}/attachments',
    tags: ['Attachments'],
    summary: 'Create attachment in user',
    description: 'Creates an attachment belonging to the user by their ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdBudget = os
  .route({
    method: 'GET',
    path: '/users/{id}/budget',
    tags: ['Budgeting'],
    summary: 'List budget for user',
    description:
      "Lists the user's budget, consisting of one or more budget analysis packages, one per category. Akin to the list on the Budget page in PocketSmith.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      roll_up: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(BudgetAnalysisPackageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdBudgetSummary = os
  .route({
    method: 'GET',
    path: '/users/{id}/budget_summary',
    tags: ['Budgeting'],
    summary: 'Get budget summary for user',
    description:
      "Get the user's budget summary, containing an expense and income analysis for all categories (excluding transfer categories) for the given period and date range. Akin to the overall budget shown on the Budget page in PocketSmith.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      period: v.picklist(['weeks', 'months', 'years', 'event']),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      start_date: v.string(),
      end_date: v.string(),
    }),
  )
  .output(v.array(BudgetAnalysisPackageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdCategories = os
  .route({
    method: 'GET',
    path: '/users/{id}/categories',
    tags: ['Categories'],
    summary: 'List categories in user',
    description: 'Lists all categories belonging to a user by their ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(CategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdCategories = os
  .route({
    method: 'POST',
    path: '/users/{id}/categories',
    tags: ['Categories'],
    summary: 'Create category in user',
    description: 'Creates a category belonging to the user by their ID.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdCategoryRules = os
  .route({
    method: 'GET',
    path: '/users/{id}/category_rules',
    tags: ['Category Rules'],
    summary: 'List category rules in user',
    description: 'Lists all category rules belonging to a user by their ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(CategoryRuleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdEvents = os
  .route({
    method: 'GET',
    path: '/users/{id}/events',
    tags: ['Events'],
    summary: 'List events in user.',
    description: 'Lists events belonging to a user by their ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      start_date: v.string(),
      end_date: v.string(),
    }),
  )
  .output(v.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdForecastCache = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/forecast_cache',
    tags: ['Budgeting'],
    summary: 'Delete forecast cache for user',
    description: "Delete the user's cached forecast by recalculating the forecast.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdInstitutions = os
  .route({
    method: 'GET',
    path: '/users/{id}/institutions',
    tags: ['Institutions'],
    summary: 'List institutions in user',
    description: 'Lists all the institutions belonging to the user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(InstitutionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdInstitutions = os
  .route({
    method: 'POST',
    path: '/users/{id}/institutions',
    tags: ['Institutions'],
    summary: 'Create institution in user',
    description: 'Creates an institution belonging to a user.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdLabels = os
  .route({
    method: 'GET',
    path: '/users/{id}/labels',
    tags: ['Labels'],
    summary: 'List labels in user',
    description: 'Lists labels belonging to a user by their ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdSavedSearches = os
  .route({
    method: 'GET',
    path: '/users/{id}/saved_searches',
    tags: ['Saved Searches'],
    summary: 'List saved searches in user',
    description: 'Lists saved searches belonging to a user by their ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(SavedSearchSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdTransactionAccounts = os
  .route({
    method: 'GET',
    path: '/users/{id}/transaction_accounts',
    tags: ['Transaction Accounts'],
    summary: 'List transaction accounts in user',
    description: 'List all transaction accounts belonging to a user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(TransactionAccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdTransactions = os
  .route({
    method: 'GET',
    path: '/users/{id}/transactions',
    tags: ['Transactions'],
    summary: 'List transactions in user',
    description: 'Lists transactions belonging to a user by their ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      updated_since: v.optional(v.string()),
      uncategorised: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      type: v.optional(v.picklist(['debit', 'credit'])),
      needs_review: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(TransactionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdTrendAnalysis = os
  .route({
    method: 'GET',
    path: '/users/{id}/trend_analysis',
    tags: ['Budgeting'],
    summary: 'Get trend analysis for user',
    description:
      'Get an income and/or expense budget analysis for the given date range and period across any number of categories and scenarios. Akin to the Trends page in PocketSmith.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      period: v.picklist(['weeks', 'months', 'years', 'event']),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      start_date: v.string(),
      end_date: v.string(),
      categories: v.string(),
      scenarios: v.string(),
    }),
  )
  .output(v.array(BudgetAnalysisPackageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
