import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        currency_code: z
          .string()
          .meta({ description: 'A new currency code for the account.', examples: ['NZD'] })
          .exactOptional(),
        is_net_worth: z
          .boolean()
          .meta({ description: 'Whether the account is a net worth account.', examples: [false] })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'A new title for the account.', examples: ['Savings'] })
          .exactOptional(),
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
          .meta({ description: 'The type of the account.', examples: ['bank'] })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['debit', 'credit']).exactOptional(),
        needs_review: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        title: z
          .string()
          .meta({
            description:
              'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
            examples: ['Invoice for taxi'],
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        colour: z
          .string()
          .meta({
            description: 'A new CSS-style hex colour for the category.',
            examples: ['#e0e7ff'],
          })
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
            description:
              'The unique identifier of a parent category for the category, making this category a child of that category.',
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
        title: z
          .string()
          .meta({ description: 'A new title for the category.', examples: ['Food'] })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        apply_to_all: z
          .boolean()
          .meta({
            description: 'Apply the created category rule to all transactions.',
            examples: [false],
          })
          .exactOptional(),
        apply_to_uncategorised: z
          .boolean()
          .meta({
            description: 'Apply the created category rule to all uncategorised transactions.',
            examples: [true],
          })
          .exactOptional(),
        payee_matches: z
          .string()
          .meta({
            description: 'The keyword/s to match the transaction payees.',
            examples: ['Countdown'],
          }),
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
      z.object({
        id: z.string(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        updated_since: z.string().exactOptional(),
        uncategorised: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['debit', 'credit']).exactOptional(),
        needs_review: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema)),
  getCurrencies: oc
    .route({
      method: 'GET',
      path: '/currencies',
      tags: ['Currencies'],
      summary: 'List currencies',
      description: 'Lists currencies supported by PocketSmith.',
      successDescription: 'Success',
    })
    .output(z.array(CurrencySchema)),
  getCurrenciesId: oc
    .route({
      method: 'GET',
      path: '/currencies/{id}',
      tags: ['Currencies'],
      summary: 'Get currency',
      description: 'Gets a particular currency by its ID.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        id: z.string(),
        amount: z
          .number()
          .meta({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          })
          .exactOptional(),
        behaviour: z
          .enum(['one', 'forward', 'all'])
          .meta({
            description:
              'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
            examples: ['all'],
          }),
        note: z
          .string()
          .meta({ description: 'A note for the event.', examples: ['Need more beer.'] })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({ description: 'The repeat interval of the event.', examples: [1] })
          .exactOptional(),
        repeat_type: z
          .enum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'])
          .meta({ description: 'The repeat type of the event.', examples: ['weekly'] })
          .exactOptional(),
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
    .input(z.object({ id: z.string(), behaviour: z.enum(['one', 'forward', 'all']) })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        currency_code: z
          .string()
          .meta({ description: 'A new currency code for the institution.', examples: ['NZD'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'A new title for the institution.', examples: ['Bank of Foo'] })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        merge_into_institution_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(AccountSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        start_date: z.string(),
        end_date: z.string(),
      }),
    )
    .output(z.array(EventSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        amount: z
          .number()
          .meta({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          }),
        category_id: z
          .int()
          .meta({
            description: 'The unique identifier of the category for the event.',
            examples: [42],
          }),
        date: z
          .string()
          .meta({ description: 'The starting date of the event.', examples: ['2020-10-27'] }),
        note: z
          .string()
          .meta({
            description: 'A note for the event.',
            examples: ['New beers for sampling over the weekends.'],
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .default(1)
          .meta({ description: 'The repeat interval of the event.', examples: [1] })
          .exactOptional(),
        repeat_type: z
          .enum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'])
          .meta({ description: 'The repeat type of the event.', examples: ['weekly'] }),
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
    .output(z.array(TimeZoneSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        institution_id: z
          .int()
          .meta({
            description: 'The unique identifier of a new institution for the transaction account.',
            examples: [42],
          })
          .exactOptional(),
        starting_balance: z
          .number()
          .meta({
            description: 'The starting balance amount of the transaction account.',
            examples: [3547.45],
          })
          .exactOptional(),
        starting_balance_date: z
          .string()
          .meta({
            description: 'The starting balance date of the transaction account.',
            examples: ['2015-03-15'],
          })
          .exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['debit', 'credit']).exactOptional(),
        needs_review: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        amount: z
          .number()
          .meta({
            description:
              'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          }),
        category_id: z
          .int()
          .meta({
            description: 'The unique identifier of a category for the transaction.',
            examples: [42],
          })
          .exactOptional(),
        cheque_number: z
          .string()
          .meta({ description: 'A cheque number for the transaction.' })
          .exactOptional(),
        date: z
          .string()
          .meta({
            description: 'The date when the transaction occurred.',
            examples: ['2018-02-27'],
          }),
        is_transfer: z
          .boolean()
          .meta({
            description: 'Whether the transaction should be indicated as a transfer.',
            examples: [false],
          })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description: 'A set of comma-separated labels for the transaction.',
            examples: ['lunch,mexican'],
          })
          .exactOptional(),
        memo: z.string().meta({ description: 'A memo for the transaction.' }).exactOptional(),
        needs_review: z
          .boolean()
          .meta({
            description: 'Whether the transaction needs to be reviewed or not.',
            examples: [false],
          })
          .exactOptional(),
        note: z
          .string()
          .meta({
            description: 'A note for the transaction.',
            examples: ['I really enjoyed the loaded corn chips'],
          })
          .exactOptional(),
        payee: z
          .string()
          .meta({ description: 'The payee/merchant of the transaction.', examples: ['Tex Otago'] }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        amount: z
          .number()
          .meta({ description: 'A new amount for the transaction.', examples: [225] })
          .exactOptional(),
        category_id: z
          .int()
          .meta({
            description: 'The unique identifier of a new category for the transaction.',
            examples: [42],
          })
          .exactOptional(),
        cheque_number: z
          .string()
          .meta({
            description: 'A new cheque number for the transaction.',
            examples: ['503113643691'],
          })
          .exactOptional(),
        date: z
          .string()
          .meta({ description: 'A new date for the transaction.', examples: ['2018-02-27'] })
          .exactOptional(),
        is_transfer: z
          .boolean()
          .meta({ description: 'Whether the transaction is a transfer or not.', examples: [false] })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description: 'A new comma-separated set of labels for the transaction.',
            examples: ['foo,bar,baz'],
          })
          .exactOptional(),
        memo: z
          .string()
          .meta({ description: 'A new memo for the transaction.', examples: ['Rent'] })
          .exactOptional(),
        needs_review: z
          .boolean()
          .meta({
            description: 'Whether the transaction needs to be reviewed or not.',
            examples: [false],
          })
          .exactOptional(),
        note: z.string().meta({ description: 'A new note for the transaction.' }).exactOptional(),
        payee: z
          .string()
          .meta({ description: 'A new payee for the transaction.', examples: ['Bill'] })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(AttachmentSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attachment_id: z
          .int()
          .meta({ description: 'The unique identifier of the attachment.', examples: [1438154] })
          .exactOptional(),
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
      z.object({
        transaction_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attachment_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(AccountSchema)),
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
    .output(z.array(AccountSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        unassigned: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AttachmentSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        roll_up: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(BudgetAnalysisPackageSchema)),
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
    .output(z.array(BudgetAnalysisPackageSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(CategorySchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(CategoryRuleSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        start_date: z.string(),
        end_date: z.string(),
      }),
    )
    .output(z.array(EventSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(InstitutionSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(z.string())),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(SavedSearchSchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(TransactionAccountSchema)),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['debit', 'credit']).exactOptional(),
        needs_review: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema)),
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
    .output(z.array(BudgetAnalysisPackageSchema)),
}
