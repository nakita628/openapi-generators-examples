import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'always_show_base_currency?': type('boolean').describe(
        'Whether the user wishes to have all monetary values converted to their base currency.',
      ),
      'base_currency_code?': type('string').describe('A new base currency code for the user.'),
      'beta_user?': type('boolean').describe(
        'Whether the user is a beta user, and wishes to try out new features.',
      ),
      'email?': type('string').describe('A new email address for the user.'),
      'name?': type('string').describe('A new name for the user.'),
      'time_zone?': type('string').describe('A new time zone for the user.'),
      'week_start_day?': type('number.integer').describe(
        'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(AccountSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      currency_code: type('string').describe('A currency code for the account.'),
      institution_id: type('number.integer').describe(
        'The ID of the institution to create this account in.',
      ),
      title: type('string').describe('A title for the account.'),
      type: type(
        "'bank' | 'credits' | 'cash' | 'loans' | 'mortgage' | 'stocks' | 'vehicle' | 'property' | 'insurance' | 'other_asset' | 'other_liability'",
      ).describe('The type of the account.'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      accounts: type(AccountSchema)
        .array()
        .describe('List the account objects in their new display order.'),
    }),
  )
  .output(type(AccountSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unassigned?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(AttachmentSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'file_data?': type('string.base64').describe(
        'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
      ),
      'file_name?': type('string').describe('The file name of the attachment.'),
      'title?': type('string').describe(
        'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'roll_up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(BudgetAnalysisPackageSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      period: type("'weeks' | 'months' | 'years' | 'event'"),
      interval: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      start_date: type('string'),
      end_date: type('string'),
    }),
  )
  .output(type(BudgetAnalysisPackageSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CategorySchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'colour?': type('string').describe('A CSS-style hex colour for the category.'),
      'is_bill?': type('boolean').describe('Set the category as a bill category.'),
      'is_transfer?': type('boolean').describe('Set the category as a transfer category.'),
      'parent_id?': type('number.integer').describe(
        'The unique identifier of a category to be the parent of this category.',
      ),
      'refund_behaviour?': type("'debits_are_deductions' | 'credits_are_refunds' | null").describe(
        'Set the refund behaviour of the category.',
      ),
      'roll_up?': type('boolean').describe(
        'Set the category to be rolled up into its parent category.',
      ),
      title: type('string').describe('A title for the category.'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CategoryRuleSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      start_date: type('string'),
      end_date: type('string'),
    }),
  )
  .output(type(EventSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(InstitutionSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      currency_code: type('string').describe('A currency code for the institution.'),
      title: type('string').describe('A title for the institution.'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type('string[]'))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(SavedSearchSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(TransactionAccountSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'updated_since?': type('string'),
      'uncategorised?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type("'debit' | 'credit'"),
      'needs_review?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(TransactionSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      period: type("'weeks' | 'months' | 'years' | 'event'"),
      interval: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      start_date: type('string'),
      end_date: type('string'),
      categories: type('string'),
      scenarios: type('string'),
    }),
  )
  .output(type(BudgetAnalysisPackageSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
