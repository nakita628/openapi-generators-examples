import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountResponseSchema,
  AccountsResponseSchema,
  BudgetDetailResponseSchema,
  BudgetSettingsResponseSchema,
  BudgetSummaryResponseSchema,
  BulkResponseSchema,
  CategoriesResponseSchema,
  CategoryResponseSchema,
  HybridTransactionsResponseSchema,
  MonthDetailResponseSchema,
  MonthSummariesResponseSchema,
  PayeeLocationResponseSchema,
  PayeeLocationsResponseSchema,
  PayeeResponseSchema,
  PayeesResponseSchema,
  SaveAccountSchema,
  SaveCategoryResponseSchema,
  SaveMonthCategorySchema,
  SaveTransactionSchema,
  SaveTransactionWithIdSchema,
  SaveTransactionsResponseSchema,
  ScheduledTransactionResponseSchema,
  ScheduledTransactionsResponseSchema,
  TransactionResponseSchema,
  TransactionsImportResponseSchema,
  TransactionsResponseSchema,
} from '../components'

export const getBudgets = os
  .route({
    method: 'GET',
    path: '/budgets',
    tags: ['Budgets'],
    summary: 'List budgets',
    description: 'Returns budgets list with summary information',
    successDescription: 'The list of budgets',
  })
  .input(
    type({
      'include_accounts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(BudgetSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetId = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}',
    tags: ['Budgets'],
    summary: 'Single budget',
    description:
      'Returns a single budget with all related entities.  This resource is effectively a full budget export.',
    successDescription: 'The requested budget',
  })
  .input(
    type({
      budget_id: type('string'),
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(BudgetDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdAccounts = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/accounts',
    tags: ['Accounts'],
    summary: 'Account list',
    description: 'Returns all accounts',
    successDescription: 'The list of requested accounts',
  })
  .input(
    type({
      budget_id: type('string'),
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(AccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBudgetsBudgetIdAccounts = os
  .route({
    method: 'POST',
    path: '/budgets/{budget_id}/accounts',
    tags: ['Accounts'],
    summary: 'Create a new account',
    description: 'Creates a new account',
    successStatus: 201,
    successDescription: 'The account was successfully created',
  })
  .input(type({ budget_id: type('string'), account: SaveAccountSchema }))
  .output(AccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/accounts/{account_id}',
    tags: ['Accounts'],
    summary: 'Single account',
    description: 'Returns a single account',
    successDescription: 'The requested account',
  })
  .input(type({ budget_id: type('string'), account_id: type('string.uuid') }))
  .output(AccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdAccountsAccountIdTransactions = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/accounts/{account_id}/transactions',
    tags: ['Transactions'],
    summary: 'List account transactions',
    description: 'Returns all transactions for a specified account',
    successDescription: 'The list of requested transactions',
  })
  .input(
    type({
      budget_id: type('string'),
      account_id: type('string'),
      'since_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?': type("'uncategorized' | 'unapproved'"),
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(TransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdCategories = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/categories',
    tags: ['Categories'],
    summary: 'List categories',
    description:
      'Returns all categories grouped by category group.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
    successDescription: 'The categories grouped by category group',
  })
  .input(
    type({
      budget_id: type('string'),
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(CategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdCategoriesCategoryId = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/categories/{category_id}',
    tags: ['Categories'],
    summary: 'Single category',
    description:
      'Returns a single category.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
    successDescription: 'The requested category',
  })
  .input(type({ budget_id: type('string'), category_id: type('string') }))
  .output(CategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdCategoriesCategoryIdTransactions = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/categories/{category_id}/transactions',
    tags: ['Transactions'],
    summary: 'List category transactions',
    description: 'Returns all transactions for a specified category',
    successDescription: 'The list of requested transactions',
  })
  .input(
    type({
      budget_id: type('string'),
      category_id: type('string'),
      'since_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?': type("'uncategorized' | 'unapproved'"),
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(HybridTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdMonths = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/months',
    tags: ['Months'],
    summary: 'List budget months',
    description: 'Returns all budget months',
    successDescription: 'The list of budget months',
  })
  .input(
    type({
      budget_id: type('string'),
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(MonthSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdMonthsMonth = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/months/{month}',
    tags: ['Months'],
    summary: 'Single budget month',
    description: 'Returns a single budget month',
    successDescription: 'The budget month detail',
  })
  .input(
    type({
      budget_id: type('string'),
      month: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(MonthDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdMonthsMonthCategoriesCategoryId = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/months/{month}/categories/{category_id}',
    tags: ['Categories'],
    summary: 'Single category for a specific budget month',
    description:
      'Returns a single category for a specific budget month.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
    successDescription: 'The requested month category',
  })
  .input(
    type({
      budget_id: type('string'),
      month: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      category_id: type('string'),
    }),
  )
  .output(CategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBudgetsBudgetIdMonthsMonthCategoriesCategoryId = os
  .route({
    method: 'PATCH',
    path: '/budgets/{budget_id}/months/{month}/categories/{category_id}',
    tags: ['Categories'],
    summary: 'Update a category for a specific month',
    description: 'Update a category for a specific month.  Only `budgeted` amount can be updated.',
    successDescription: 'The month category was successfully updated',
  })
  .input(
    type({
      budget_id: type('string'),
      month: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      category_id: type('string'),
      category: SaveMonthCategorySchema,
    }),
  )
  .output(SaveCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdPayeeLocations = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/payee_locations',
    tags: ['Payee Locations'],
    summary: 'List payee locations',
    description: 'Returns all payee locations',
    successDescription: 'The list of payee locations',
  })
  .input(type({ budget_id: type('string') }))
  .output(PayeeLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdPayeeLocationsPayeeLocationId = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/payee_locations/{payee_location_id}',
    tags: ['Payee Locations'],
    summary: 'Single payee location',
    description: 'Returns a single payee location',
    successDescription: 'The payee location',
  })
  .input(type({ budget_id: type('string'), payee_location_id: type('string') }))
  .output(PayeeLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdPayees = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/payees',
    tags: ['Payees'],
    summary: 'List payees',
    description: 'Returns all payees',
    successDescription: 'The requested list of payees',
  })
  .input(
    type({
      budget_id: type('string'),
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(PayeesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdPayeesPayeeId = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/payees/{payee_id}',
    tags: ['Payees'],
    summary: 'Single payee',
    description: 'Returns a single payee',
    successDescription: 'The requested payee',
  })
  .input(type({ budget_id: type('string'), payee_id: type('string') }))
  .output(PayeeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdPayeesPayeeIdPayeeLocations = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/payees/{payee_id}/payee_locations',
    tags: ['Payee Locations'],
    summary: 'List locations for a payee',
    description: 'Returns all payee locations for a specified payee',
    successDescription: 'The list of requested payee locations',
  })
  .input(type({ budget_id: type('string'), payee_id: type('string') }))
  .output(PayeeLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdPayeesPayeeIdTransactions = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/payees/{payee_id}/transactions',
    tags: ['Transactions'],
    summary: 'List payee transactions',
    description: 'Returns all transactions for a specified payee',
    successDescription: 'The list of requested transactions',
  })
  .input(
    type({
      budget_id: type('string'),
      payee_id: type('string'),
      'since_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?': type("'uncategorized' | 'unapproved'"),
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(HybridTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdScheduledTransactions = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/scheduled_transactions',
    tags: ['Scheduled Transactions'],
    summary: 'List scheduled transactions',
    description: 'Returns all scheduled transactions',
    successDescription: 'The list of requested scheduled transactions',
  })
  .input(
    type({
      budget_id: type('string'),
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ScheduledTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdScheduledTransactionsScheduledTransactionId = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/scheduled_transactions/{scheduled_transaction_id}',
    tags: ['Scheduled Transactions'],
    summary: 'Single scheduled transaction',
    description: 'Returns a single scheduled transaction',
    successDescription: 'The requested Scheduled Transaction',
  })
  .input(type({ budget_id: type('string'), scheduled_transaction_id: type('string') }))
  .output(ScheduledTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdSettings = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/settings',
    tags: ['Budgets'],
    summary: 'Budget Settings',
    description: 'Returns settings for a budget',
    successDescription: 'The requested budget settings',
  })
  .input(type({ budget_id: type('string') }))
  .output(BudgetSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdTransactions = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/transactions',
    tags: ['Transactions'],
    summary: 'List transactions',
    description: 'Returns budget transactions',
    successDescription: 'The list of requested transactions',
  })
  .input(
    type({
      budget_id: type('string'),
      'since_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?': type("'uncategorized' | 'unapproved'"),
      'last_knowledge_of_server?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(TransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBudgetsBudgetIdTransactions = os
  .route({
    method: 'POST',
    path: '/budgets/{budget_id}/transactions',
    tags: ['Transactions'],
    summary: 'Create a single transaction or multiple transactions',
    description:
      'Creates a single transaction or multiple transactions.  If you provide a body containing a `transaction` object, a single transaction will be created and if you provide a body containing a `transactions` array, multiple transactions will be created.  Scheduled transactions cannot be created on this endpoint.',
    successStatus: 201,
    successDescription: 'The transaction or transactions were successfully created',
  })
  .input(
    type({
      budget_id: type('string'),
      'transaction?': SaveTransactionSchema,
      'transactions?': type(SaveTransactionSchema).array(),
    }),
  )
  .output(SaveTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBudgetsBudgetIdTransactions = os
  .route({
    method: 'PATCH',
    path: '/budgets/{budget_id}/transactions',
    tags: ['Transactions'],
    summary: 'Update multiple transactions',
    description: 'Updates multiple transactions, by `id` or `import_id`.',
    successStatus: 209,
    successDescription: 'The transactions were successfully updated',
  })
  .input(
    type({ budget_id: type('string'), transactions: type(SaveTransactionWithIdSchema).array() }),
  )
  .output(SaveTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBudgetsBudgetIdTransactionsBulk = os
  .route({
    method: 'POST',
    path: '/budgets/{budget_id}/transactions/bulk',
    tags: ['Deprecated'],
    summary: 'Bulk create transactions',
    description:
      "Creates multiple transactions.  Although this endpoint is still supported, it is recommended to use 'POST /budgets/{budget_id}/transactions' to create multiple transactions.",
    successStatus: 201,
    successDescription: 'The bulk request was processed successfully',
  })
  .input(type({ budget_id: type('string'), transactions: type(SaveTransactionSchema).array() }))
  .output(BulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBudgetsBudgetIdTransactionsImport = os
  .route({
    method: 'POST',
    path: '/budgets/{budget_id}/transactions/import',
    tags: ['Transactions'],
    summary: 'Import transactions',
    description:
      'Imports available transactions on all linked accounts for the given budget.  Linked accounts allow transactions to be imported directly from a specified financial institution and this endpoint initiates that import.  Sending a request to this endpoint is the equivalent of clicking "Import" on each account in the web application or tapping the "New Transactions" banner in the mobile applications.  The response for this endpoint contains the transaction ids that have been imported.',
    successDescription: 'The request was successful but there were no transactions to import',
  })
  .input(type({ budget_id: type('string') }))
  .output(TransactionsImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBudgetsBudgetIdTransactionsTransactionId = os
  .route({
    method: 'GET',
    path: '/budgets/{budget_id}/transactions/{transaction_id}',
    tags: ['Transactions'],
    summary: 'Single transaction',
    description: 'Returns a single transaction',
    successDescription: 'The requested transaction',
  })
  .input(type({ budget_id: type('string'), transaction_id: type('string') }))
  .output(TransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBudgetsBudgetIdTransactionsTransactionId = os
  .route({
    method: 'PUT',
    path: '/budgets/{budget_id}/transactions/{transaction_id}',
    tags: ['Transactions'],
    summary: 'Updates an existing transaction',
    description: 'Updates a single transaction',
    successDescription: 'The transaction was successfully updated',
  })
  .input(
    type({
      budget_id: type('string'),
      transaction_id: type('string'),
      transaction: SaveTransactionSchema,
    }),
  )
  .output(TransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBudgetsBudgetIdTransactionsTransactionId = os
  .route({
    method: 'DELETE',
    path: '/budgets/{budget_id}/transactions/{transaction_id}',
    tags: ['Transactions'],
    summary: 'Deletes an existing transaction',
    description: 'Deletes a transaction',
    successDescription: 'The transaction was successfully deleted',
  })
  .input(type({ budget_id: type('string'), transaction_id: type('string') }))
  .output(TransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
