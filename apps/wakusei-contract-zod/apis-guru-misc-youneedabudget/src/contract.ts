import { oc } from '@orpc/contract'
import * as z from 'zod'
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
  UserResponseSchema,
} from './components'

export const contract = {
  getBudgets: oc
    .route({
      method: 'GET',
      path: '/budgets',
      tags: ['Budgets'],
      summary: 'List budgets',
      description: 'Returns budgets list with summary information',
      successDescription: 'The list of budgets',
    })
    .input(z.object({ include_accounts: z.stringbool().exactOptional() }))
    .output(BudgetSummaryResponseSchema),
  getBudgetsBudgetId: oc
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
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(BudgetDetailResponseSchema),
  getBudgetsBudgetIdAccounts: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/accounts',
      tags: ['Accounts'],
      summary: 'Account list',
      description: 'Returns all accounts',
      successDescription: 'The list of requested accounts',
    })
    .input(
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(AccountsResponseSchema),
  postBudgetsBudgetIdAccounts: oc
    .route({
      method: 'POST',
      path: '/budgets/{budget_id}/accounts',
      tags: ['Accounts'],
      summary: 'Create a new account',
      description: 'Creates a new account',
      successStatus: 201,
      successDescription: 'The account was successfully created',
    })
    .input(z.object({ budget_id: z.string(), account: SaveAccountSchema }))
    .output(AccountResponseSchema),
  getBudgetsBudgetIdAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/accounts/{account_id}',
      tags: ['Accounts'],
      summary: 'Single account',
      description: 'Returns a single account',
      successDescription: 'The requested account',
    })
    .input(z.object({ budget_id: z.string(), account_id: z.uuid() }))
    .output(AccountResponseSchema),
  getBudgetsBudgetIdAccountsAccountIdTransactions: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/accounts/{account_id}/transactions',
      tags: ['Transactions'],
      summary: 'List account transactions',
      description: 'Returns all transactions for a specified account',
      successDescription: 'The list of requested transactions',
    })
    .input(
      z.object({
        budget_id: z.string(),
        account_id: z.string(),
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(TransactionsResponseSchema),
  getBudgetsBudgetIdCategories: oc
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
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(CategoriesResponseSchema),
  getBudgetsBudgetIdCategoriesCategoryId: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/categories/{category_id}',
      tags: ['Categories'],
      summary: 'Single category',
      description:
        'Returns a single category.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      successDescription: 'The requested category',
    })
    .input(z.object({ budget_id: z.string(), category_id: z.string() }))
    .output(CategoryResponseSchema),
  getBudgetsBudgetIdCategoriesCategoryIdTransactions: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/categories/{category_id}/transactions',
      tags: ['Transactions'],
      summary: 'List category transactions',
      description: 'Returns all transactions for a specified category',
      successDescription: 'The list of requested transactions',
    })
    .input(
      z.object({
        budget_id: z.string(),
        category_id: z.string(),
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(HybridTransactionsResponseSchema),
  getBudgetsBudgetIdMonths: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/months',
      tags: ['Months'],
      summary: 'List budget months',
      description: 'Returns all budget months',
      successDescription: 'The list of budget months',
    })
    .input(
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(MonthSummariesResponseSchema),
  getBudgetsBudgetIdMonthsMonth: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/months/{month}',
      tags: ['Months'],
      summary: 'Single budget month',
      description: 'Returns a single budget month',
      successDescription: 'The budget month detail',
    })
    .input(z.object({ budget_id: z.string(), month: z.iso.date() }))
    .output(MonthDetailResponseSchema),
  getBudgetsBudgetIdMonthsMonthCategoriesCategoryId: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/months/{month}/categories/{category_id}',
      tags: ['Categories'],
      summary: 'Single category for a specific budget month',
      description:
        'Returns a single category for a specific budget month.  Amounts (budgeted, activity, balance, etc.) are specific to the current budget month (UTC).',
      successDescription: 'The requested month category',
    })
    .input(z.object({ budget_id: z.string(), month: z.iso.date(), category_id: z.string() }))
    .output(CategoryResponseSchema),
  patchBudgetsBudgetIdMonthsMonthCategoriesCategoryId: oc
    .route({
      method: 'PATCH',
      path: '/budgets/{budget_id}/months/{month}/categories/{category_id}',
      tags: ['Categories'],
      summary: 'Update a category for a specific month',
      description:
        'Update a category for a specific month.  Only `budgeted` amount can be updated.',
      successDescription: 'The month category was successfully updated',
    })
    .input(
      z.object({
        budget_id: z.string(),
        month: z.iso.date(),
        category_id: z.string(),
        category: SaveMonthCategorySchema,
      }),
    )
    .output(SaveCategoryResponseSchema),
  getBudgetsBudgetIdPayeeLocations: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/payee_locations',
      tags: ['Payee Locations'],
      summary: 'List payee locations',
      description: 'Returns all payee locations',
      successDescription: 'The list of payee locations',
    })
    .input(z.object({ budget_id: z.string() }))
    .output(PayeeLocationsResponseSchema),
  getBudgetsBudgetIdPayeeLocationsPayeeLocationId: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/payee_locations/{payee_location_id}',
      tags: ['Payee Locations'],
      summary: 'Single payee location',
      description: 'Returns a single payee location',
      successDescription: 'The payee location',
    })
    .input(z.object({ budget_id: z.string(), payee_location_id: z.string() }))
    .output(PayeeLocationResponseSchema),
  getBudgetsBudgetIdPayees: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/payees',
      tags: ['Payees'],
      summary: 'List payees',
      description: 'Returns all payees',
      successDescription: 'The requested list of payees',
    })
    .input(
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(PayeesResponseSchema),
  getBudgetsBudgetIdPayeesPayeeId: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/payees/{payee_id}',
      tags: ['Payees'],
      summary: 'Single payee',
      description: 'Returns a single payee',
      successDescription: 'The requested payee',
    })
    .input(z.object({ budget_id: z.string(), payee_id: z.string() }))
    .output(PayeeResponseSchema),
  getBudgetsBudgetIdPayeesPayeeIdPayeeLocations: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/payees/{payee_id}/payee_locations',
      tags: ['Payee Locations'],
      summary: 'List locations for a payee',
      description: 'Returns all payee locations for a specified payee',
      successDescription: 'The list of requested payee locations',
    })
    .input(z.object({ budget_id: z.string(), payee_id: z.string() }))
    .output(PayeeLocationsResponseSchema),
  getBudgetsBudgetIdPayeesPayeeIdTransactions: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/payees/{payee_id}/transactions',
      tags: ['Transactions'],
      summary: 'List payee transactions',
      description: 'Returns all transactions for a specified payee',
      successDescription: 'The list of requested transactions',
    })
    .input(
      z.object({
        budget_id: z.string(),
        payee_id: z.string(),
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(HybridTransactionsResponseSchema),
  getBudgetsBudgetIdScheduledTransactions: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/scheduled_transactions',
      tags: ['Scheduled Transactions'],
      summary: 'List scheduled transactions',
      description: 'Returns all scheduled transactions',
      successDescription: 'The list of requested scheduled transactions',
    })
    .input(
      z.object({
        budget_id: z.string(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(ScheduledTransactionsResponseSchema),
  getBudgetsBudgetIdScheduledTransactionsScheduledTransactionId: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/scheduled_transactions/{scheduled_transaction_id}',
      tags: ['Scheduled Transactions'],
      summary: 'Single scheduled transaction',
      description: 'Returns a single scheduled transaction',
      successDescription: 'The requested Scheduled Transaction',
    })
    .input(z.object({ budget_id: z.string(), scheduled_transaction_id: z.string() }))
    .output(ScheduledTransactionResponseSchema),
  getBudgetsBudgetIdSettings: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/settings',
      tags: ['Budgets'],
      summary: 'Budget Settings',
      description: 'Returns settings for a budget',
      successDescription: 'The requested budget settings',
    })
    .input(z.object({ budget_id: z.string() }))
    .output(BudgetSettingsResponseSchema),
  getBudgetsBudgetIdTransactions: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/transactions',
      tags: ['Transactions'],
      summary: 'List transactions',
      description: 'Returns budget transactions',
      successDescription: 'The list of requested transactions',
    })
    .input(
      z.object({
        budget_id: z.string(),
        since_date: z.iso.date().exactOptional(),
        type: z.enum(['uncategorized', 'unapproved']).exactOptional(),
        last_knowledge_of_server: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(TransactionsResponseSchema),
  postBudgetsBudgetIdTransactions: oc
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
      z.object({
        budget_id: z.string(),
        transaction: SaveTransactionSchema.exactOptional(),
        transactions: z.array(SaveTransactionSchema).exactOptional(),
      }),
    )
    .output(SaveTransactionsResponseSchema),
  patchBudgetsBudgetIdTransactions: oc
    .route({
      method: 'PATCH',
      path: '/budgets/{budget_id}/transactions',
      tags: ['Transactions'],
      summary: 'Update multiple transactions',
      description: 'Updates multiple transactions, by `id` or `import_id`.',
      successStatus: 209,
      successDescription: 'The transactions were successfully updated',
    })
    .input(z.object({ budget_id: z.string(), transactions: z.array(SaveTransactionWithIdSchema) }))
    .output(SaveTransactionsResponseSchema),
  postBudgetsBudgetIdTransactionsBulk: oc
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
    .input(z.object({ budget_id: z.string(), transactions: z.array(SaveTransactionSchema) }))
    .output(BulkResponseSchema),
  postBudgetsBudgetIdTransactionsImport: oc
    .route({
      method: 'POST',
      path: '/budgets/{budget_id}/transactions/import',
      tags: ['Transactions'],
      summary: 'Import transactions',
      description:
        'Imports available transactions on all linked accounts for the given budget.  Linked accounts allow transactions to be imported directly from a specified financial institution and this endpoint initiates that import.  Sending a request to this endpoint is the equivalent of clicking "Import" on each account in the web application or tapping the "New Transactions" banner in the mobile applications.  The response for this endpoint contains the transaction ids that have been imported.',
      successDescription: 'The request was successful but there were no transactions to import',
    })
    .input(z.object({ budget_id: z.string() }))
    .output(TransactionsImportResponseSchema),
  getBudgetsBudgetIdTransactionsTransactionId: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_id}/transactions/{transaction_id}',
      tags: ['Transactions'],
      summary: 'Single transaction',
      description: 'Returns a single transaction',
      successDescription: 'The requested transaction',
    })
    .input(z.object({ budget_id: z.string(), transaction_id: z.string() }))
    .output(TransactionResponseSchema),
  putBudgetsBudgetIdTransactionsTransactionId: oc
    .route({
      method: 'PUT',
      path: '/budgets/{budget_id}/transactions/{transaction_id}',
      tags: ['Transactions'],
      summary: 'Updates an existing transaction',
      description: 'Updates a single transaction',
      successDescription: 'The transaction was successfully updated',
    })
    .input(
      z.object({
        budget_id: z.string(),
        transaction_id: z.string(),
        transaction: SaveTransactionSchema,
      }),
    )
    .output(TransactionResponseSchema),
  deleteBudgetsBudgetIdTransactionsTransactionId: oc
    .route({
      method: 'DELETE',
      path: '/budgets/{budget_id}/transactions/{transaction_id}',
      tags: ['Transactions'],
      summary: 'Deletes an existing transaction',
      description: 'Deletes a transaction',
      successDescription: 'The transaction was successfully deleted',
    })
    .input(z.object({ budget_id: z.string(), transaction_id: z.string() }))
    .output(TransactionResponseSchema),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['User'],
      summary: 'User info',
      description: 'Returns authenticated user information',
      successDescription: 'The user info',
    })
    .output(UserResponseSchema),
}
