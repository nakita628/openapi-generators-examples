import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountSchema,
  AttachmentSchema,
  BudgetAnalysisPackageSchema,
  CategoryRuleSchema,
  CategorySchema,
  CurrencySchema,
  EventSchema,
  InstitutionSchema,
  SavedSearchSchema,
  TimeZoneSchema,
  TransactionAccountSchema,
  TransactionSchema,
  UserSchema,
} from './components'

export const contract = {
  getAccountsId: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}',
      tags: ['Accounts'],
      summary: 'Get account',
      description: 'Gets an account by its ID.',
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
    .output(AccountSchema),
  putAccountsId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{id}',
      tags: ['Accounts'],
      summary: 'Update account',
      description: 'Updates and returns an account by its ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency_code?': type('string').describe('A new currency code for the account.'),
        'is_net_worth?': type('boolean').describe('Whether the account is a net worth account.'),
        'title?': type('string').describe('A new title for the account.'),
        'type?': type(
          "'bank' | 'credits' | 'cash' | 'loans' | 'mortgage' | 'stocks' | 'vehicle' | 'property' | 'insurance' | 'other_asset' | 'other_liability'",
        ).describe('The type of the account.'),
      }),
    )
    .output(AccountSchema),
  deleteAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{id}',
      tags: ['Accounts'],
      summary: 'Delete account',
      description:
        'Deletes an account and all its data by ID, optionally merge scenarios into another account.',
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
    ),
  getAccountsIdTransactions: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}/transactions',
      tags: ['Transactions'],
      summary: 'List transactions in account',
      description: 'Lists transactions belonging to an account by its ID.',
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
    .output(type(TransactionSchema).array()),
  getAttachmentsId: oc
    .route({
      method: 'GET',
      path: '/attachments/{id}',
      tags: ['Attachments'],
      summary: 'Get attachment',
      description: 'Gets a particular attachment by its ID.',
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
    .output(AttachmentSchema),
  putAttachmentsId: oc
    .route({
      method: 'PUT',
      path: '/attachments/{id}',
      tags: ['Attachments'],
      summary: 'Update attachment',
      description: 'Updates the title of the attachment.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'title?': type('string').describe(
          'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
        ),
      }),
    )
    .output(AttachmentSchema),
  deleteAttachmentsId: oc
    .route({
      method: 'DELETE',
      path: '/attachments/{id}',
      tags: ['Attachments'],
      summary: 'Delete attachment',
      description: 'Deletes a particular attachment by its ID.',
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
    ),
  getCategoriesId: oc
    .route({
      method: 'GET',
      path: '/categories/{id}',
      tags: ['Categories'],
      summary: 'Get category',
      description: 'Gets a particular category by its ID.',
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
    .output(CategorySchema),
  putCategoriesId: oc
    .route({
      method: 'PUT',
      path: '/categories/{id}',
      tags: ['Categories'],
      summary: 'Update category',
      description: 'Updates a category by its ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'colour?': type('string').describe('A new CSS-style hex colour for the category.'),
        'is_bill?': type('boolean').describe('Set the category as a bill category.'),
        'is_transfer?': type('boolean').describe('Set the category as a transfer category.'),
        'parent_id?': type('number.integer').describe(
          'The unique identifier of a parent category for the category, making this category a child of that category.',
        ),
        'refund_behaviour?': type(
          "'debits_are_deductions' | 'credits_are_refunds' | null",
        ).describe('Set the refund behaviour of the category.'),
        'roll_up?': type('boolean').describe(
          'Set the category to be rolled up into its parent category.',
        ),
        'title?': type('string').describe('A new title for the category.'),
      }),
    )
    .output(CategorySchema),
  deleteCategoriesId: oc
    .route({
      method: 'DELETE',
      path: '/categories/{id}',
      tags: ['Categories'],
      summary: 'Delete category',
      description:
        'Deletes a particular category by its ID. This will delete all budgets within the category, and uncategorize all transactions assigned to the category.',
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
    ),
  postCategoriesIdCategoryRules: oc
    .route({
      method: 'POST',
      path: '/categories/{id}/category_rules',
      tags: ['Category Rules'],
      summary: 'Create category rule in category',
      description: 'Creates a rule to allocate a category to transactions.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apply_to_all?': type('boolean').describe(
          'Apply the created category rule to all transactions.',
        ),
        'apply_to_uncategorised?': type('boolean').describe(
          'Apply the created category rule to all uncategorised transactions.',
        ),
        payee_matches: type('string').describe('The keyword/s to match the transaction payees.'),
      }),
    )
    .output(CategoryRuleSchema),
  getCategoriesIdTransactions: oc
    .route({
      method: 'GET',
      path: '/categories/{id}/transactions',
      tags: ['Transactions'],
      summary: 'List transactions in categories',
      description: 'Lists transactions belonging to one or more categories by their IDs.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string'),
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
    .output(type(TransactionSchema).array()),
  getCurrencies: oc
    .route({
      method: 'GET',
      path: '/currencies',
      tags: ['Currencies'],
      summary: 'List currencies',
      description: 'Lists currencies supported by PocketSmith.',
      successDescription: 'Success',
    })
    .output(type(CurrencySchema).array()),
  getCurrenciesId: oc
    .route({
      method: 'GET',
      path: '/currencies/{id}',
      tags: ['Currencies'],
      summary: 'Get currency',
      description: 'Gets a particular currency by its ID.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(CurrencySchema),
  getEventsId: oc
    .route({
      method: 'GET',
      path: '/events/{id}',
      tags: ['Events'],
      summary: 'Get event',
      description: 'Gets a particular event by its ID.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(EventSchema),
  putEventsId: oc
    .route({
      method: 'PUT',
      path: '/events/{id}',
      tags: ['Events'],
      summary: 'Update event',
      description: 'Updates an event by its ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string'),
        'amount?': type('number').describe(
          'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
        ),
        behaviour: type("'one' | 'forward' | 'all'").describe(
          'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
        ),
        'note?': type('string').describe('A note for the event.'),
        'repeat_interval?': type('number.integer').describe('The repeat interval of the event.'),
        'repeat_type?': type(
          "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
        ).describe('The repeat type of the event.'),
      }),
    )
    .output(EventSchema),
  deleteEventsId: oc
    .route({
      method: 'DELETE',
      path: '/events/{id}',
      tags: ['Events'],
      summary: 'Delete event',
      description: 'Deletes an event by its ID.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), behaviour: type("'one' | 'forward' | 'all'") })),
  getInstitutionsId: oc
    .route({
      method: 'GET',
      path: '/institutions/{id}',
      tags: ['Institutions'],
      summary: 'Get institution',
      description: 'Gets an institution by its ID.',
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
    .output(InstitutionSchema),
  putInstitutionsId: oc
    .route({
      method: 'PUT',
      path: '/institutions/{id}',
      tags: ['Institutions'],
      summary: 'Update institution',
      description: 'Updates the title and currency code for an institution.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency_code?': type('string').describe('A new currency code for the institution.'),
        'title?': type('string').describe('A new title for the institution.'),
      }),
    )
    .output(InstitutionSchema),
  deleteInstitutionsId: oc
    .route({
      method: 'DELETE',
      path: '/institutions/{id}',
      tags: ['Institutions'],
      summary: 'Delete institution',
      description:
        'Deletes an institution and all data within. Alternatively, another institution can be provided to merge the data into to avoid losing it.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'merge_into_institution_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getInstitutionsIdAccounts: oc
    .route({
      method: 'GET',
      path: '/institutions/{id}/accounts',
      tags: ['Accounts'],
      summary: 'List accounts in institution',
      description: 'Lists accounts belonging to an institution by its ID.',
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
    .output(type(AccountSchema).array()),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['Users'],
      summary: 'Get the authorised user',
      description: 'Gets the user that corresponds to the access token used in the request.',
      successDescription: 'Success',
    })
    .output(UserSchema),
  getScenariosIdEvents: oc
    .route({
      method: 'GET',
      path: '/scenarios/{id}/events',
      tags: ['Events'],
      summary: 'List events in scenario.',
      description: 'Lists events belonging to a scenario by their ID.',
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
    .output(type(EventSchema).array()),
  postScenariosIdEvents: oc
    .route({
      method: 'POST',
      path: '/scenarios/{id}/events',
      tags: ['Events'],
      summary: 'Create event in scenario',
      description: 'Creates an event in a scenario by its ID.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        amount: type('number').describe(
          'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
        ),
        category_id: type('number.integer').describe(
          'The unique identifier of the category for the event.',
        ),
        date: type('string').describe('The starting date of the event.'),
        'note?': type('string').describe('A note for the event.'),
        'repeat_interval?': type('number.integer').describe('The repeat interval of the event.'),
        repeat_type: type(
          "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
        ).describe('The repeat type of the event.'),
      }),
    )
    .output(EventSchema),
  getTimeZones: oc
    .route({
      method: 'GET',
      path: '/time_zones',
      tags: ['Time Zones'],
      summary: 'List time zones',
      description: 'Lists time zones.',
      successDescription: 'Success',
    })
    .output(type(TimeZoneSchema).array()),
  getTransactionAccountsId: oc
    .route({
      method: 'GET',
      path: '/transaction_accounts/{id}',
      tags: ['Transaction Accounts'],
      summary: 'Get transaction account',
      description: 'Gets a transaction account by its ID.',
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
    .output(TransactionAccountSchema),
  putTransactionAccountsId: oc
    .route({
      method: 'PUT',
      path: '/transaction_accounts/{id}',
      tags: ['Transaction Accounts'],
      summary: 'Update transaction account',
      description: 'Updates the transaction account by its ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'institution_id?': type('number.integer').describe(
          'The unique identifier of a new institution for the transaction account.',
        ),
        'starting_balance?': type('number').describe(
          'The starting balance amount of the transaction account.',
        ),
        'starting_balance_date?': type('string').describe(
          'The starting balance date of the transaction account.',
        ),
      }),
    )
    .output(TransactionAccountSchema),
  getTransactionAccountsIdTransactions: oc
    .route({
      method: 'GET',
      path: '/transaction_accounts/{id}/transactions',
      tags: ['Transactions'],
      summary: 'List transactions in transaction account',
      description: 'Lists transactions belonging to a transaction account by its ID.',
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
    .output(type(TransactionSchema).array()),
  postTransactionAccountsIdTransactions: oc
    .route({
      method: 'POST',
      path: '/transaction_accounts/{id}/transactions',
      tags: ['Transactions'],
      summary: 'Create a transaction in transaction account',
      description: 'Creates a transaction in a transaction account by its ID.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        amount: type('number').describe(
          'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
        ),
        'category_id?': type('number.integer').describe(
          'The unique identifier of a category for the transaction.',
        ),
        'cheque_number?': type('string').describe('A cheque number for the transaction.'),
        date: type('string').describe('The date when the transaction occurred.'),
        'is_transfer?': type('boolean').describe(
          'Whether the transaction should be indicated as a transfer.',
        ),
        'labels?': type('string').describe('A set of comma-separated labels for the transaction.'),
        'memo?': type('string').describe('A memo for the transaction.'),
        'needs_review?': type('boolean').describe(
          'Whether the transaction needs to be reviewed or not.',
        ),
        'note?': type('string').describe('A note for the transaction.'),
        payee: type('string').describe('The payee/merchant of the transaction.'),
      }),
    )
    .output(TransactionSchema),
  getTransactionsId: oc
    .route({
      method: 'GET',
      path: '/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Get a transaction',
      description: 'Gets a transaction by its ID.',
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
    .output(TransactionSchema),
  putTransactionsId: oc
    .route({
      method: 'PUT',
      path: '/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Update a transaction',
      description: 'Updates a transaction by its ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount?': type('number').describe('A new amount for the transaction.'),
        'category_id?': type('number.integer').describe(
          'The unique identifier of a new category for the transaction.',
        ),
        'cheque_number?': type('string').describe('A new cheque number for the transaction.'),
        'date?': type('string').describe('A new date for the transaction.'),
        'is_transfer?': type('boolean').describe('Whether the transaction is a transfer or not.'),
        'labels?': type('string').describe(
          'A new comma-separated set of labels for the transaction.',
        ),
        'memo?': type('string').describe('A new memo for the transaction.'),
        'needs_review?': type('boolean').describe(
          'Whether the transaction needs to be reviewed or not.',
        ),
        'note?': type('string').describe('A new note for the transaction.'),
        'payee?': type('string').describe('A new payee for the transaction.'),
      }),
    )
    .output(TransactionSchema),
  deleteTransactionsId: oc
    .route({
      method: 'DELETE',
      path: '/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Delete transaction',
      description: 'Deletes a transaction and all its data by ID.',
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
    ),
  getTransactionsIdAttachments: oc
    .route({
      method: 'GET',
      path: '/transactions/{id}/attachments',
      tags: ['Attachments'],
      summary: 'List attachments in transaction',
      description: 'Lists attachments belonging to a transaction by their ID.',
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
    .output(type(AttachmentSchema).array()),
  postTransactionsIdAttachments: oc
    .route({
      method: 'POST',
      path: '/transactions/{id}/attachments',
      tags: ['Attachments'],
      summary: 'Assigns attachment to transaction',
      description: 'Assigns an attachment to the transaction by their ID.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attachment_id?': type('number.integer').describe(
          'The unique identifier of the attachment.',
        ),
      }),
    )
    .output(AttachmentSchema),
  deleteTransactionsTransactionIdAttachmentsAttachmentId: oc
    .route({
      method: 'DELETE',
      path: '/transactions/{transaction_id}/attachments/{attachment_id}',
      tags: ['Attachments'],
      summary: 'Unassigns attachment in transaction',
      description:
        'Unassigns a particular attachment by its ID from the transaction ID. This does not delete the attachment, it only removes its association from the transaction.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        transaction_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attachment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getUsersId: oc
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
    .output(UserSchema),
  putUsersId: oc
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
    .output(UserSchema),
  getUsersIdAccounts: oc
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
    .output(type(AccountSchema).array()),
  postUsersIdAccounts: oc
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
    .output(AccountSchema),
  putUsersIdAccounts: oc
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
    .output(type(AccountSchema).array()),
  getUsersIdAttachments: oc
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
    .output(type(AttachmentSchema).array()),
  postUsersIdAttachments: oc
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
    .output(AttachmentSchema),
  getUsersIdBudget: oc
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
    .output(type(BudgetAnalysisPackageSchema).array()),
  getUsersIdBudgetSummary: oc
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
    .output(type(BudgetAnalysisPackageSchema).array()),
  getUsersIdCategories: oc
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
    .output(type(CategorySchema).array()),
  postUsersIdCategories: oc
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
        'refund_behaviour?': type(
          "'debits_are_deductions' | 'credits_are_refunds' | null",
        ).describe('Set the refund behaviour of the category.'),
        'roll_up?': type('boolean').describe(
          'Set the category to be rolled up into its parent category.',
        ),
        title: type('string').describe('A title for the category.'),
      }),
    )
    .output(CategorySchema),
  getUsersIdCategoryRules: oc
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
    .output(type(CategoryRuleSchema).array()),
  getUsersIdEvents: oc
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
    .output(type(EventSchema).array()),
  deleteUsersIdForecastCache: oc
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
    ),
  getUsersIdInstitutions: oc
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
    .output(type(InstitutionSchema).array()),
  postUsersIdInstitutions: oc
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
    .output(InstitutionSchema),
  getUsersIdLabels: oc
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
    .output(type('string[]')),
  getUsersIdSavedSearches: oc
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
    .output(type(SavedSearchSchema).array()),
  getUsersIdTransactionAccounts: oc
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
    .output(type(TransactionAccountSchema).array()),
  getUsersIdTransactions: oc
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
    .output(type(TransactionSchema).array()),
  getUsersIdTrendAnalysis: oc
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
    .output(type(BudgetAnalysisPackageSchema).array()),
}
