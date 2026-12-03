import { os } from '@orpc/server'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(AccountSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      accounts: z
        .array(AccountSchema)
        .meta({ description: 'List the account objects in their new display order.' }),
    }),
  )
  .output(z.array(AccountSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      unassigned: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AttachmentSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      roll_up: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(BudgetAnalysisPackageSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      period: z.enum(['weeks', 'months', 'years', 'event']),
      interval: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      start_date: z.string(),
      end_date: z.string(),
    }),
  )
  .output(z.array(BudgetAnalysisPackageSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CategorySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(CategoryRuleSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      start_date: z.string(),
      end_date: z.string(),
    }),
  )
  .output(z.array(EventSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(InstitutionSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      currency_code: z
        .string()
        .meta({ description: 'A currency code for the institution.', examples: ['NZD'] }),
      title: z
        .string()
        .meta({ description: 'A title for the institution.', examples: ['Bank of Foo'] }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(z.string()))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(SavedSearchSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(TransactionAccountSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      updated_since: z.string().exactOptional(),
      uncategorised: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      type: z.enum(['debit', 'credit']).exactOptional(),
      needs_review: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TransactionSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      period: z.enum(['weeks', 'months', 'years', 'event']),
      interval: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      start_date: z.string(),
      end_date: z.string(),
      categories: z.string(),
      scenarios: z.string(),
    }),
  )
  .output(z.array(BudgetAnalysisPackageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
