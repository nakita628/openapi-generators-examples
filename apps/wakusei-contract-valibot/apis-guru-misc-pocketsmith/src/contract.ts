import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        currency_code: v.optional(
          v.pipe(
            v.string(),
            v.description('A new currency code for the account.'),
            v.metadata({ examples: ['NZD'] }),
          ),
        ),
        is_net_worth: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the account is a net worth account.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('A new title for the account.'),
            v.metadata({ examples: ['Savings'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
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
        ),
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
    .output(v.array(TransactionSchema)),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
            ),
            v.metadata({ examples: ['Invoice for taxi'] }),
          ),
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
            v.description('A new CSS-style hex colour for the category.'),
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
            v.description(
              'The unique identifier of a parent category for the category, making this category a child of that category.',
            ),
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
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('A new title for the category.'),
            v.metadata({ examples: ['Food'] }),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        apply_to_all: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Apply the created category rule to all transactions.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        apply_to_uncategorised: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Apply the created category rule to all uncategorised transactions.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        payee_matches: v.pipe(
          v.string(),
          v.description('The keyword/s to match the transaction payees.'),
          v.metadata({ examples: ['Countdown'] }),
        ),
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
      v.object({
        id: v.string(),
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
    .output(v.array(TransactionSchema)),
  getCurrencies: oc
    .route({
      method: 'GET',
      path: '/currencies',
      tags: ['Currencies'],
      summary: 'List currencies',
      description: 'Lists currencies supported by PocketSmith.',
      successDescription: 'Success',
    })
    .output(v.array(CurrencySchema)),
  getCurrenciesId: oc
    .route({
      method: 'GET',
      path: '/currencies/{id}',
      tags: ['Currencies'],
      summary: 'Get currency',
      description: 'Gets a particular currency by its ID.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            ),
            v.metadata({ examples: [11.5] }),
          ),
        ),
        behaviour: v.pipe(
          v.picklist(['one', 'forward', 'all']),
          v.description(
            'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
          ),
          v.metadata({ examples: ['all'] }),
        ),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description('A note for the event.'),
            v.metadata({ examples: ['Need more beer.'] }),
          ),
        ),
        repeat_interval: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The repeat interval of the event.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        repeat_type: v.optional(
          v.pipe(
            v.picklist([
              'once',
              'daily',
              'weekly',
              'fortnightly',
              'monthly',
              'yearly',
              'each weekday',
            ]),
            v.description('The repeat type of the event.'),
            v.metadata({ examples: ['weekly'] }),
          ),
        ),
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
    .input(v.object({ id: v.string(), behaviour: v.picklist(['one', 'forward', 'all']) })),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        currency_code: v.optional(
          v.pipe(
            v.string(),
            v.description('A new currency code for the institution.'),
            v.metadata({ examples: ['NZD'] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('A new title for the institution.'),
            v.metadata({ examples: ['Bank of Foo'] }),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        merge_into_institution_id: v.optional(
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
    .output(v.array(AccountSchema)),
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
    .output(v.array(EventSchema)),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount: v.pipe(
          v.number(),
          v.description(
            'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
          ),
          v.metadata({ examples: [11.5] }),
        ),
        category_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The unique identifier of the category for the event.'),
          v.metadata({ examples: [42] }),
        ),
        date: v.pipe(
          v.string(),
          v.description('The starting date of the event.'),
          v.metadata({ examples: ['2020-10-27'] }),
        ),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description('A note for the event.'),
            v.metadata({ examples: ['New beers for sampling over the weekends.'] }),
          ),
        ),
        repeat_interval: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 1),
            v.description('The repeat interval of the event.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        repeat_type: v.pipe(
          v.picklist([
            'once',
            'daily',
            'weekly',
            'fortnightly',
            'monthly',
            'yearly',
            'each weekday',
          ]),
          v.description('The repeat type of the event.'),
          v.metadata({ examples: ['weekly'] }),
        ),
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
    .output(v.array(TimeZoneSchema)),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        institution_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The unique identifier of a new institution for the transaction account.',
            ),
            v.metadata({ examples: [42] }),
          ),
        ),
        starting_balance: v.optional(
          v.pipe(
            v.number(),
            v.description('The starting balance amount of the transaction account.'),
            v.metadata({ examples: [3547.45] }),
          ),
        ),
        starting_balance_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The starting balance date of the transaction account.'),
            v.metadata({ examples: ['2015-03-15'] }),
          ),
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
    .output(v.array(TransactionSchema)),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount: v.pipe(
          v.number(),
          v.description(
            'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
          ),
          v.metadata({ examples: [11.5] }),
        ),
        category_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of a category for the transaction.'),
            v.metadata({ examples: [42] }),
          ),
        ),
        cheque_number: v.optional(
          v.pipe(v.string(), v.description('A cheque number for the transaction.')),
        ),
        date: v.pipe(
          v.string(),
          v.description('The date when the transaction occurred.'),
          v.metadata({ examples: ['2018-02-27'] }),
        ),
        is_transfer: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the transaction should be indicated as a transfer.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description('A set of comma-separated labels for the transaction.'),
            v.metadata({ examples: ['lunch,mexican'] }),
          ),
        ),
        memo: v.optional(v.pipe(v.string(), v.description('A memo for the transaction.'))),
        needs_review: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the transaction needs to be reviewed or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description('A note for the transaction.'),
            v.metadata({ examples: ['I really enjoyed the loaded corn chips'] }),
          ),
        ),
        payee: v.pipe(
          v.string(),
          v.description('The payee/merchant of the transaction.'),
          v.metadata({ examples: ['Tex Otago'] }),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('A new amount for the transaction.'),
            v.metadata({ examples: [225] }),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of a new category for the transaction.'),
            v.metadata({ examples: [42] }),
          ),
        ),
        cheque_number: v.optional(
          v.pipe(
            v.string(),
            v.description('A new cheque number for the transaction.'),
            v.metadata({ examples: ['503113643691'] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.description('A new date for the transaction.'),
            v.metadata({ examples: ['2018-02-27'] }),
          ),
        ),
        is_transfer: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the transaction is a transfer or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description('A new comma-separated set of labels for the transaction.'),
            v.metadata({ examples: ['foo,bar,baz'] }),
          ),
        ),
        memo: v.optional(
          v.pipe(
            v.string(),
            v.description('A new memo for the transaction.'),
            v.metadata({ examples: ['Rent'] }),
          ),
        ),
        needs_review: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the transaction needs to be reviewed or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        note: v.optional(v.pipe(v.string(), v.description('A new note for the transaction.'))),
        payee: v.optional(
          v.pipe(
            v.string(),
            v.description('A new payee for the transaction.'),
            v.metadata({ examples: ['Bill'] }),
          ),
        ),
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
    .output(v.array(AttachmentSchema)),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The unique identifier of the attachment.'),
            v.metadata({ examples: [1438154] }),
          ),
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
      v.object({
        transaction_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(v.array(AccountSchema)),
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
    .output(v.array(AccountSchema)),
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
    .output(v.array(AttachmentSchema)),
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
    .output(v.array(BudgetAnalysisPackageSchema)),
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
    .output(v.array(BudgetAnalysisPackageSchema)),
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
    .output(v.array(CategorySchema)),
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
    .output(v.array(CategoryRuleSchema)),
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
    .output(v.array(EventSchema)),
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
    .output(v.array(InstitutionSchema)),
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
    .output(v.array(v.string())),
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
    .output(v.array(SavedSearchSchema)),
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
    .output(v.array(TransactionAccountSchema)),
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
    .output(v.array(TransactionSchema)),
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
    .output(v.array(BudgetAnalysisPackageSchema)),
}
