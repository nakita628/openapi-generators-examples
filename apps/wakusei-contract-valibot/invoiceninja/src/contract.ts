import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActivitySchema,
  BTRulesSchema,
  BankIntegrationSchema,
  BankTransactionRuleSchema,
  BankTransactionSchema,
  ChartDateRequestSchema,
  ChartForecastRequestSchema,
  ClientContactRequestSchema,
  ClientGatewayTokenSchema,
  ClientSchema,
  ClientSettingsSchema,
  CompanyGatewaySchema,
  CompanyLedgerSchema,
  CompanySchema,
  CompanyTokenSchema,
  CompanyUserRefSchema,
  CompanyUserSchema,
  CountryTypeSchema,
  CreditInvitationRequestSchema,
  CreditPaymentableSchema,
  CreditSchema,
  DesignDefaultRequestSchema,
  DesignSchema,
  DocumentBulkRequestSchema,
  DocumentSchema,
  EntityEmailHistoryRequestSchema,
  ExpenseCategorySchema,
  ExpenseSchema,
  FeesAndLimitsSchema,
  GatewaySchema,
  GenericReportSchemaSchema,
  GroupSettingSchema,
  InvoiceInvitationRequestSchema,
  InvoiceItemSchema,
  InvoicePaymentableSchema,
  InvoiceSchema,
  LocationSchema,
  MetaSchema,
  PaymentSchema,
  PaymentTermSchema,
  PaymentTypeSchema,
  PaymentableSchema,
  ProductSchema,
  ProjectSchema,
  PurchaseOrderSchema,
  QuoteSchema,
  RecurringExpenseSchema,
  RecurringInvoiceSchema,
  RecurringQuoteSchema,
  SubscriptionSchema,
  SystemLogSchema,
  TagAssignmentSchema,
  TagRequestSchema,
  TagSchema,
  TaskSchedulerSchema,
  TaskSchedulerSchemaSchema,
  TaskSchema,
  TaskStatusSchema,
  TaxRateRequestSchema,
  TaxRateSchema,
  UserSchema,
  VendorSchema,
  WebhookSchema,
} from './components'

export const contract = {
  postApiV1Login: oc
    .route({
      method: 'POST',
      path: '/api/v1/login',
      tags: ['auth'],
      summary: 'Login',
      successDescription: 'Returns the company user object',
    })
    .input(
      v.object({
        include: v.optional(v.string()),
        include_static: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
        ),
        clear_cache: v.optional(v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] }))),
        email: v.pipe(
          v.string(),
          v.description('The users email address.'),
          v.metadata({ examples: ['demo@invoiceninja.com'] }),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user password. Optional when performing passkey passwordless login.',
            ),
            v.metadata({ examples: ['Password0'] }),
          ),
        ),
        one_time_password: v.optional(
          v.pipe(
            v.string(),
            v.description('The one time password if 2FA is enabled'),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        passkey_challenge_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Challenge token returned by passkey login options or second-factor challenge.',
            ),
            v.metadata({ examples: ['f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a'] }),
          ),
        ),
        passkey_authentication: v.optional(
          v.pipe(v.any(), v.description('WebAuthn assertion payload.')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CompanyUserSchema), meta: MetaSchema }))),
  getApiV1Activities: oc
    .route({
      method: 'GET',
      path: '/api/v1/activities',
      tags: ['activities'],
      summary: 'Returns a list of activities',
      description: 'Lists all activities related to this company',
      successDescription: 'Returns the list of activities',
    })
    .input(
      v.object({
        include: v.optional(v.string()),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ActivitySchema), meta: MetaSchema }))),
  getApiV1ActivitiesDownloadEntityActivityId: oc
    .route({
      method: 'GET',
      path: '/api/v1/activities/download_entity/{activity_id}',
      tags: ['activities'],
      summary: 'Returns a PDF for the given activity',
      description: 'Returns a PDF for the given activity',
      successDescription: 'PDF File',
    })
    .input(v.object({ activity_id: v.string(), include: v.optional(v.string()) })),
  postApiV1ActivitiesEntity: oc
    .route({
      method: 'POST',
      path: '/api/v1/activities/entity',
      tags: ['activities'],
      summary: 'Entity activity',
      description: 'Returns activity for a given entity',
      successDescription: 'Entity activity response',
    })
    .input(v.object({}))
    .output(
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                user: v.any(),
                invoice: v.any(),
                client: v.any(),
                activity_type_id: v.pipe(v.number(), v.integer()),
                id: v.string(),
                hashed_id: v.string(),
                notes: v.string(),
                created_at: v.pipe(v.number(), v.integer()),
                ip: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
  postApiV1ActivitiesNotes: oc
    .route({
      method: 'POST',
      path: '/api/v1/activities/notes',
      tags: ['activities'],
      summary: 'Activity note',
      description: 'Creates or updates an activity note',
      successDescription: 'Activity note response',
    })
    .input(v.object({}))
    .output(v.partial(v.object({ data: ActivitySchema }))),
  postApiV1PasskeysLoginOptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/passkeys/login/options',
      tags: ['auth'],
      summary: 'Passkey login options',
      successDescription: 'Returns passkey authentication options and challenge token',
    })
    .input(
      v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['demo@invoiceninja.com'] })) }),
    ),
  getApiV1SettingsPasskeys: oc.route({
    method: 'GET',
    path: '/api/v1/settings/passkeys',
    tags: ['auth'],
    summary: 'List passkeys',
    successDescription: 'Returns passkeys for the current user',
  }),
  postApiV1SettingsPasskeys: oc
    .route({
      method: 'POST',
      path: '/api/v1/settings/passkeys',
      tags: ['auth'],
      summary: 'Create passkey',
      successDescription: 'Passkey added',
    })
    .input(
      v.object({ challenge_token: v.string(), credential: v.any(), name: v.optional(v.string()) }),
    ),
  postApiV1SettingsPasskeysOptions: oc.route({
    method: 'POST',
    path: '/api/v1/settings/passkeys/options',
    tags: ['auth'],
    summary: 'Passkey registration options',
    successDescription: 'Returns passkey registration options and challenge token',
  }),
  deleteApiV1SettingsPasskeysPasskey: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/settings/passkeys/{passkey}',
      tags: ['auth'],
      summary: 'Delete passkey',
      successDescription: 'Passkey removed',
    })
    .input(v.object({ passkey: v.string() })),
  postApiV1Refresh: oc
    .route({
      method: 'POST',
      path: '/api/v1/refresh',
      tags: ['refresh'],
      summary: 'Refresh data by timestamp',
      description:
        'Refreshes the dataset.  \n\nThis endpoint can be used if you only need to access the most recent data from a certain point in time. For example, if you only want to retrieve The\nmost recent data from the last time you accessed the system, you would pass the query parameter ?updated_at=1676173763. (unix timestamp)\n',
      successDescription: 'The Company User response',
    })
    .input(
      v.object({
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        include_static: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
        ),
        clear_cache: v.optional(v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] }))),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CompanyUserSchema), meta: MetaSchema }))),
  postApiV1YodleeRefresh: oc
    .route({
      method: 'POST',
      path: '/api/v1/yodlee/refresh',
      tags: ['yodlee'],
      summary: 'Yodlee Webhook',
      description:
        'Webhook endpoint for Yodlee. Used to notify the system that a data point can be updated.',
    })
    .output(CreditSchema),
  getApiV1BankIntegrations: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_integrations',
      tags: ['bank_integrations'],
      summary: 'Returns a list of Bank Integrations',
      description: 'Lists all bank integrations',
      successDescription: 'A list of bank integrations',
    })
    .input(
      v.object({
        include: v.optional(v.string()),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        rows: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['id|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(BankIntegrationSchema), meta: MetaSchema }))),
  postApiV1BankIntegrations: oc
    .route({
      method: 'POST',
      path: '/api/v1/bank_integrations',
      tags: ['bank_integrations'],
      summary: 'Adds a bank_integration',
      description: 'Adds an bank_integration to a company',
      successDescription: 'Returns the saved bank_integration object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The bank integration hashed id'),
            v.metadata({ examples: ['AS3df3A'], readOnly: true }),
          ),
        ),
        bank_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The bank account id'),
            v.metadata({ examples: [1233434] }),
          ),
        ),
        bank_account_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the account'),
            v.metadata({ examples: ['My Checking Acc'] }),
          ),
        ),
        bank_account_number: v.optional(
          v.pipe(
            v.string(),
            v.description('The account number'),
            v.metadata({ examples: ['111 234 2332'] }),
          ),
        ),
        bank_account_status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the bank account'),
            v.metadata({ examples: ['ACTIVE'] }),
          ),
        ),
        bank_account_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of account'),
            v.metadata({ examples: ['CREDITCARD'] }),
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.number(),
            v.description('The current bank balance if available'),
            v.metadata({ examples: [1000000] }),
          ),
        ),
        currency: v.optional(
          v.pipe(v.string(), v.description('iso_3166_3 code'), v.metadata({ examples: ['USD'] })),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        auto_sync: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the bank integration was created, as a Unix timestamp in seconds'),
          ),
        ),
        disabled_upstream: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the bank connection was disabled by the provider and needs to be reconnected',
            ),
          ),
        ),
        from_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
            ),
          ),
        ),
        integration_type: v.optional(
          v.pipe(v.string(), v.description('The integration provider, YODLEE or NORDIGEN')),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the bank integration has been deleted')),
        ),
        nickname: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
            ),
          ),
        ),
        nordigen_institution_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
            ),
          ),
        ),
        provider_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The Yodlee provider account id the integration was created from, 0 when not set',
            ),
          ),
        ),
        provider_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the bank as reported by the bank data provider, an empty string when not set',
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank integration was last changed, as a Unix timestamp in seconds',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema }))),
  getApiV1BankIntegrationsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_integrations/{id}',
      tags: ['bank_integrations'],
      summary: 'Shows a bank_integration',
      description: 'Displays a bank_integration by id',
      successDescription: 'Returns the bank_integration object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema }))),
  putApiV1BankIntegrationsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/bank_integrations/{id}',
      tags: ['bank_integrations'],
      summary: 'Updates a bank_integration',
      description: 'Handles the updating of a bank_integration by id',
      successDescription: 'Returns the bank_integration object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        bank_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The bank account id'),
            v.metadata({ examples: [1233434] }),
          ),
        ),
        bank_account_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the account'),
            v.metadata({ examples: ['My Checking Acc'] }),
          ),
        ),
        bank_account_number: v.optional(
          v.pipe(
            v.string(),
            v.description('The account number'),
            v.metadata({ examples: ['111 234 2332'] }),
          ),
        ),
        bank_account_status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status of the bank account'),
            v.metadata({ examples: ['ACTIVE'] }),
          ),
        ),
        bank_account_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of account'),
            v.metadata({ examples: ['CREDITCARD'] }),
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.number(),
            v.description('The current bank balance if available'),
            v.metadata({ examples: [1000000] }),
          ),
        ),
        currency: v.optional(
          v.pipe(v.string(), v.description('iso_3166_3 code'), v.metadata({ examples: ['USD'] })),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        auto_sync: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the bank integration was created, as a Unix timestamp in seconds'),
          ),
        ),
        disabled_upstream: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the bank connection was disabled by the provider and needs to be reconnected',
            ),
          ),
        ),
        from_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
            ),
          ),
        ),
        integration_type: v.optional(
          v.pipe(v.string(), v.description('The integration provider, YODLEE or NORDIGEN')),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the bank integration has been deleted')),
        ),
        nickname: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
            ),
          ),
        ),
        nordigen_institution_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
            ),
          ),
        ),
        provider_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The Yodlee provider account id the integration was created from, 0 when not set',
            ),
          ),
        ),
        provider_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the bank as reported by the bank data provider, an empty string when not set',
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank integration was last changed, as a Unix timestamp in seconds',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema }))),
  deleteApiV1BankIntegrationsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/bank_integrations/{id}',
      tags: ['bank_integrations'],
      summary: 'Deletes a bank_integration',
      description: 'Handles the deletion of a bank_integration by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema }))),
  getApiV1BankIntegrationsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_integrations/{id}/edit',
      tags: ['bank_integrations'],
      summary: 'Shows a bank_integration for editing',
      description: 'Displays a bank_integration by id',
      successDescription: 'Returns the bank_integration object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema }))),
  getApiV1BankIntegrationsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_integrations/create',
      tags: ['bank_integrations'],
      summary: 'Gets a new blank bank_integration object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank bank_integration object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema }))),
  postApiV1BankIntegrationsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/bank_integrations/bulk',
      tags: ['bank_integrations'],
      summary: 'Performs bulk actions on an array of bank_integrations',
      successDescription: 'The Bulk Action response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(BankIntegrationSchema) }))),
  postApiV1BankIntegrationsRefreshAccounts: oc
    .route({
      method: 'POST',
      path: '/api/v1/bank_integrations/refresh_accounts',
      tags: ['bank_integrations'],
      summary: 'Gets the list of accounts from the remote server',
      description: 'Adds an bank_integration to a company',
      successDescription: 'Returns the saved bank_integration object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(BankIntegrationSchema),
  postApiV1BankIntegrationsRemoveAccountAccId: oc
    .route({
      method: 'POST',
      path: '/api/v1/bank_integrations/remove_account/{acc_id}',
      tags: ['bank_integrations'],
      summary: 'Removes an account from the integration',
      description: 'Removes an account from the integration',
      successDescription: 'Returns the bank_integration object',
    })
    .input(
      v.object({
        acc_id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(BankIntegrationSchema),
  postApiV1BankIntegrationsGetTransactionsAccId: oc
    .route({
      method: 'POST',
      path: '/api/v1/bank_integrations/get_transactions/{acc_id}',
      tags: ['bank_integrations'],
      summary: 'Retrieve transactions for a account',
      description: 'Retrieve transactions for a account',
      successDescription: 'Retrieve transactions for a account',
    })
    .input(
      v.object({
        acc_id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(BankIntegrationSchema),
  getApiV1BankTransactions: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_transactions',
      tags: ['bank_transactions'],
      summary: 'Gets a list of bank_transactions',
      description: 'Lists all bank integrations',
      successDescription: 'A list of bank integrations',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        rows: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['date|desc', 'amount|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(BankTransactionSchema), meta: MetaSchema }))),
  postApiV1BankTransactions: oc
    .route({
      method: 'POST',
      path: '/api/v1/bank_transactions',
      tags: ['bank_transactions'],
      summary: 'Adds a bank_transaction',
      description: 'Adds an bank_transaction to a company',
      successDescription: 'Returns the saved bank_transaction object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The bank integration hashed id'),
            v.metadata({ examples: ['AS3df3A'], readOnly: true }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        transaction_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the transaction rule'),
            v.metadata({ examples: [343434] }),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('The transaction amount'),
            v.metadata({ examples: [10] }),
          ),
        ),
        currency_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency ID of the currency'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        account_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The account type'),
            v.metadata({ examples: ['creditCard'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the transaction'),
            v.metadata({ examples: ['Potato purchases for kevin'] }),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The category id'),
            v.metadata({ examples: [1] }),
          ),
        ),
        category_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The category description'),
            v.metadata({ examples: ['Expenses'] }),
          ),
        ),
        base_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Either CREDIT or DEBIT'),
            v.metadata({ examples: ['CREDIT'] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.description('The date of the transaction'),
            v.metadata({ examples: ['2022-09-01'] }),
          ),
        ),
        bank_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID number of the bank account'),
            v.metadata({ examples: [1] }),
          ),
        ),
        tags: v.optional(
          v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
        ),
        bank_integration_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hashed id of the bank account (bank integration) the transaction was imported from',
            ),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        ninja_category_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the mapped Invoice Ninja expense category'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        status_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The bank transaction status id'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        participant: v.optional(
          v.pipe(
            v.string(),
            v.description('The counterparty account identifier from the bank feed'),
            v.metadata({ examples: ['DE89370400440532013000'] }),
          ),
        ),
        participant_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The counterparty name from the bank feed'),
            v.metadata({ examples: ['ACME Supplies'] }),
          ),
        ),
        invoice_ids: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated hashed invoice ids matched to this transaction'),
            v.metadata({ examples: ['JxboYBLegw,JxboYBLeXX'] }),
          ),
        ),
        expense_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed expense id created from this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        payment_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed payment id matched to this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed vendor id matched to this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        bank_transaction_rule_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the rule that matched this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the bank transaction is deleted'),
            v.metadata({ examples: [false] }),
          ),
        ),
        nordigen_transaction_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The upstream Nordigen/GoCardless transaction id'),
            v.metadata({ examples: ['20220101-abc123'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the bank transaction was created, as a Unix timestamp in seconds'),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction was last changed, as a Unix timestamp in seconds',
            ),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema }))),
  getApiV1BankTransactionsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_transactions/{id}',
      tags: ['bank_transactions'],
      summary: 'Shows a bank_transaction',
      description: 'Displays a bank_transaction by id',
      successDescription: 'Returns the bank_transaction object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema }))),
  putApiV1BankTransactionsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/bank_transactions/{id}',
      tags: ['bank_transactions'],
      summary: 'Updates a bank_transaction',
      description: 'Handles the updating of a bank_transaction by id',
      successDescription: 'Returns the bank_transaction object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        transaction_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the transaction rule'),
            v.metadata({ examples: [343434] }),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('The transaction amount'),
            v.metadata({ examples: [10] }),
          ),
        ),
        currency_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency ID of the currency'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        account_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The account type'),
            v.metadata({ examples: ['creditCard'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the transaction'),
            v.metadata({ examples: ['Potato purchases for kevin'] }),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The category id'),
            v.metadata({ examples: [1] }),
          ),
        ),
        category_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The category description'),
            v.metadata({ examples: ['Expenses'] }),
          ),
        ),
        base_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Either CREDIT or DEBIT'),
            v.metadata({ examples: ['CREDIT'] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.description('The date of the transaction'),
            v.metadata({ examples: ['2022-09-01'] }),
          ),
        ),
        bank_account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID number of the bank account'),
            v.metadata({ examples: [1] }),
          ),
        ),
        tags: v.optional(
          v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
        ),
        bank_integration_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hashed id of the bank account (bank integration) the transaction was imported from',
            ),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        ninja_category_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the mapped Invoice Ninja expense category'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        status_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The bank transaction status id'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        participant: v.optional(
          v.pipe(
            v.string(),
            v.description('The counterparty account identifier from the bank feed'),
            v.metadata({ examples: ['DE89370400440532013000'] }),
          ),
        ),
        participant_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The counterparty name from the bank feed'),
            v.metadata({ examples: ['ACME Supplies'] }),
          ),
        ),
        invoice_ids: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated hashed invoice ids matched to this transaction'),
            v.metadata({ examples: ['JxboYBLegw,JxboYBLeXX'] }),
          ),
        ),
        expense_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed expense id created from this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        payment_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed payment id matched to this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed vendor id matched to this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        bank_transaction_rule_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the rule that matched this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the bank transaction is deleted'),
            v.metadata({ examples: [false] }),
          ),
        ),
        nordigen_transaction_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The upstream Nordigen/GoCardless transaction id'),
            v.metadata({ examples: ['20220101-abc123'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the bank transaction was created, as a Unix timestamp in seconds'),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction was last changed, as a Unix timestamp in seconds',
            ),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema }))),
  deleteApiV1BankTransactionsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/bank_transactions/{id}',
      tags: ['bank_transactions'],
      summary: 'Deletes a bank_transaction',
      description: 'Handles the deletion of a bank_transaction by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema }))),
  getApiV1BankTransactionsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_transactions/{id}/edit',
      tags: ['bank_transactions'],
      summary: 'Shows a bank_transaction for editing',
      description: 'Displays a bank_transaction by id',
      successDescription: 'Returns the bank_transaction object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema }))),
  getApiV1BankTransactionsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_transactions/create',
      tags: ['bank_transactions'],
      summary: 'Gets a new blank bank_transaction object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank bank_transaction object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema }))),
  postApiV1BankTransactionsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/bank_transactions/bulk',
      tags: ['bank_transactions'],
      summary: 'Bulk actions',
      successDescription: 'The Bulk Action response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(BankTransactionSchema) }))),
  postApiV1BankTransactionsMatch: oc
    .route({
      method: 'POST',
      path: '/api/v1/bank_transactions/match',
      tags: ['bank_transactions'],
      summary: 'Match transactions',
      description:
        'Matching invoices or a payment to a bank transactions.\n\nThe API expects the id of the transaction along with either a comma separated list of invoice ids OR the payment id to associate the transaction to.\n\nExample for matching a transaction to two invoices:\n\n{"transactions":[{"id":"olejRl5ejN","invoice_ids":"JxboYBLegw,JxboYBLeXX"}]}\n\nExample for matching a transaction and a paymente:\n\n{"transactions":[{"id":"olejRl5ejN","payment_id":"JxboYBLeXf"}]}\n\nMatching expenses.\n\nYou can match an existing expense within Invoice Ninja - or - create a new expense using the following:\n\n{"transactions":[{"id":"open5pld7A","vendor_id":"gl9avJnaG1","ninja_category_id":""}]}\n\nTo match to an existing expense:\n\n{"transactions":[{"id":"Jxbo2qKagw","expense_id":"7N1aMM1aWm"}]}\n',
      successDescription: 'The Bulk Action response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        transactions: v.array(
          v.object({
            id: v.pipe(v.string(), v.description('The hashed id of the bank transaction')),
            invoice_ids: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Comma separated hashed invoice ids to pay with a credit transaction',
                ),
              ),
            ),
            payment_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The hashed id of an existing payment to link'),
              ),
            ),
            expense_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Comma separated hashed ids of existing expenses to link to a debit transaction',
                ),
              ),
            ),
            vendor_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The hashed vendor id for the expense created from a debit transaction',
                ),
              ),
            ),
            ninja_category_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The hashed expense category id for the created expense'),
              ),
            ),
            client_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The hashed client id for the created expense'),
              ),
            ),
            project_id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The hashed project id for the created expense'),
              ),
            ),
            should_be_invoiced: v.optional(
              v.pipe(v.boolean(), v.description('Whether the created expense should be invoiced')),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(BankTransactionSchema), meta: MetaSchema }))),
  getApiV1BankTransactionRules: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_transaction_rules',
      tags: ['bank_transaction_rules'],
      summary: 'Gets a list of bank_transaction_rules',
      description: 'Lists all bank transaction rules',
      successDescription: 'A list of bank integrations',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        rows: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['id|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(BankTransactionRuleSchema), meta: MetaSchema }))),
  postApiV1BankTransactionRules: oc
    .route({
      method: 'POST',
      path: '/api/v1/bank_transaction_rules',
      tags: ['bank_transaction_rules'],
      summary: 'Adds a bank_transaction rule',
      description: 'Adds an bank_transaction to a company',
      successDescription: 'Returns the saved bank_transaction rule object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The bank transaction rules hashed id'),
            v.metadata({ examples: ['AS3df3A'], readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the transaction'),
            v.metadata({ examples: ['Rule 1'] }),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.array(BTRulesSchema),
            v.description('A mapped collection of the sub rules for the BankTransactionRule'),
          ),
        ),
        auto_convert: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flags whether the rule converts the transaction automatically'),
            v.metadata({ examples: [true] }),
          ),
        ),
        matches_on_all: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flags whether all subrules are required for the match'),
            v.metadata({ examples: [true] }),
          ),
        ),
        applies_to: v.optional(
          v.pipe(
            v.string(),
            v.description('Flags whether the rule applies to a CREDIT or DEBIT'),
            v.metadata({ examples: ['CREDIT'] }),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The vendor hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The category hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction rule was created, as a Unix timestamp in seconds',
            ),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the bank transaction rule has been deleted')),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema }))),
  getApiV1BankTransactionRulesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_transaction_rules/{id}',
      tags: ['bank_transaction_rules'],
      summary: 'Shows a bank_transaction',
      description: 'Displays a bank_transaction by id',
      successDescription: 'Returns the bank_transaction rule object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema }))),
  putApiV1BankTransactionRulesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/bank_transaction_rules/{id}',
      tags: ['bank_transaction_rules'],
      summary: 'Updates a bank_transaction Rule',
      description: 'Handles the updating of a bank_transaction rule by id',
      successDescription: 'Returns the bank_transaction rule object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the transaction'),
            v.metadata({ examples: ['Rule 1'] }),
          ),
        ),
        rules: v.optional(
          v.pipe(
            v.array(BTRulesSchema),
            v.description('A mapped collection of the sub rules for the BankTransactionRule'),
          ),
        ),
        auto_convert: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flags whether the rule converts the transaction automatically'),
            v.metadata({ examples: [true] }),
          ),
        ),
        matches_on_all: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flags whether all subrules are required for the match'),
            v.metadata({ examples: [true] }),
          ),
        ),
        applies_to: v.optional(
          v.pipe(
            v.string(),
            v.description('Flags whether the rule applies to a CREDIT or DEBIT'),
            v.metadata({ examples: ['CREDIT'] }),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The vendor hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The category hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction rule was created, as a Unix timestamp in seconds',
            ),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the bank transaction rule has been deleted')),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema }))),
  deleteApiV1BankTransactionRulesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/bank_transaction_rules/{id}',
      tags: ['bank_transaction_rules'],
      summary: 'Deletes a bank_transaction rule',
      description: 'Handles the deletion of a bank_transaction rule by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema }))),
  getApiV1BankTransactionRulesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_transaction_rules/{id}/edit',
      tags: ['bank_transaction_rules'],
      summary: 'Shows a bank_transaction for editing',
      description: 'Displays a bank_transaction by id',
      successDescription: 'Returns the bank_transaction rule object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema }))),
  getApiV1BankTransactionRulesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/bank_transaction_rules/create',
      tags: ['bank_transaction_rules'],
      summary: 'Gets a new blank bank_transaction rule object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank bank_transaction rule object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema }))),
  postApiV1BankTransactionRulesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/bank_transaction_rules/bulk',
      tags: ['bank_transaction_rules'],
      summary: 'Performs bulk actions on an array of bank_transaction rules',
      successDescription: 'The Bulk Action response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(BankTransactionRuleSchema) }))),
  postApiV1ChartsTotals: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/totals',
      tags: ['charts'],
      summary: 'Get chart data',
      description: 'Get chart data',
      successDescription: 'json dataset of chart data',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        rows: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.picklist([
              'last7_days',
              'last30_days',
              'last365_days',
              'this_month',
              'last_month',
              'this_quarter',
              'last_quarter',
              'this_year',
              'last_year',
              'all_time',
              'custom',
            ]),
            v.description(
              'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
            ),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2026-01-01'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2026-12-31'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.looseObject({
            currencies: v.record(v.string(), v.string()),
            start_date: v.string(),
            end_date: v.string(),
          }),
        ),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['currencies', 'start_date', 'end_date'].includes(key) ||
              v.safeParse(v.object({}), value).success,
          ),
        ),
      ),
    ),
  postApiV1ChartsTotalsV2: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/totals_v2',
      tags: ['charts'],
      summary: 'Get chart data v2',
      description: 'Get chart data (v2)',
      successDescription: 'json dataset of chart data',
    })
    .input(v.object({}))
    .output(
      v.pipe(
        v.partial(
          v.looseObject({
            currencies: v.record(v.string(), v.string()),
            start_date: v.string(),
            end_date: v.string(),
          }),
        ),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['currencies', 'start_date', 'end_date'].includes(key) ||
              v.safeParse(v.object({}), value).success,
          ),
        ),
      ),
    ),
  postApiV1ChartsChartSummaryV2: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/chart_summary_v2',
      tags: ['charts'],
      summary: 'Get chart summary v2',
      description: 'Get chart summary (v2)',
      successDescription: 'json dataset of chart summary',
    })
    .input(v.object({}))
    .output(
      v.pipe(
        v.partial(v.looseObject({ start_date: v.string(), end_date: v.string() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['start_date', 'end_date'].includes(key) || v.safeParse(v.object({}), value).success,
          ),
        ),
      ),
    ),
  postApiV1ChartsCalculatedFields: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/calculated_fields',
      tags: ['charts'],
      summary: 'Get calculated fields',
      description: 'Get chart calculated fields',
      successDescription: 'json dataset of calculated fields',
    })
    .input(v.object({}))
    .output(v.number()),
  getApiV1ClientGatewayTokens: oc
    .route({
      method: 'GET',
      path: '/api/v1/client_gateway_tokens',
      tags: ['client_gateway_tokens'],
      summary: 'List of client payment tokens',
      description:
        'Lists client_gateway_tokens, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the client_gateway_tokens, these are handled by the ClientGatewayTokenFilters class which defines the methods available',
      successDescription: 'A list of client_gateway_tokens',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ClientGatewayTokenSchema), meta: MetaSchema }))),
  postApiV1ClientGatewayTokens: oc
    .route({
      method: 'POST',
      path: '/api/v1/client_gateway_tokens',
      tags: ['client_gateway_tokens'],
      summary: 'Adds a client payment token',
      description: 'Adds a client payment token to a company',
      successDescription: 'Returns the saved client payment token object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema }))),
  getApiV1ClientGatewayTokensId: oc
    .route({
      method: 'GET',
      path: '/api/v1/client_gateway_tokens/{id}',
      tags: ['client_gateway_tokens'],
      summary: 'Shows a client payment token',
      description: 'Displays a client payment token by id',
      successDescription: 'Returns the client payment token object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema }))),
  putApiV1ClientGatewayTokensId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/client_gateway_tokens/{id}',
      tags: ['client_gateway_tokens'],
      summary: 'Updates a client payment token',
      description: 'Handles the updating of a client payment token by id',
      successDescription: 'Returns the client payment token object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema }))),
  deleteApiV1ClientGatewayTokensId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/client_gateway_tokens/{id}',
      tags: ['client_gateway_tokens'],
      summary: 'Deletes a client',
      description: 'Handles the deletion of a client payment token by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema }))),
  getApiV1ClientGatewayTokensIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/client_gateway_tokens/{id}/edit',
      tags: ['client_gateway_tokens'],
      summary: 'Shows a client payment token for editting',
      description: 'Displays a client by id',
      successDescription: 'Returns the client payment token object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema }))),
  getApiV1ClientGatewayTokensCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/client_gateway_tokens/create',
      tags: ['client_gateway_tokens'],
      summary: 'Gets a new blank client payment token object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank client payment token object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema }))),
  getApiV1Companies: oc
    .route({
      method: 'GET',
      path: '/api/v1/companies',
      tags: ['companies'],
      summary: 'Gets a list of companies',
      description:
        'Lists companies, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the companies, these are handled by the CompanyFilters class which defines the methods available',
      successDescription: 'A list of companies',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CompanySchema), meta: MetaSchema }))),
  postApiV1Companies: oc
    .route({
      method: 'POST',
      path: '/api/v1/companies',
      tags: ['companies'],
      summary: 'Adds a company',
      description: 'Adds an company to the system',
      successDescription: 'Returns the company users of the new company',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CompanyUserSchema) }))),
  getApiV1CompaniesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/companies/create',
      tags: ['companies'],
      summary: 'Gets a new blank company object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank company object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema }))),
  getApiV1CompaniesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/companies/{id}',
      tags: ['companies'],
      summary: 'Shows an company',
      description: 'Displays an company by id',
      successDescription: 'Returns the company object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema }))),
  putApiV1CompaniesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/companies/{id}',
      tags: ['companies'],
      summary: 'Updates an company',
      description: 'Handles the updating of an company by id',
      successDescription: 'Returns the company object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema }))),
  deleteApiV1CompaniesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/companies/{id}',
      tags: ['companies'],
      summary: 'Deletes a company',
      description: 'Handles the deletion of an company by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema }))),
  getApiV1CompaniesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/companies/{id}/edit',
      tags: ['companies'],
      summary: 'Shows an company for editting',
      description: 'Displays an company by id',
      successDescription: 'Returns the company object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema }))),
  postApiV1CompaniesIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/companies/{id}/upload',
      tags: ['companies'],
      summary: 'Uploads a document to a company',
      description: 'Handles the uploading of a document to a company',
      successDescription: 'Returns the client object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema }))),
  postApiV1CompaniesCompanyDefault: oc
    .route({
      method: 'POST',
      path: '/api/v1/companies/{company}/default',
      tags: ['companies'],
      summary: 'Sets the company as the default company.',
      description: 'Sets the company as the default company.',
      successDescription: 'Returns the company object',
    })
    .input(
      v.object({
        company: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema }))),
  postApiV1CompaniesCurrent: oc
    .route({
      method: 'POST',
      path: '/api/v1/companies/current',
      tags: ['companies'],
      summary: 'Returns the current comapny',
      description: 'Returns the current company based on the API token passed in',
      successDescription: 'Returns the company object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema }))),
  getApiV1CompanyGateways: oc
    .route({
      method: 'GET',
      path: '/api/v1/company_gateways',
      tags: ['company_gateways'],
      summary: 'Gets a list of company_gateways',
      description:
        'Lists company_gateways, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the company_gateways, these are handled by the CompanyGatewayFilters class which defines the methods available',
      successDescription: 'A list of company_gateways',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['label|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CompanyGatewaySchema), meta: MetaSchema }))),
  postApiV1CompanyGateways: oc
    .route({
      method: 'POST',
      path: '/api/v1/company_gateways',
      tags: ['company_gateways'],
      summary: 'Adds a CompanyGateway',
      description: 'Adds an CompanyGateway to the system',
      successDescription: 'Returns the saved CompanyGateway object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the company gateway'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
        ),
        gateway_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The gateway key (hash)'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        gateway: v.optional(GatewaySchema),
        accepted_credit_cards: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Bitmask representation of cards'),
            v.metadata({ examples: [32] }),
          ),
        ),
        require_billing_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Determines if the the billing address is required prior to payment.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        require_shipping_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Determines if the the billing address is required prior to payment.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.string(),
            v.description('The configuration map for the gateway'),
            v.metadata({ examples: ['dfadsfdsafsafd'] }),
          ),
        ),
        update_details: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Determines if the client details should be updated.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        fees_and_limits: v.optional(
          v.pipe(
            v.record(v.string(), FeesAndLimitsSchema),
            v.description(
              'The fees and limits for the configured gateway, keyed by gateway type id',
            ),
          ),
        ),
        always_show_required_fields: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
            ),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the gateway was created, as a Unix timestamp in seconds'),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the company gateway has been deleted')),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description("The name of this gateway configuration, defaults to the gateway's name"),
          ),
        ),
        require_client_name: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the client name before paying with this gateway',
            ),
          ),
        ),
        require_client_phone: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the client phone number before paying with this gateway',
            ),
          ),
        ),
        require_contact_email: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the contact email before paying with this gateway',
            ),
          ),
        ),
        require_contact_name: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the contact name before paying with this gateway',
            ),
          ),
        ),
        require_custom_value1: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 1 before paying with this gateway',
            ),
          ),
        ),
        require_custom_value2: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 2 before paying with this gateway',
            ),
          ),
        ),
        require_custom_value3: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 3 before paying with this gateway',
            ),
          ),
        ),
        require_custom_value4: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 4 before paying with this gateway',
            ),
          ),
        ),
        require_cvv: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Whether the Authorize.net card form asks for the card's CVV"),
          ),
        ),
        require_postal_code: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter a postal code before paying with this gateway',
            ),
          ),
        ),
        require_zip: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Legacy flag, not used by the payment flow. require_postal_code is used instead',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(v.any(), v.description('Gateway settings that override the company settings')),
        ),
        show_billing_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated and not used. require_billing_address is used instead'),
          ),
        ),
        show_shipping_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated and not used. require_shipping_address is used instead'),
          ),
        ),
        test_mode: v.optional(
          v.pipe(v.boolean(), v.description('Whether the gateway runs in test mode')),
        ),
        token_billing: v.optional(
          v.pipe(
            v.string(),
            v.description('When card details are saved: always, optin, optout or off'),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the gateway was last changed, as a Unix timestamp in seconds'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema }))),
  getApiV1CompanyGatewaysCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/company_gateways/create',
      tags: ['company_gateways'],
      summary: 'Gets a new blank CompanyGateway object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank CompanyGateway object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema }))),
  getApiV1CompanyGatewaysId: oc
    .route({
      method: 'GET',
      path: '/api/v1/company_gateways/{id}',
      tags: ['company_gateways'],
      summary: 'Shows an CompanyGateway',
      description: 'Displays an CompanyGateway by id',
      successDescription: 'Returns the CompanyGateway object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema }))),
  putApiV1CompanyGatewaysId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/company_gateways/{id}',
      tags: ['company_gateways'],
      summary: 'Updates an CompanyGateway',
      description: 'Handles the updating of an CompanyGateway by id',
      successDescription: 'Returns the CompanyGateway object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        gateway_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The gateway key (hash)'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        gateway: v.optional(GatewaySchema),
        accepted_credit_cards: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Bitmask representation of cards'),
            v.metadata({ examples: [32] }),
          ),
        ),
        require_billing_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Determines if the the billing address is required prior to payment.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        require_shipping_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Determines if the the billing address is required prior to payment.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.string(),
            v.description('The configuration map for the gateway'),
            v.metadata({ examples: ['dfadsfdsafsafd'] }),
          ),
        ),
        update_details: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Determines if the client details should be updated.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        fees_and_limits: v.optional(
          v.pipe(
            v.record(v.string(), FeesAndLimitsSchema),
            v.description(
              'The fees and limits for the configured gateway, keyed by gateway type id',
            ),
          ),
        ),
        always_show_required_fields: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
            ),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the gateway was created, as a Unix timestamp in seconds'),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the company gateway has been deleted')),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description("The name of this gateway configuration, defaults to the gateway's name"),
          ),
        ),
        require_client_name: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the client name before paying with this gateway',
            ),
          ),
        ),
        require_client_phone: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the client phone number before paying with this gateway',
            ),
          ),
        ),
        require_contact_email: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the contact email before paying with this gateway',
            ),
          ),
        ),
        require_contact_name: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the contact name before paying with this gateway',
            ),
          ),
        ),
        require_custom_value1: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 1 before paying with this gateway',
            ),
          ),
        ),
        require_custom_value2: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 2 before paying with this gateway',
            ),
          ),
        ),
        require_custom_value3: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 3 before paying with this gateway',
            ),
          ),
        ),
        require_custom_value4: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 4 before paying with this gateway',
            ),
          ),
        ),
        require_cvv: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Whether the Authorize.net card form asks for the card's CVV"),
          ),
        ),
        require_postal_code: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter a postal code before paying with this gateway',
            ),
          ),
        ),
        require_zip: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Legacy flag, not used by the payment flow. require_postal_code is used instead',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(v.any(), v.description('Gateway settings that override the company settings')),
        ),
        show_billing_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated and not used. require_billing_address is used instead'),
          ),
        ),
        show_shipping_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated and not used. require_shipping_address is used instead'),
          ),
        ),
        test_mode: v.optional(
          v.pipe(v.boolean(), v.description('Whether the gateway runs in test mode')),
        ),
        token_billing: v.optional(
          v.pipe(
            v.string(),
            v.description('When card details are saved: always, optin, optout or off'),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the gateway was last changed, as a Unix timestamp in seconds'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema }))),
  deleteApiV1CompanyGatewaysId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/company_gateways/{id}',
      tags: ['company_gateways'],
      summary: 'Deletes a CompanyGateway',
      description: 'Handles the deletion of an CompanyGateway by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema }))),
  getApiV1CompanyGatewaysIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/company_gateways/{id}/edit',
      tags: ['company_gateways'],
      summary: 'Shows an CompanyGateway for editting',
      description: 'Displays an CompanyGateway by id',
      successDescription: 'Returns the CompanyGateway object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema }))),
  postApiV1CompanyGatewaysBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/company_gateways/bulk',
      tags: ['company_gateways'],
      summary: 'Performs bulk actions on an array of company_gateways',
      successDescription: 'The Company Gateways response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CompanyGatewaySchema) }))),
  getApiV1CompanyLedger: oc
    .route({
      method: 'GET',
      path: '/api/v1/company_ledger',
      tags: ['company_ledger'],
      summary: 'Gets a list of company_ledger',
      description: 'Lists the company_ledger.',
      successDescription: 'A list of company_ledger',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CompanyLedgerSchema), meta: MetaSchema }))),
  postApiV1ConnectedAccount: oc
    .route({
      method: 'POST',
      path: '/api/v1/connected_account',
      tags: ['connected_account'],
      summary: 'Connect an oauth user to an existing user',
      description: 'Refreshes the dataset',
      successDescription: 'The Company User response',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        include_static: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
        ),
        clear_cache: v.optional(v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] }))),
      }),
    )
    .output(UserSchema),
  getApiV1Designs: oc
    .route({
      method: 'GET',
      path: '/api/v1/designs',
      tags: ['designs'],
      summary: 'Gets a list of designs',
      description: 'Lists designs',
      successDescription: 'A list of designs',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(DesignSchema), meta: MetaSchema }))),
  postApiV1Designs: oc
    .route({
      method: 'POST',
      path: '/api/v1/designs',
      tags: ['designs'],
      summary: 'Adds a design',
      description: 'Adds an design to a company',
      successDescription: 'Returns the saved design object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The design hashed id'),
            v.metadata({ examples: ['AS3df3A'], readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The design name'),
            v.metadata({ examples: ['Beauty'] }),
          ),
        ),
        design: v.optional(
          v.pipe(
            v.partial(
              v.object({
                includes: v.pipe(
                  v.string(),
                  v.description(
                    'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                  ),
                ),
                header: v.pipe(
                  v.string(),
                  v.description(
                    'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                  ),
                ),
                body: v.pipe(
                  v.string(),
                  v.description(
                    'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                  ),
                ),
                product: v.pipe(
                  v.string(),
                  v.description(
                    'Legacy product table section, kept for older designs. It is not used when the PDF is built',
                  ),
                ),
                task: v.pipe(
                  v.string(),
                  v.description(
                    'Legacy task table section, kept for older designs. It is not used when the PDF is built',
                  ),
                ),
                footer: v.pipe(
                  v.string(),
                  v.description(
                    'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                  ),
                ),
              }),
            ),
            v.description('The HTML sections of the design'),
          ),
        ),
        is_custom: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag to determine if the design is a custom user design'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag to determine if the design is available for use'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag to determine if the design is deleted'),
            v.metadata({ examples: [true] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        entities: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma separated list of the entities the design can be used for'),
          ),
        ),
        is_free: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the design is one of the built-in free designs (ids 1 to 4)'),
          ),
        ),
        is_template: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DesignSchema }))),
  getApiV1DesignsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/designs/{id}',
      tags: ['designs'],
      summary: 'Shows a design',
      description: 'Displays a design by id',
      successDescription: 'Returns the expense object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: DesignSchema }))),
  putApiV1DesignsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/designs/{id}',
      tags: ['designs'],
      summary: 'Updates a design',
      description: 'Handles the updating of a design by id',
      successDescription: 'Returns the design object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The design name'),
            v.metadata({ examples: ['Beauty'] }),
          ),
        ),
        design: v.optional(
          v.pipe(
            v.partial(
              v.object({
                includes: v.pipe(
                  v.string(),
                  v.description(
                    'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                  ),
                ),
                header: v.pipe(
                  v.string(),
                  v.description(
                    'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                  ),
                ),
                body: v.pipe(
                  v.string(),
                  v.description(
                    'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                  ),
                ),
                product: v.pipe(
                  v.string(),
                  v.description(
                    'Legacy product table section, kept for older designs. It is not used when the PDF is built',
                  ),
                ),
                task: v.pipe(
                  v.string(),
                  v.description(
                    'Legacy task table section, kept for older designs. It is not used when the PDF is built',
                  ),
                ),
                footer: v.pipe(
                  v.string(),
                  v.description(
                    'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                  ),
                ),
              }),
            ),
            v.description('The HTML sections of the design'),
          ),
        ),
        is_custom: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag to determine if the design is a custom user design'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag to determine if the design is available for use'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag to determine if the design is deleted'),
            v.metadata({ examples: [true] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        entities: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma separated list of the entities the design can be used for'),
          ),
        ),
        is_free: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the design is one of the built-in free designs (ids 1 to 4)'),
          ),
        ),
        is_template: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DesignSchema }))),
  deleteApiV1DesignsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/designs/{id}',
      tags: ['designs'],
      summary: 'Deletes a design',
      description: 'Handles the deletion of a design by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: DesignSchema }))),
  getApiV1DesignsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/designs/{id}/edit',
      tags: ['designs'],
      summary: 'Shows a design for editting',
      description: 'Displays a design by id',
      successDescription: 'Returns the design object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: DesignSchema }))),
  getApiV1DesignsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/designs/create',
      tags: ['designs'],
      summary: 'Gets a new blank design object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank design object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: DesignSchema }))),
  postApiV1DesignsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/designs/bulk',
      tags: ['designs'],
      summary: 'Performs bulk actions on an array of designs',
      successDescription: 'The Design User response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(DesignSchema) }))),
  getApiV1Documents: oc
    .route({
      method: 'GET',
      path: '/api/v1/documents',
      tags: ['documents'],
      summary: 'Gets a list of documents',
      description:
        'Lists documents, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the documents, these are handled by the DocumentsFilters class which defines the methods available',
      successDescription: 'A list of documents',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['created_at|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(DocumentSchema), meta: MetaSchema }))),
  postApiV1Emails: oc
    .route({
      method: 'POST',
      path: '/api/v1/emails',
      tags: ['emails'],
      summary: 'Sends an email for an entity',
      description: 'Sends an email for an entity',
      successDescription: 'success',
    })
    .input(
      v.object({
        subject: v.optional(v.pipe(v.string(), v.description('The email subject'))),
        body: v.optional(v.pipe(v.string(), v.description('The email body'))),
        entity: v.pipe(v.string(), v.description('The entity name')),
        entity_id: v.pipe(v.string(), v.description('The entity_id')),
        cc_email: v.optional(
          v.pipe(v.string(), v.description("The email address of a user to be CC'd on the email")),
        ),
        template: v.pipe(
          v.picklist([
            'email_template_invoice',
            'email_template_quote',
            'email_template_credit',
            'email_template_payment',
            'email_template_payment_partial',
            'email_template_statement',
            'email_template_reminder1',
            'email_template_reminder2',
            'email_template_reminder3',
            'email_template_reminder_endless',
            'email_template_custom1',
            'email_template_custom2',
            'email_template_custom3',
            'email_template_purchase_order',
            'email_quote_template_reminder1',
          ]),
          v.description('The template required'),
          v.metadata({ examples: ['email_template_invoice'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  getApiV1ExpenseCategories: oc
    .route({
      method: 'GET',
      path: '/api/v1/expense_categories',
      tags: ['expense_categories'],
      summary: 'Gets a list of expense_categories',
      description: 'Lists tax rates',
      successDescription: 'A list of expense_categories',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ExpenseCategorySchema), meta: MetaSchema }))),
  postApiV1ExpenseCategories: oc
    .route({
      method: 'POST',
      path: '/api/v1/expense_categories',
      tags: ['expense_categories'],
      summary: 'Adds a expense category',
      description: 'Adds an expense category to the system',
      successDescription: 'Returns the saved invoice object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The expense hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The expense category name'),
            v.metadata({ examples: ['Accounting'] }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['XS987sD'] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag determining whether the expense category has been deleted'),
            v.metadata({ examples: [true] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The updated at timestamp'),
            v.metadata({ examples: [2] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The created at timestamp'),
            v.metadata({ examples: [2] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        color: v.optional(
          v.pipe(v.string(), v.description('The colour of the category as a hex code')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseCategorySchema }))),
  getApiV1ExpenseCategoriesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/expense_categories/create',
      tags: ['expense_categories'],
      summary: 'Gets a new blank Expens Category object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank Expens Category object',
    })
    .output(v.partial(v.object({ data: ExpenseCategorySchema }))),
  getApiV1ExpenseCategoriesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/expense_categories/{id}',
      tags: ['expense_categories'],
      summary: 'Shows a Expens Category',
      description: 'Displays an ExpenseCategory by id',
      successDescription: 'Returns the Expens Category object',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ExpenseCategorySchema }))),
  putApiV1ExpenseCategoriesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/expense_categories/{id}',
      tags: ['expense_categories'],
      summary: 'Updates a tax rate',
      description: 'Handles the updating of a tax rate by id',
      successDescription: 'Returns the ExpenseCategory object',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The expense category name'),
            v.metadata({ examples: ['Accounting'] }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['XS987sD'] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag determining whether the expense category has been deleted'),
            v.metadata({ examples: [true] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The updated at timestamp'),
            v.metadata({ examples: [2] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The created at timestamp'),
            v.metadata({ examples: [2] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        color: v.optional(
          v.pipe(v.string(), v.description('The colour of the category as a hex code')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseCategorySchema }))),
  deleteApiV1ExpenseCategoriesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/expense_categories/{id}',
      tags: ['expense_categories'],
      summary: 'Deletes a ExpenseCategory',
      description: 'Handles the deletion of an ExpenseCategory by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ExpenseCategorySchema }))),
  getApiV1ExpenseCategoriesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/expense_categories/{id}/edit',
      tags: ['expense_categories'],
      summary: 'Shows a Expens Category for editting',
      description: 'Displays a Expens Category by id',
      successDescription: 'Returns the Expens Category object',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ExpenseCategorySchema }))),
  postApiV1ExpenseCategoriesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/expense_categories/bulk',
      tags: ['expense_categories'],
      summary: 'Performs bulk actions on an array of ExpenseCategorys',
      successDescription: 'The ExpenseCategory List response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ExpenseCategorySchema) }))),
  getApiV1Expenses: oc
    .route({
      method: 'GET',
      path: '/api/v1/expenses',
      tags: ['expenses'],
      summary: 'Gets a list of expenses',
      description:
        'Lists expenses, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the expenses, these are handled by the ExpenseFilters class which defines the methods available',
      successDescription: 'A list of expenses',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['date|desc', 'amount|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ExpenseSchema), meta: MetaSchema }))),
  postApiV1Expenses: oc
    .route({
      method: 'POST',
      path: '/api/v1/expenses',
      tags: ['expenses'],
      summary: 'Adds an expense',
      description: 'Adds a expense to a company',
      successDescription: 'Returns the saved expense object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema }))),
  getApiV1ExpensesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/expenses/{id}',
      tags: ['expenses'],
      summary: 'Shows a expense',
      description: 'Displays a expense by id',
      successDescription: 'Returns the expense object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema }))),
  putApiV1ExpensesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/expenses/{id}',
      tags: ['expenses'],
      summary: 'Updates a expense',
      description: 'Handles the updating of a expense by id',
      successDescription: 'Returns the expense object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema }))),
  deleteApiV1ExpensesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/expenses/{id}',
      tags: ['expenses'],
      summary: 'Deletes a expense',
      description: 'Handles the deletion of a expense by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema }))),
  getApiV1ExpensesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/expenses/{id}/edit',
      tags: ['expenses'],
      summary: 'Shows a expense for editing',
      description: 'Displays a client by id',
      successDescription: 'Returns the expense object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema }))),
  getApiV1ExpensesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/expenses/create',
      tags: ['expenses'],
      summary: 'Gets a new blank expense object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank expense object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema }))),
  postApiV1ExpensesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/expenses/bulk',
      tags: ['expenses'],
      summary: 'Performs bulk actions on an array of expenses',
      successDescription: 'The Expense User response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ExpenseSchema) }))),
  postApiV1ExpensesIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/expenses/{id}/upload',
      tags: ['expense'],
      summary: 'Uploads a document to a expense',
      description: 'Handles the uploading of a document to a expense',
      successDescription: 'Returns the Expense object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema }))),
  postApiV1Export: oc
    .route({
      method: 'POST',
      path: '/api/v1/export',
      tags: ['export'],
      summary: 'Export data from the system',
      description: 'Export data from the system',
      successDescription: 'success',
    })
    .output(v.partial(v.object({ message: v.string(), url: v.string() }))),
  getApiV1GroupSettings: oc
    .route({
      method: 'GET',
      path: '/api/v1/group_settings',
      tags: ['group_settings'],
      summary: 'Gets a list of group_settings',
      description:
        'Lists group_settings, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the group_settings, these are handled by the GroupSettingFilters class which defines the methods available',
      successDescription: 'A list of group_settings',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['id|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(GroupSettingSchema), meta: MetaSchema }))),
  postApiV1GroupSettings: oc
    .route({
      method: 'POST',
      path: '/api/v1/group_settings',
      tags: ['group_settings'],
      summary: 'Adds a GroupSetting',
      description: 'Adds an GroupSetting to the system',
      successDescription: 'Returns the saved GroupSetting object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The group setting hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the group'),
            v.metadata({ examples: ['A groupies group'] }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.object({}),
            v.description('The settings object'),
            v.metadata({ examples: [{}] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the group setting was created, as a Unix timestamp in seconds'),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description('The documents attached to the group setting'),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the group setting has been deleted')),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the group setting was last changed, as a Unix timestamp in seconds',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema }))),
  getApiV1GroupSettingsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/group_settings/create',
      tags: ['group_settings'],
      summary: 'Gets a new blank GroupSetting object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank GroupSetting object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema }))),
  getApiV1GroupSettingsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/group_settings/{id}',
      tags: ['group_settings'],
      summary: 'Shows an GroupSetting',
      description: 'Displays an GroupSetting by id',
      successDescription: 'Returns the GroupSetting object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema }))),
  putApiV1GroupSettingsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/group_settings/{id}',
      tags: ['group_settings'],
      summary: 'Updates an GroupSetting',
      description: 'Handles the updating of an GroupSetting by id',
      successDescription: 'Returns the GroupSetting object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the group'),
            v.metadata({ examples: ['A groupies group'] }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.object({}),
            v.description('The settings object'),
            v.metadata({ examples: [{}] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the group setting was created, as a Unix timestamp in seconds'),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description('The documents attached to the group setting'),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the group setting has been deleted')),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the group setting was last changed, as a Unix timestamp in seconds',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema }))),
  deleteApiV1GroupSettingsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/group_settings/{id}',
      tags: ['group_settings'],
      summary: 'Deletes a GroupSetting',
      description: 'Handles the deletion of an GroupSetting by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema }))),
  getApiV1GroupSettingsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/group_settings/{id}/edit',
      tags: ['group_settings'],
      summary: 'Shows an GroupSetting for editting',
      description: 'Displays an GroupSetting by id',
      successDescription: 'Returns the GroupSetting object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema }))),
  postApiV1GroupSettingsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/group_settings/bulk',
      tags: ['group_settings'],
      summary: 'Performs bulk actions on an array of group_settings',
      successDescription: 'The Bulk Action response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(GroupSettingSchema) }))),
  postApiV1GroupSettingsIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/group_settings/{id}/upload',
      tags: ['group_settings'],
      summary: 'Uploads a document to a group setting',
      description: 'Handles the uploading of a document to a group setting',
      successDescription: 'Returns the Group Setting object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema }))),
  postApiV1Preimport: oc
    .route({
      method: 'POST',
      path: '/api/v1/preimport',
      tags: ['imports'],
      summary: 'Pre Import CSV data',
      description:
        "The preimport endpoint is the first step when importing CSV data into Invoice Ninja. It validates your file(s) and returns the column headers found in each CSV, allowing you to map them to system fields before performing the actual import.\n\n**How it works**\n\n1. Set `import_type` to indicate the entity type (e.g. `invoice`, `quote`, `client`, `product`, `payment`, `vendor`, `expense`).\n2. Attach one or more CSV files using the `files[]` parameter, keyed by entity type:\n   - `files[invoice]` — invoice records\n   - `files[client]` — client records\n   - `files[product]` — product records\n   - `files[payment]` — payment records\n   - `files[vendor]` — vendor records\n   - `files[expense]` — expense records\n3. The response returns the detected column headers for each uploaded file so you can build a field mapping for the subsequent `/api/v1/import` call.\n\nYou may upload multiple entity files in a single request. Only include the entity types relevant to your import.\n\n**Example**\n\n```bash\ncurl -X POST 'https://invoiceninja.com/api/v1/preimport' \\\n  -H 'X-API-TOKEN: YOUR_API_TOKEN_HERE' \\\n  -H 'Accept: application/json' \\\n  -F 'import_type=invoice' \\\n  -F 'files[invoice]=@invoices.csv' \\\n  -F 'files[client]=@clients.csv'\n```\n",
      successDescription:
        'Returns a hash identifying the uploaded file(s) and a mappings object for each entity type submitted.\n\n- **hash** — A unique reference to the uploaded file(s). Pass this to `/api/v1/import` when executing the import.\n- **mappings** — An object keyed by entity type (e.g. `invoice`, `client`). Each entity contains:\n  - **available** — The system fields that can be mapped to for this entity (e.g. `invoice.number`, `client.name`, `item.cost`).\n  - **headers** — A two-dimensional array. The first element contains the column headers detected from your CSV. The second element contains a sample data row, useful for previewing values during field mapping.\n  - **hints** — An array of suggested mappings, one per CSV column. Each value is an index into the `available` array representing the best-guess system field for that column, or `null` when no match could be determined.\n',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          hash: v.pipe(
            v.string(),
            v.description(
              'Unique reference to the uploaded file(s), required for the subsequent import call.',
            ),
            v.metadata({ examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'] }),
          ),
          mappings: v.pipe(
            v.record(
              v.string(),
              v.partial(
                v.object({
                  available: v.pipe(
                    v.array(v.string()),
                    v.description('System fields available for mapping.'),
                    v.metadata({
                      examples: [
                        [
                          'invoice.number',
                          'invoice.amount',
                          'client.name',
                          'item.quantity',
                          'item.cost',
                        ],
                      ],
                    }),
                  ),
                  headers: v.pipe(
                    v.array(v.array(v.string())),
                    v.description(
                      'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
                    ),
                    v.metadata({
                      examples: [
                        [
                          ['Client Name', 'Invoice Number', 'Amount'],
                          ['Acme Corp', 'INV-001', '1500.00'],
                        ],
                      ],
                    }),
                  ),
                  hints: v.pipe(
                    v.array(v.nullable(v.pipe(v.number(), v.integer()))),
                    v.description(
                      'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
                    ),
                    v.metadata({ examples: [[4, 0, 2]] }),
                  ),
                }),
              ),
            ),
            v.description(
              'An object keyed by entity type containing field mapping data for each uploaded CSV.',
            ),
          ),
        }),
      ),
    ),
  postApiV1Import: oc
    .route({
      method: 'POST',
      path: '/api/v1/import',
      tags: ['imports'],
      summary: 'Import CSV data',
      description:
        'The import endpoint executes the actual data import. Call this after `/api/v1/preimport` has returned the file hash, available fields, and column headers.\n\nUsing the data from the preimport response, construct a `column_map` that tells the system how each CSV column maps to a system field. The import runs asynchronously — you will receive an email notification once it completes.\n\n**Request body**\n\n- **hash** — The unique file reference returned by `/api/v1/preimport`.\n- **import_type** — The source format (e.g. `csv`, `freshbooks`, `invoice2go`, `invoicely`).\n- **skip_header** — Set to `true` to skip the first row of the CSV (the header row).\n- **column_map** — An object keyed by entity type (e.g. `invoice`, `client`). Each entity contains:\n  - **mapping** — An object where each key is the CSV column index (as a string) and each value is the target system field from the `available` array, or an empty string `""` to skip that column.\n\n---\n\n### Available mapping fields\n\nEach mapping value uses the format `entity.property`. The tables below list every available field per entity type.\n\n### Data Matching:\n\n#### Client Matching:\n  Matching a record to a client is performed by using the clients email address (first) or the clients (exact) name. If no match is found, a new client is created.\n\n#### Multi line item invoice/quote/credits/recurring invoice Matching:\n  If you need to import multiple line items into an invoice (other other entity) you will want to assign the same (unique) invoice number to each row in the csv file, the system will group together lines where the invoice number is the same and create line items for each row.\n\n#### Invoice fields (`files[invoice]`)\n\n| Field | Description |\n|---|---|\n| `invoice.number` | Invoice number |\n| `invoice.user_id` | Assigned user |\n| `invoice.amount` | Invoice amount |\n| `invoice.balance` | Outstanding balance |\n| `invoice.discount` | Discount value |\n| `invoice.po_number` | Purchase order number |\n| `invoice.date` | Invoice date |\n| `invoice.due_date` | Due date |\n| `invoice.terms` | Invoice terms |\n| `invoice.status` | Invoice status |\n| `invoice.public_notes` | Public notes (visible to client) |\n| `invoice.is_sent` | Whether the invoice has been sent |\n| `invoice.private_notes` | Private notes (internal only) |\n| `invoice.uses_inclusive_taxes` | Whether tax amounts are inclusive |\n| `invoice.tax_name1` | Tax name (tier 1) |\n| `invoice.tax_rate1` | Tax rate (tier 1) |\n| `invoice.tax_name2` | Tax name (tier 2) |\n| `invoice.tax_rate2` | Tax rate (tier 2) |\n| `invoice.tax_name3` | Tax name (tier 3) |\n| `invoice.tax_rate3` | Tax rate (tier 3) |\n| `invoice.is_amount_discount` | Whether discount is a fixed amount |\n| `invoice.footer` | Invoice footer |\n| `invoice.partial` | Partial/deposit amount |\n| `invoice.partial_due_date` | Partial payment due date |\n| `invoice.custom_value1` | Custom field 1 |\n| `invoice.custom_value2` | Custom field 2 |\n| `invoice.custom_value3` | Custom field 3 |\n| `invoice.custom_value4` | Custom field 4 |\n| `invoice.custom_surcharge1` | Custom surcharge 1 |\n| `invoice.custom_surcharge2` | Custom surcharge 2 |\n| `invoice.custom_surcharge3` | Custom surcharge 3 |\n| `invoice.custom_surcharge4` | Custom surcharge 4 |\n| `invoice.exchange_rate` | Currency exchange rate |\n| `client.name` | Client name |\n| `client.email` | Client email |\n| `payment.date` | Payment date |\n| `payment.amount` | Payment amount |\n| `payment.transaction_reference` | Payment transaction reference |\n| `item.quantity` | Line item quantity |\n| `item.cost` | Line item unit cost |\n| `item.product_key` | Line item product key |\n| `item.notes` | Line item description |\n| `item.discount` | Line item discount |\n| `item.is_amount_discount` | Whether line item discount is a fixed amount |\n| `item.tax_name1` | Line item tax name (tier 1) |\n| `item.tax_rate1` | Line item tax rate (tier 1) |\n| `item.tax_name2` | Line item tax name (tier 2) |\n| `item.tax_rate2` | Line item tax rate (tier 2) |\n| `item.tax_name3` | Line item tax name (tier 3) |\n| `item.tax_rate3` | Line item tax rate (tier 3) |\n| `item.custom_value1` | Line item custom field 1 |\n| `item.custom_value2` | Line item custom field 2 |\n| `item.custom_value3` | Line item custom field 3 |\n| `item.custom_value4` | Line item custom field 4 |\n| `item.type_id` | Line item type |\n\n#### Client fields (`files[client]`)\n\n| Field | Description |\n|---|---|\n| `client.name` | Client name |\n| `client.user_id` | Assigned user |\n| `client.balance` | Account balance |\n| `client.paid_to_date` | Total paid to date |\n| `client.currency_id` | Currency |\n| `client.website` | Website URL |\n| `client.private_notes` | Private notes |\n| `client.industry_id` | Industry |\n| `client.size_id` | Company size |\n| `client.address1` | Address line 1 |\n| `client.address2` | Address line 2 |\n| `client.city` | City |\n| `client.state` | State/province |\n| `client.postal_code` | Postal code |\n| `client.country_id` | Country |\n| `client.custom_value1` | Custom field 1 |\n| `client.custom_value2` | Custom field 2 |\n| `client.custom_value3` | Custom field 3 |\n| `client.custom_value4` | Custom field 4 |\n| `client.shipping_address1` | Shipping address line 1 |\n| `client.shipping_address2` | Shipping address line 2 |\n| `client.shipping_city` | Shipping city |\n| `client.shipping_state` | Shipping state/province |\n| `client.shipping_postal_code` | Shipping postal code |\n| `client.shipping_country_id` | Shipping country |\n| `client.payment_terms` | Default payment terms |\n| `client.vat_number` | VAT/tax number |\n| `client.id_number` | ID number |\n| `client.public_notes` | Public notes |\n| `client.phone` | Phone number |\n| `contact.first_name` | Contact first name |\n| `contact.last_name` | Contact last name |\n| `contact.email` | Contact email |\n| `contact.phone` | Contact phone |\n| `contact.custom_value1` | Contact custom field 1 |\n| `contact.custom_value2` | Contact custom field 2 |\n| `contact.custom_value3` | Contact custom field 3 |\n| `contact.custom_value4` | Contact custom field 4 |\n\n#### Product fields (`files[product]`)\n\n| Field | Description |\n|---|---|\n| `product.product_key` | Product key/name |\n| `product.notes` | Product description |\n| `product.cost` | Product cost |\n| `product.price` | Product price |\n| `product.quantity` | Default quantity |\n| `product.tax_name1` | Tax name (tier 1) |\n| `product.tax_rate1` | Tax rate (tier 1) |\n| `product.tax_name2` | Tax name (tier 2) |\n| `product.tax_rate2` | Tax rate (tier 2) |\n| `product.tax_name3` | Tax name (tier 3) |\n| `product.tax_rate3` | Tax rate (tier 3) |\n| `product.custom_value1` | Custom field 1 |\n| `product.custom_value2` | Custom field 2 |\n| `product.custom_value3` | Custom field 3 |\n| `product.custom_value4` | Custom field 4 |\n| `product.image_url` | Product image URL |\n| `product.in_stock_quantity` | In-stock quantity |\n| `product.tax_category` | Tax category |\n| `product.max_quantity` | Maximum quantity |\n\n#### Payment fields (`files[payment]`)\n\n| Field | Description |\n|---|---|\n| `payment.number` | Payment number |\n| `payment.user_id` | Assigned user |\n| `payment.amount` | Payment amount |\n| `payment.refunded` | Refunded amount |\n| `payment.applied` | Applied amount |\n| `payment.transaction_reference` | Transaction reference |\n| `payment.private_notes` | Private notes |\n| `payment.custom_value1` | Custom field 1 |\n| `payment.custom_value2` | Custom field 2 |\n| `payment.custom_value3` | Custom field 3 |\n| `payment.custom_value4` | Custom field 4 |\n| `payment.client_id` | Client |\n| `payment.invoice_number` | Invoice number |\n| `payment.date` | Payment date |\n| `payment.method` | Payment method |\n\n#### Vendor fields (`files[vendor]`)\n\n| Field | Description |\n|---|---|\n| `vendor.name` | Vendor name |\n| `vendor.phone` | Phone number |\n| `vendor.id_number` | ID number |\n| `vendor.vat_number` | VAT/tax number |\n| `vendor.website` | Website URL |\n| `vendor.first_name` | First name |\n| `vendor.last_name` | Last name |\n| `vendor.email` | Email address |\n| `vendor.currency_id` | Currency |\n| `vendor.public_notes` | Public notes |\n| `vendor.private_notes` | Private notes |\n| `vendor.address1` | Address line 1 |\n| `vendor.address2` | Address line 2 |\n| `vendor.city` | City |\n| `vendor.state` | State/province |\n| `vendor.postal_code` | Postal code |\n| `vendor.country_id` | Country |\n| `vendor.custom_value1` | Custom field 1 |\n| `vendor.custom_value2` | Custom field 2 |\n| `vendor.custom_value3` | Custom field 3 |\n| `vendor.custom_value4` | Custom field 4 |\n| `contact.first_name` | Contact first name |\n| `contact.last_name` | Contact last name |\n| `contact.email` | Contact email |\n| `contact.phone` | Contact phone |\n| `contact.custom_value1` | Contact custom field 1 |\n| `contact.custom_value2` | Contact custom field 2 |\n| `contact.custom_value3` | Contact custom field 3 |\n| `contact.custom_value4` | Contact custom field 4 |\n\n#### Expense fields (`files[expense]`)\n\n| Field | Description |\n|---|---|\n| `expense.vendor` | Vendor name |\n| `expense.client` | Client name |\n| `expense.project` | Project name |\n| `expense.category` | Expense category |\n| `expense.amount` | Expense amount |\n| `expense.currency` | Currency |\n| `expense.date` | Expense date |\n| `expense.payment_type` | Payment type |\n| `expense.payment_date` | Payment date |\n| `expense.transaction_reference` | Transaction reference |\n| `expense.public_notes` | Public notes |\n| `expense.private_notes` | Private notes |\n| `expense.tax_name1` | Tax name (tier 1) |\n| `expense.tax_rate1` | Tax rate (tier 1) |\n| `expense.tax_name2` | Tax name (tier 2) |\n| `expense.tax_rate2` | Tax rate (tier 2) |\n| `expense.tax_name3` | Tax name (tier 3) |\n| `expense.tax_rate3` | Tax rate (tier 3) |\n| `expense.uses_inclusive_taxes` | Whether tax amounts are inclusive |\n| `expense.custom_value1` | Custom field 1 |\n| `expense.custom_value2` | Custom field 2 |\n| `expense.custom_value3` | Custom field 3 |\n| `expense.custom_value4` | Custom field 4 |\n\n#### Quote fields (`files[quote]`)\n\n| Field | Description |\n|---|---|\n| `quote.number` | Quote number |\n| `quote.user_id` | Assigned user |\n| `quote.amount` | Quote amount |\n| `quote.balance` | Outstanding balance |\n| `quote.discount` | Discount value |\n| `quote.po_number` | Purchase order number |\n| `quote.date` | Quote date |\n| `quote.due_date` | Valid until date |\n| `quote.terms` | Quote terms |\n| `quote.status` | Quote status |\n| `quote.public_notes` | Public notes |\n| `quote.is_sent` | Whether the quote has been sent |\n| `quote.private_notes` | Private notes |\n| `quote.uses_inclusive_taxes` | Whether tax amounts are inclusive |\n| `quote.tax_name1` | Tax name (tier 1) |\n| `quote.tax_rate1` | Tax rate (tier 1) |\n| `quote.tax_name2` | Tax name (tier 2) |\n| `quote.tax_rate2` | Tax rate (tier 2) |\n| `quote.tax_name3` | Tax name (tier 3) |\n| `quote.tax_rate3` | Tax rate (tier 3) |\n| `quote.is_amount_discount` | Whether discount is a fixed amount |\n| `quote.footer` | Quote footer |\n| `quote.partial` | Partial/deposit amount |\n| `quote.partial_due_date` | Partial payment due date |\n| `quote.custom_value1` | Custom field 1 |\n| `quote.custom_value2` | Custom field 2 |\n| `quote.custom_value3` | Custom field 3 |\n| `quote.custom_value4` | Custom field 4 |\n| `quote.custom_surcharge1` | Custom surcharge 1 |\n| `quote.custom_surcharge2` | Custom surcharge 2 |\n| `quote.custom_surcharge3` | Custom surcharge 3 |\n| `quote.custom_surcharge4` | Custom surcharge 4 |\n| `quote.exchange_rate` | Currency exchange rate |\n| `client.name` | Client name |\n| `client.email` | Client email |\n| `payment.date` | Payment date |\n| `payment.amount` | Payment amount |\n| `payment.transaction_reference` | Transaction reference |\n| `item.*` | Same line item fields as invoices |\n\n#### Recurring invoice fields (`files[recurring_invoice]`)\n\nSupports all invoice fields above, plus:\n\n| Field | Description |\n|---|---|\n| `invoice.frequency_id` | Recurrence frequency |\n| `invoice.remaining_cycles` | Remaining billing cycles |\n| `invoice.auto_bill` | Auto-bill setting |\n| `invoice.next_send_date` | Next send date (replaces `invoice.date`) |\n\n#### Task fields (`files[task]`)\n\n| Field | Description |\n|---|---|\n| `task.number` | Task number |\n| `task.user_id` | Assigned user |\n| `task.rate` | Hourly rate |\n| `task.description` | Task description |\n| `task.billable` | Whether the task is billable |\n| `task.status` | Task status |\n| `task.start_date` | Start date |\n| `task.end_date` | End date |\n| `task.start_time` | Start time |\n| `task.end_time` | End time |\n| `task.duration` | Duration |\n| `task.custom_value1` | Custom field 1 |\n| `task.custom_value2` | Custom field 2 |\n| `task.custom_value3` | Custom field 3 |\n| `task.custom_value4` | Custom field 4 |\n| `task.notes` | Task notes |\n| `project.name` | Project name |\n| `client.name` | Client name |\n| `client.email` | Client email |\n\n#### Bank transaction fields (`files[bank_transaction]`)\n\n| Field | Description |\n|---|---|\n| `transaction.transaction_id` | Transaction ID |\n| `transaction.amount` | Transaction amount |\n| `transaction.currency` | Currency |\n| `transaction.account_type` | Account type |\n| `transaction.category` | Category |\n| `transaction.category_type` | Category type |\n| `transaction.date` | Transaction date |\n| `transaction.bank_account` | Bank account |\n| `transaction.description` | Description |\n| `transaction.base_type` | Base type |\n| `transaction.payment_type_Credit` | Credit amount |\n| `transaction.payment_type_Debit` | Debit amount |\n| `transaction.participant` | Participant reference |\n| `transaction.participant_name` | Participant name |\n\n---\n\n**Example**\n\n```bash\ncurl -X POST \'https://invoiceninja.com/api/v1/import\' \\\n  -H \'X-API-TOKEN: YOUR_API_TOKEN_HERE\' \\\n  -H \'Content-Type: application/json\' \\\n  -d \'{\n    "hash": "MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm",\n    "import_type": "csv",\n    "skip_header": true,\n    "column_map": {\n      "invoice": {\n        "mapping": {\n          "0": "client.name",\n          "1": "client.email",\n          "2": "",\n          "3": "invoice.number",\n          "4": "invoice.amount"\n        }\n      }\n    }\n  }\'\n```\n',
      successDescription:
        'The import has been queued. A notification email will be sent upon completion.',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        hash: v.pipe(
          v.string(),
          v.description('The unique file reference returned by the preimport endpoint.'),
          v.metadata({ examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'] }),
        ),
        import_type: v.pipe(
          v.string(),
          v.description('The source format of the import.'),
          v.metadata({ examples: ['csv'] }),
        ),
        skip_header: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'When true, the first row of the CSV is treated as a header row and skipped during import.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        column_map: v.pipe(
          v.record(
            v.string(),
            v.partial(
              v.object({
                mapping: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
                  ),
                  v.metadata({
                    examples: [
                      {
                        '0': 'client.name',
                        '1': 'client.email',
                        '2': '',
                        '3': 'invoice.number',
                        '4': 'invoice.amount',
                      },
                    ],
                  }),
                ),
              }),
            ),
          ),
          v.description(
            'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.metadata({
              examples: ["Your import has started, we'll send you an email once it completes."],
            }),
          ),
        }),
      ),
    ),
  postApiV1ImportJson: oc.route({
    method: 'POST',
    path: '/api/v1/import_json',
    tags: ['import'],
    summary: 'Import data from the system',
    description: 'Import data from the system',
    successDescription: 'success',
  }),
  postApiV1ConfirmPurchase: oc
    .route({
      method: 'POST',
      path: '/api/v1/confirm_purchase',
      tags: ['postmark'],
      summary: 'Processing webhooks from Apple for in app purchases',
      description: 'Adds an credit to the system',
      successDescription: 'Returns the saved credit object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    ),
  postApiV1ProcessWebhook: oc
    .route({
      method: 'POST',
      path: '/api/v1/process_webhook',
      tags: ['postmark'],
      summary: 'Processing event webhooks from Apple for in purchase / subscription status update',
      description: 'Adds an credit to the system',
      successDescription: 'Returns the saved credit object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    ),
  postApiV1ClaimLicense: oc
    .route({
      method: 'POST',
      path: '/api/v1/claim_license',
      tags: ['claim_license'],
      summary: 'Attempts to claim a white label license',
      description: 'Attempts to claim a white label license',
      successDescription: 'Success!',
    })
    .input(v.object({ license_key: v.string(), product_id: v.string() })),
  postApiV1Logout: oc
    .route({
      method: 'POST',
      path: '/api/v1/logout',
      tags: ['logout'],
      summary: 'Logs the user out of their current session',
      description: 'Logs the user out of their current session',
      successDescription: 'Success message',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1CompaniesPurgeCompany: oc
    .route({
      method: 'POST',
      path: '/api/v1/companies/purge/{company}',
      tags: ['migration'],
      summary: 'Attempts to purge a company record and all its child records',
      description: 'Attempts to purge a company record and all its child records',
      successDescription: 'Success',
    })
    .input(v.object({ company: v.string() })),
  postApiV1CompaniesPurgeSaveSettingsCompany: oc
    .route({
      method: 'POST',
      path: '/api/v1/companies/purge_save_settings/{company}',
      tags: ['migration'],
      summary:
        'Attempts to purge a companies child records but save the company record and its settings',
      description:
        'Attempts to purge a companies child records but save the company record and its settings',
      successDescription: 'Success',
    })
    .input(v.object({ company: v.string() })),
  postApiV1OneTimeToken: oc
    .route({
      method: 'POST',
      path: '/api/v1/one_time_token',
      tags: ['one_time_token'],
      summary: 'Attempts to create a one time token',
      description: 'Attempts to create a one time token',
      successDescription: 'The Company User response',
    })
    .input(
      v.object({
        context: v.pipe(
          v.string(),
          v.description('What the token is for, stored with it and returned when it is redeemed'),
        ),
        platform: v.optional(
          v.pipe(
            v.nullable(v.picklist(['flutter_native', 'flutter_web', 'react'])),
            v.description('The client app requesting the token'),
          ),
        ),
        institution_id: v.optional(
          v.pipe(v.string(), v.description('Bank institution id, for bank integration tokens')),
        ),
      }),
    )
    .output(v.partial(v.object({ hash: v.string() }))),
  getApiV1PaymentTerms: oc
    .route({
      method: 'GET',
      path: '/api/v1/payment_terms',
      tags: ['payment_terms'],
      summary: 'Gets a list of payment terms',
      description: 'Lists payment terms',
      successDescription: 'A list of payment terms',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number_of_days|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PaymentTermSchema), meta: MetaSchema }))),
  postApiV1PaymentTerms: oc
    .route({
      method: 'POST',
      path: '/api/v1/payment_terms',
      tags: ['payment_terms'],
      summary: 'Adds a Payment',
      description: 'Adds a Payment Term to the system',
      successDescription: 'Returns the saved Payment object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        num_days: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The payment term length in days'),
            v.metadata({ examples: [1] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The payment term length in string format'),
            v.metadata({ examples: ['NET 1'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The payment term hashed id'))),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the payment term has been deleted')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema }))),
  getApiV1PaymentTermsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/payment_terms/create',
      tags: ['payment_terms'],
      summary: 'Gets a new blank PaymentTerm object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank PaymentTerm object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema }))),
  getApiV1PaymentTermsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/payment_terms/{id}',
      tags: ['payment_terms'],
      summary: 'Shows a Payment Term',
      description: 'Displays an Payment Term by id',
      successDescription: 'Returns the Payment Term object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema }))),
  putApiV1PaymentTermsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/payment_terms/{id}',
      tags: ['payment_terms'],
      summary: 'Updates a Payment Term',
      description: 'Handles the updating of an Payment Termby id',
      successDescription: 'Returns the Payment Term object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        num_days: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The payment term length in days'),
            v.metadata({ examples: [1] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The payment term length in string format'),
            v.metadata({ examples: ['NET 1'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the payment term has been deleted')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema }))),
  deleteApiV1PaymentTermsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/payment_terms/{id}',
      tags: ['payment_termss'],
      summary: 'Deletes a Payment Term',
      description: 'Handles the deletion of an PaymentTerm by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema }))),
  getApiV1PaymentTermsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/payment_terms/{id}/edit',
      tags: ['payment_terms'],
      summary: 'Shows an Payment Term for editting',
      description: 'Displays an Payment Term by id',
      successDescription: 'Returns the Payment object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema }))),
  postApiV1PaymentTermsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/payment_terms/bulk',
      tags: ['payment_terms'],
      summary: 'Performs bulk actions on an array of payment terms',
      successDescription: 'The Payment Terms response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PaymentTermSchema) }))),
  getApiV1Ping: oc
    .route({
      method: 'GET',
      path: '/api/v1/ping',
      tags: ['ping'],
      summary: 'Attempts to ping the API',
      description: 'Attempts to ping the API',
      successDescription: 'The company and user name',
    })
    .output(v.partial(v.object({ company_name: v.string(), user_name: v.string() }))),
  getApiV1HealthCheck: oc
    .route({
      method: 'GET',
      path: '/api/v1/health_check',
      tags: ['health_check'],
      summary: 'Attempts to get a health check from the API',
      description: 'Attempts to get a health check from the API',
      successDescription: 'A key/value map of the system health',
    })
    .output(
      v.partial(
        v.object({
          system_health: v.boolean(),
          extensions: v.array(v.any()),
          php_version: v.partial(
            v.object({
              minimum_php_version: v.string(),
              current_php_version: v.string(),
              current_php_cli_version: v.string(),
              is_okay: v.boolean(),
              memory_limit: v.string(),
            }),
          ),
          env_writable: v.boolean(),
          simple_db_check: v.boolean(),
          cache_enabled: v.boolean(),
          phantom_enabled: v.boolean(),
          exec: v.boolean(),
          open_basedir: v.boolean(),
          mail_mailer: v.string(),
          flutter_renderer: v.string(),
          pdf_engine: v.string(),
          queue: v.string(),
          queue_data: v.partial(
            v.object({
              failed: v.pipe(v.number(), v.integer()),
              pending: v.pipe(v.number(), v.integer()),
              last_error: v.string(),
            }),
          ),
          jobs_pending: v.pipe(v.number(), v.integer()),
          trailing_slash: v.boolean(),
          file_permissions: v.string(),
          exchange_rate_api_not_configured: v.boolean(),
          api_version: v.string(),
          is_docker: v.boolean(),
          pending_migrations: v.boolean(),
        }),
      ),
    ),
  getApiV1LastError: oc
    .route({
      method: 'GET',
      path: '/api/v1/last_error',
      tags: ['ping'],
      summary: 'Returns the last error',
      description: 'Returns the last error from the API',
      successDescription: 'Last error response',
    })
    .output(v.partial(v.object({ last_error: v.string() }))),
  postApiV1PostmarkWebhook: oc
    .route({
      method: 'POST',
      path: '/api/v1/postmark_webhook',
      tags: ['postmark'],
      summary: 'Processing webhooks from PostMark',
      description: 'Adds an credit to the system',
      successDescription: 'Returns the saved credit object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(CreditSchema),
  postApiV1Preview: oc
    .route({
      method: 'POST',
      path: '/api/v1/preview',
      tags: ['preview'],
      summary: 'Returns a pdf preview',
      description: 'Returns a pdf preview.',
      successDescription: 'The pdf response',
    })
    .input(
      v.partial(
        v.object({
          entity: v.pipe(
            v.picklist(['invoice', 'quote', 'credit', 'recurring_invoice']),
            v.description('The entity type to render'),
          ),
          entity_id: v.pipe(
            v.string(),
            v.description(
              'The hashed id of the entity to render; -1 or absent renders a blank entity',
            ),
          ),
          design: v.pipe(
            v.object({}),
            v.description(
              'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
            ),
          ),
        }),
      ),
    ),
  postApiV1PreviewPurchaseOrder: oc
    .route({
      method: 'POST',
      path: '/api/v1/preview/purchase_order',
      tags: ['preview'],
      summary: 'Returns a pdf preview for purchase order',
      description: 'Returns a pdf preview for purchase order.',
      successDescription: 'The pdf response',
    })
    .input(
      v.partial(
        v.object({
          entity: v.pipe(v.literal('purchase_order'), v.description('The entity type to render')),
          entity_id: v.pipe(
            v.string(),
            v.description(
              'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
            ),
          ),
          design: v.pipe(
            v.object({}),
            v.description(
              'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
            ),
          ),
        }),
      ),
    ),
  getApiV1RecurringExpenses: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_expenses',
      tags: ['recurring_expenses'],
      summary: 'Gets a list of recurring_expenses',
      description:
        'Lists recurring_expenses, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the recurring_expenses, these are handled by the RecurringExpenseFilters class which defines the methods available',
      successDescription: 'A list of recurring_expenses',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['next_send_date|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RecurringExpenseSchema), meta: MetaSchema }))),
  postApiV1RecurringExpenses: oc
    .route({
      method: 'POST',
      path: '/api/v1/recurring_expenses',
      tags: ['recurring_expenses'],
      summary: 'Adds a recurring expense',
      description: 'Adds a recurring expense to a company',
      successDescription: 'Returns the saved recurring expense object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema }))),
  getApiV1RecurringExpensesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_expenses/{id}',
      tags: ['recurring_expenses'],
      summary: 'Shows a recurring expense',
      description: 'Displays a recurring expense by id',
      successDescription: 'Returns the recurring_expense object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema }))),
  putApiV1RecurringExpensesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/recurring_expenses/{id}',
      tags: ['recurring_expenses'],
      summary: 'Updates a recurring expense',
      description: 'Handles the updating of a recurring expense by id',
      successDescription: 'Returns the recurring expense object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema }))),
  deleteApiV1RecurringExpensesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/recurring_expenses/{id}',
      tags: ['recurring_expenses'],
      summary: 'Deletes a recurring expense',
      description: 'Handles the deletion of a recurring expense by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema }))),
  getApiV1RecurringExpensesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_expenses/{id}/edit',
      tags: ['recurring_expenses'],
      summary: 'Shows a recurring expense for editting',
      description: 'Displays a recurring expense by id',
      successDescription: 'Returns the recurring expense object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema }))),
  getApiV1RecurringExpensesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_expenses/create',
      tags: ['recurring_expenses'],
      summary: 'Gets a new blank recurring expense object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank recurring expense object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema }))),
  postApiV1RecurringExpensesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/recurring_expenses/bulk',
      tags: ['recurring_expenses'],
      summary: 'Performs bulk actions on an array of recurring_expenses',
      successDescription: 'The RecurringExpense User response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RecurringExpenseSchema) }))),
  postApiV1RecurringExpensesIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/recurring_expenses/{id}/upload',
      tags: ['recurring_expense'],
      summary: 'Uploads a document to a recurring_expense',
      description: 'Handles the uploading of a document to a recurring_expense',
      successDescription: 'Returns the RecurringExpense object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema }))),
  getApiV1RecurringQuotes: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_quotes',
      tags: ['recurring_quotes'],
      summary: 'Gets a list of recurring_quotes',
      description:
        'Lists recurring_quotes, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the recurring_quotes, these are handled by the RecurringQuoteFilters class which defines the methods available',
      successDescription: 'A list of recurring_quotes',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RecurringQuoteSchema), meta: MetaSchema }))),
  postApiV1RecurringQuotes: oc
    .route({
      method: 'POST',
      path: '/api/v1/recurring_quotes',
      tags: ['recurring_quotes'],
      summary: 'Adds a RecurringQuote',
      description: 'Adds an RecurringQuote to the system',
      successDescription: 'Returns the saved RecurringQuote object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the recurring quote'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        status_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The quote status variable'),
            v.metadata({ examples: ['4'] }),
          ),
        ),
        frequency_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The recurring quote frequency'),
            v.metadata({ examples: ['4'] }),
          ),
        ),
        remaining_cycles: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of quotes left to be generated'),
            v.metadata({ examples: [4] }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The recurringquote number - is a unique alpha numeric number per quote per company',
            ),
            v.metadata({ examples: ['INV_101'] }),
          ),
        ),
        po_number: v.optional(
          v.pipe(
            v.string(),
            v.description('The purchase order associated with this recurring quote'),
            v.metadata({ examples: ['PO-1234'] }),
          ),
        ),
        terms: v.optional(
          v.pipe(
            v.string(),
            v.description('The quote terms'),
            v.metadata({ examples: ['These are quote terms'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The public notes of the quote'),
            v.metadata({ examples: ['These are some public notes'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The private notes of the quote'),
            v.metadata({ examples: ['These are some private notes'] }),
          ),
        ),
        footer: v.optional(
          v.pipe(
            v.string(),
            v.description('The quote footer notes'),
            v.metadata({ examples: [''] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['2022-10-01'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Something custom'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(v.string(), v.description('A custom field value'), v.metadata({ examples: [''] })),
        ),
        custom_value4: v.optional(
          v.pipe(v.string(), v.description('A custom field value'), v.metadata({ examples: [''] })),
        ),
        tax_name1: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
        ),
        tax_name2: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
        ),
        tax_rate1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        tax_rate2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        tax_name3: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
        ),
        tax_rate3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        total_taxes: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The total taxes for the quote'),
            v.metadata({ examples: [10] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the quote'),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The quote amount'),
            v.metadata({ examples: [10] }),
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The quote balance'),
            v.metadata({ examples: [10] }),
          ),
        ),
        paid_to_date: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The amount paid on the quote to date'),
            v.metadata({ examples: [10] }),
          ),
        ),
        discount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The quote discount, can be an amount or a percentage'),
            v.metadata({ examples: [10] }),
          ),
        ),
        partial: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The deposit/partial amount'),
            v.metadata({ examples: [10] }),
          ),
        ),
        is_amount_discount: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag determining if the discount is an amount or a percentage'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if the quote has been deleted'),
            v.metadata({ examples: [true] }),
          ),
        ),
        uses_inclusive_taxes: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines the type of taxes used as either inclusive or exclusive'),
            v.metadata({ examples: [true] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.description('The date of the recurring quote, an empty string when not set'),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
        ),
        last_sent_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date the last quote was generated and sent, an empty string when not set',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
        ),
        next_send_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
        ),
        partial_due_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The due date for the deposit/partial amount, an empty string when not set',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
        ),
        custom_surcharge1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('First Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
        ),
        custom_surcharge2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Second Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
        ),
        custom_surcharge3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Third Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
        ),
        custom_surcharge4: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Fourth Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
        ),
        custom_surcharge_tax1: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax2: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax3: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax4: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        auto_bill: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
            ),
          ),
        ),
        auto_bill_enabled: v.optional(
          v.pipe(v.boolean(), v.description('True when auto_bill is always or optout')),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the recurring quote was created, as a Unix timestamp in seconds'),
          ),
        ),
        design_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hashed id of the design used to render the quotes this recurring quote generates',
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description('The documents attached to the recurring quote'),
          ),
        ),
        due_date_days: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
            ),
          ),
        ),
        entity_type: v.optional(
          v.pipe(v.string(), v.description('The type of the record, always "recurringQuote"')),
        ),
        exchange_rate: v.optional(
          v.pipe(
            v.number(),
            v.description('The exchange rate between the client currency and the company currency'),
          ),
        ),
        has_expenses: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
            ),
          ),
        ),
        has_tasks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
            ),
          ),
        ),
        invitations: v.optional(
          v.pipe(v.array(v.object({})), v.description('The invitations of the recurring quote')),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hashed id of the project the recurring quote belongs to; empty if none',
            ),
          ),
        ),
        recurring_dates: v.optional(
          v.pipe(
            v.array(v.object({})),
            v.description('The upcoming dates quotes are generated on'),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the subscription that created the recurring quote'),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hashed id of the vendor linked to the recurring quote; empty if none',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema }))),
  getApiV1RecurringQuotesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_quotes/create',
      tags: ['recurring_quotes'],
      summary: 'Gets a new blank RecurringQuote object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank RecurringQuote object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema }))),
  getApiV1RecurringQuotesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_quotes/{id}',
      tags: ['recurring_quotes'],
      summary: 'Shows an RecurringQuote',
      description: 'Displays an RecurringQuote by id',
      successDescription: 'Returns the RecurringQuote object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema }))),
  putApiV1RecurringQuotesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/recurring_quotes/{id}',
      tags: ['recurring_quotes'],
      summary: 'Updates an RecurringQuote',
      description: 'Handles the updating of an RecurringQuote by id',
      successDescription: 'Returns the RecurringQuote object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        status_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The quote status variable'),
            v.metadata({ examples: ['4'] }),
          ),
        ),
        frequency_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The recurring quote frequency'),
            v.metadata({ examples: ['4'] }),
          ),
        ),
        remaining_cycles: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of quotes left to be generated'),
            v.metadata({ examples: [4] }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The recurringquote number - is a unique alpha numeric number per quote per company',
            ),
            v.metadata({ examples: ['INV_101'] }),
          ),
        ),
        po_number: v.optional(
          v.pipe(
            v.string(),
            v.description('The purchase order associated with this recurring quote'),
            v.metadata({ examples: ['PO-1234'] }),
          ),
        ),
        terms: v.optional(
          v.pipe(
            v.string(),
            v.description('The quote terms'),
            v.metadata({ examples: ['These are quote terms'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The public notes of the quote'),
            v.metadata({ examples: ['These are some public notes'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The private notes of the quote'),
            v.metadata({ examples: ['These are some private notes'] }),
          ),
        ),
        footer: v.optional(
          v.pipe(
            v.string(),
            v.description('The quote footer notes'),
            v.metadata({ examples: [''] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['2022-10-01'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Something custom'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(v.string(), v.description('A custom field value'), v.metadata({ examples: [''] })),
        ),
        custom_value4: v.optional(
          v.pipe(v.string(), v.description('A custom field value'), v.metadata({ examples: [''] })),
        ),
        tax_name1: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
        ),
        tax_name2: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
        ),
        tax_rate1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        tax_rate2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        tax_name3: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: [''] })),
        ),
        tax_rate3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        total_taxes: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The total taxes for the quote'),
            v.metadata({ examples: [10] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the quote'),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The quote amount'),
            v.metadata({ examples: [10] }),
          ),
        ),
        balance: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The quote balance'),
            v.metadata({ examples: [10] }),
          ),
        ),
        paid_to_date: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The amount paid on the quote to date'),
            v.metadata({ examples: [10] }),
          ),
        ),
        discount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The quote discount, can be an amount or a percentage'),
            v.metadata({ examples: [10] }),
          ),
        ),
        partial: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The deposit/partial amount'),
            v.metadata({ examples: [10] }),
          ),
        ),
        is_amount_discount: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag determining if the discount is an amount or a percentage'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if the quote has been deleted'),
            v.metadata({ examples: [true] }),
          ),
        ),
        uses_inclusive_taxes: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines the type of taxes used as either inclusive or exclusive'),
            v.metadata({ examples: [true] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.description('The date of the recurring quote, an empty string when not set'),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
        ),
        last_sent_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date the last quote was generated and sent, an empty string when not set',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
        ),
        next_send_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
        ),
        partial_due_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The due date for the deposit/partial amount, an empty string when not set',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
        ),
        custom_surcharge1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('First Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
        ),
        custom_surcharge2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Second Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
        ),
        custom_surcharge3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Third Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
        ),
        custom_surcharge4: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Fourth Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
        ),
        custom_surcharge_tax1: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax2: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax3: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax4: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        auto_bill: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
            ),
          ),
        ),
        auto_bill_enabled: v.optional(
          v.pipe(v.boolean(), v.description('True when auto_bill is always or optout')),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the recurring quote was created, as a Unix timestamp in seconds'),
          ),
        ),
        design_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hashed id of the design used to render the quotes this recurring quote generates',
            ),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(DocumentSchema),
            v.description('The documents attached to the recurring quote'),
          ),
        ),
        due_date_days: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
            ),
          ),
        ),
        entity_type: v.optional(
          v.pipe(v.string(), v.description('The type of the record, always "recurringQuote"')),
        ),
        exchange_rate: v.optional(
          v.pipe(
            v.number(),
            v.description('The exchange rate between the client currency and the company currency'),
          ),
        ),
        has_expenses: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
            ),
          ),
        ),
        has_tasks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
            ),
          ),
        ),
        invitations: v.optional(
          v.pipe(v.array(v.object({})), v.description('The invitations of the recurring quote')),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hashed id of the project the recurring quote belongs to; empty if none',
            ),
          ),
        ),
        recurring_dates: v.optional(
          v.pipe(
            v.array(v.object({})),
            v.description('The upcoming dates quotes are generated on'),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the subscription that created the recurring quote'),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hashed id of the vendor linked to the recurring quote; empty if none',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema }))),
  deleteApiV1RecurringQuotesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/recurring_quotes/{id}',
      tags: ['recurring_quotes'],
      summary: 'Deletes a RecurringQuote',
      description: 'Handles the deletion of an RecurringQuote by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema }))),
  getApiV1RecurringQuotesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_quotes/{id}/edit',
      tags: ['recurring_quotes'],
      summary: 'Shows an RecurringQuote for editting',
      description: 'Displays an RecurringQuote by id',
      successDescription: 'Returns the RecurringQuote object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema }))),
  postApiV1RecurringQuotesIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/recurring_quotes/{id}/upload',
      tags: ['Recurring Quotes'],
      summary: 'Add recurring quote document',
      description:
        'Uploads one or more documents and attaches them to the recurring quote, then returns the recurring quote',
      successDescription: 'Returns the RecurringQuote object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema }))),
  postApiV1RecurringQuotesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/recurring_quotes/bulk',
      tags: ['recurring_quotes'],
      summary: 'Performs bulk actions on an array of recurring_quotes',
      successDescription: 'The RecurringQuote response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RecurringQuoteSchema) }))),
  postApiV1ReportsContacts: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/contacts',
      tags: ['reports'],
      summary: 'Contact reports',
      description: 'Export contact reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsClients: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/clients',
      tags: ['reports'],
      summary: 'Client reports',
      description: 'Export client reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsCredits: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/credits',
      tags: ['reports'],
      summary: 'Credit reports',
      description: 'Export credit reports',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsDocuments: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/documents',
      tags: ['reports'],
      summary: 'Document reports',
      description: 'Export document reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsExpenses: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/expenses',
      tags: ['reports'],
      summary: 'Expense reports',
      description: 'Export expense reports',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsInvoiceItems: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/invoice_items',
      tags: ['reports'],
      summary: 'Invoice item reports',
      description: 'Export invoice item reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsInvoices: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/invoices',
      tags: ['reports'],
      summary: 'Invoice reports',
      description: 'Export invoice reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsPayments: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/payments',
      tags: ['reports'],
      summary: 'Payment reports',
      description: 'Export payment reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsProducts: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/products',
      tags: ['reports'],
      summary: 'Product reports',
      description: 'Export product reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsProductSales: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/product_sales',
      tags: ['reports'],
      summary: 'Product Salesreports',
      description: 'Export product sales reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsProfitloss: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/profitloss',
      tags: ['reports'],
      summary: 'Profit loss reports',
      description: 'Profit loss report',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsQuoteItems: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/quote_items',
      tags: ['reports'],
      summary: 'Quote item reports',
      description: 'Export Quote item reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsQuotes: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/quotes',
      tags: ['reports'],
      summary: 'Quote reports',
      description: 'Export quote reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsRecurringInvoices: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/recurring_invoices',
      tags: ['reports'],
      summary: 'Recurring Invoice reports',
      description: 'Export recurring invoice reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsTasks: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/tasks',
      tags: ['reports'],
      summary: 'Task reports',
      description: 'Export task reports',
      successDescription: 'success',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsActivities: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/activities',
      tags: ['reports'],
      summary: 'Activity reports',
      description: 'Export activity reports',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsClientContacts: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/client_contacts',
      tags: ['reports'],
      summary: 'Client contact reports',
      description: 'Export client contact reports',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsArDetailReport: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/ar_detail_report',
      tags: ['reports'],
      summary: 'AR detail report',
      description: 'Export AR detail report',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsArSummaryReport: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/ar_summary_report',
      tags: ['reports'],
      summary: 'AR summary report',
      description: 'Export AR summary report',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsClientBalanceReport: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/client_balance_report',
      tags: ['reports'],
      summary: 'Client balance report',
      description: 'Export client balance report',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsClientSalesReport: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/client_sales_report',
      tags: ['reports'],
      summary: 'Client sales report',
      description: 'Export client sales report',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsTaxSummaryReport: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/tax_summary_report',
      tags: ['reports'],
      summary: 'Tax summary report',
      description: 'Export tax summary report',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsTaxPeriodReport: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/tax_period_report',
      tags: ['reports'],
      summary: 'Tax period report',
      description: 'Export tax period report',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsUserSalesReport: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/user_sales_report',
      tags: ['reports'],
      summary: 'User sales report',
      description: 'Export user sales report',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsProjects: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/projects',
      tags: ['reports'],
      summary: 'Project reports',
      description: 'Export project reports',
      successDescription: 'success',
    })
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsPreviewHash: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/preview/{hash}',
      tags: ['reports'],
      summary: 'Report preview',
      description: 'Preview a report by hash',
      successDescription: 'success',
    })
    .input(v.object({ hash: v.string() })),
  postApiV1ExportsPreviewHash: oc
    .route({
      method: 'POST',
      path: '/api/v1/exports/preview/{hash}',
      tags: ['reports'],
      summary: 'Export preview',
      description: 'Preview an export by hash',
      successDescription: 'success',
    })
    .input(v.object({ hash: v.string() })),
  postApiV1SelfUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/self-update',
      tags: ['update'],
      summary: 'Performs a system update',
      description: 'Performs a system update',
      successDescription: 'Success/failure response',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    ),
  postApiV1SelfUpdateCheckVersion: oc.route({
    method: 'POST',
    path: '/api/v1/self-update/check_version',
    tags: ['update'],
    summary: 'Check for available update',
    description: 'Checks for an available system update',
    successDescription: 'Version check response',
  }),
  getApiV1Statics: oc
    .route({
      method: 'GET',
      path: '/api/v1/statics',
      tags: ['statics'],
      summary: 'Gets a list of statics',
      description: 'Lists all statics',
      successDescription: 'A list of static data',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          industries: v.array(TagAssignmentSchema),
          countries: v.array(
            v.partial(
              v.object({
                id: v.string(),
                capital: v.nullable(v.string()),
                citizenship: v.string(),
                country_code: v.string(),
                currency: v.nullable(v.string()),
                currency_code: v.nullable(v.string()),
                currency_sub_unit: v.nullable(v.string()),
                full_name: v.nullable(v.string()),
                iso_3166_2: v.string(),
                iso_3166_3: v.string(),
                name: v.string(),
                region_code: v.string(),
                sub_region_code: v.string(),
                eea: v.boolean(),
                swap_postal_code: v.boolean(),
                swap_currency_symbol: v.boolean(),
                thousand_separator: v.string(),
                decimal_separator: v.string(),
              }),
            ),
          ),
          payment_types: v.array(
            v.partial(
              v.object({
                id: v.string(),
                name: v.string(),
                gateway_type_id: v.nullable(v.pipe(v.number(), v.integer())),
              }),
            ),
          ),
          languages: v.array(
            v.partial(v.object({ id: v.string(), name: v.string(), locale: v.string() })),
          ),
          currencies: v.array(
            v.partial(
              v.object({
                id: v.string(),
                name: v.string(),
                symbol: v.string(),
                precision: v.pipe(v.number(), v.integer()),
                thousand_separator: v.string(),
                decimal_separator: v.string(),
                code: v.string(),
                swap_currency_symbol: v.boolean(),
                exchange_rate: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          sizes: v.array(TagAssignmentSchema),
          datetime_formats: v.array(
            v.partial(
              v.object({
                id: v.string(),
                format: v.string(),
                format_moment: v.string(),
                format_dart: v.string(),
              }),
            ),
          ),
          gateways: v.array(
            v.partial(
              v.object({
                id: v.string(),
                name: v.string(),
                key: v.string(),
                provider: v.string(),
                visible: v.boolean(),
                sort_order: v.pipe(v.number(), v.integer()),
                site_url: v.nullable(v.string()),
                is_offsite: v.boolean(),
                is_secure: v.boolean(),
                fields: v.string(),
                default_gateway_type_id: v.string(),
                created_at: v.pipe(v.number(), v.integer()),
                updated_at: v.pipe(v.number(), v.integer()),
                options: v.any(),
              }),
            ),
          ),
          timezones: v.array(
            v.partial(
              v.object({
                id: v.string(),
                name: v.string(),
                location: v.string(),
                utc_offset: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          date_formats: v.array(
            v.partial(
              v.object({
                id: v.string(),
                format: v.string(),
                format_moment: v.string(),
                format_dart: v.string(),
              }),
            ),
          ),
          templates: v.partial(
            v.object({
              invoice: v.partial(v.object({ subject: v.string(), body: v.string() })),
              quote: v.partial(v.object({ subject: v.string(), body: v.string() })),
              payment: v.partial(v.object({ subject: v.string(), body: v.string() })),
              payment_failed: v.partial(v.object({ subject: v.string(), body: v.string() })),
              quote_reminder1: v.partial(v.object({ subject: v.string(), body: v.string() })),
              reminder1: v.partial(v.object({ subject: v.string(), body: v.string() })),
              reminder2: v.partial(v.object({ subject: v.string(), body: v.string() })),
              reminder3: v.partial(v.object({ subject: v.string(), body: v.string() })),
              reminder_endless: v.partial(v.object({ subject: v.string(), body: v.string() })),
              statement: v.partial(v.object({ subject: v.string(), body: v.string() })),
              purchase_order: v.partial(v.object({ subject: v.string(), body: v.string() })),
              partial_payment: v.partial(v.object({ subject: v.string(), body: v.string() })),
            }),
          ),
          bulk_updates: v.partial(
            v.object({
              client: v.array(v.string()),
              expense: v.array(v.string()),
              recurring_invoice: v.array(v.string()),
              task: v.array(v.string()),
            }),
          ),
          license_key: v.pipe(
            v.union([v.string(), v.literal(false)]),
            v.description(
              'Self-hosted only: the configured license key, or false when none is set',
            ),
          ),
        }),
      ),
    ),
  getApiV1Subscriptions: oc
    .route({
      method: 'GET',
      path: '/api/v1/subscriptions',
      tags: ['subscriptions'],
      summary: 'Gets a list of subscriptions',
      description: 'Lists subscriptions.',
      successDescription: 'A list of subscriptions',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['created_at|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(SubscriptionSchema), meta: MetaSchema }))),
  postApiV1Subscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions',
      tags: ['subscriptions'],
      summary: 'Adds a subscriptions',
      description: 'Adds an subscriptions to the system',
      successDescription: 'Returns the saved subscriptions object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier for the subscription'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier for the user associated with the subscription'),
            v.metadata({ examples: ['Ua6Rw4pVbS'] }),
          ),
        ),
        frequency_id: v.optional(
          v.pipe(
            v.string(),
            v.description('integer const representation of the frequency'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        auto_bill: v.optional(
          v.pipe(v.string(), v.description('enum setting'), v.metadata({ examples: ['always'] })),
        ),
        promo_code: v.optional(
          v.pipe(
            v.string(),
            v.description('Promotional code applied to the subscription'),
            v.metadata({ examples: ['PROMOCODE4U'] }),
          ),
        ),
        promo_discount: v.optional(
          v.pipe(
            v.number(),
            v.description('Discount percentage or amount applied to the subscription'),
            v.metadata({ examples: [10] }),
          ),
        ),
        is_amount_discount: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the discount is a fixed amount'),
            v.metadata({ examples: [true] }),
          ),
        ),
        allow_cancellation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription can be cancelled'),
            v.metadata({ examples: [true] }),
          ),
        ),
        per_seat_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription pricing is per seat'),
            v.metadata({ examples: [true] }),
          ),
        ),
        currency_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the currency used in the subscription, an empty string when not set',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        max_seats_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of seats allowed for the subscription'),
            v.metadata({ examples: [100] }),
          ),
        ),
        trial_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription has a trial period'),
            v.metadata({ examples: [true] }),
          ),
        ),
        trial_duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Duration of the trial period in days'),
            v.metadata({ examples: [14] }),
          ),
        ),
        allow_query_overrides: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether query overrides are allowed for the subscription'),
            v.metadata({ examples: [true] }),
          ),
        ),
        allow_plan_changes: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether plan changes are allowed for the subscription'),
            v.metadata({ examples: [true] }),
          ),
        ),
        refund_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of days within which refunds can be requested'),
            v.metadata({ examples: [30] }),
          ),
        ),
        webhook_configuration: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
            ),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription has been deleted'),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hashed id of the user the subscription is assigned to; empty if none',
            ),
          ),
        ),
        company_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the company the subscription belongs to'),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the group settings applied to clients who subscribe'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the subscription, shown in the billing portal'),
          ),
        ),
        optional_product_ids: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma separated list of the hashed ids of optional one-off products'),
          ),
        ),
        optional_recurring_product_ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma separated list of the hashed ids of optional recurring products',
            ),
          ),
        ),
        plan_map: v.optional(
          v.pipe(v.string(), v.description('Deprecated, always an empty string')),
        ),
        price: v.optional(
          v.pipe(
            v.number(),
            v.description('The price charged in the billing portal when no promo code is applied'),
          ),
        ),
        product_ids: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma separated list of the hashed ids of one-off products'),
          ),
        ),
        promo_price: v.optional(
          v.pipe(
            v.number(),
            v.description('The price charged in the billing portal once the promo_code is entered'),
          ),
        ),
        purchase_page: v.optional(
          v.pipe(v.string(), v.description('The client portal URL to purchase the subscription')),
        ),
        recurring_product_ids: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma separated list of the hashed ids of recurring products'),
          ),
        ),
        registration_required: v.optional(
          v.pipe(v.boolean(), v.description('Whether clients have to register before purchasing')),
        ),
        remaining_cycles: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of billing cycles, -1 for endless'),
          ),
        ),
        steps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
            ),
          ),
        ),
        use_inventory_management: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the billing portal checks product stock and blocks products that are out of stock',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema }))),
  getApiV1SubscriptionsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/subscriptions/create',
      tags: ['subscriptions'],
      summary: 'Gets a new blank subscriptions object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank subscriptions object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema }))),
  getApiV1SubscriptionsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/subscriptions/{id}',
      tags: ['subscriptions'],
      summary: 'Shows an subscriptions',
      description: 'Displays an subscriptions by id',
      successDescription: 'Returns the Subscription object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema }))),
  putApiV1SubscriptionsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/subscriptions/{id}',
      tags: ['subscriptions'],
      summary: 'Updates an subscriptions',
      description: 'Handles the updating of an subscriptions by id',
      successDescription: 'Returns the subscriptions object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier for the user associated with the subscription'),
            v.metadata({ examples: ['Ua6Rw4pVbS'] }),
          ),
        ),
        frequency_id: v.optional(
          v.pipe(
            v.string(),
            v.description('integer const representation of the frequency'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        auto_bill: v.optional(
          v.pipe(v.string(), v.description('enum setting'), v.metadata({ examples: ['always'] })),
        ),
        promo_code: v.optional(
          v.pipe(
            v.string(),
            v.description('Promotional code applied to the subscription'),
            v.metadata({ examples: ['PROMOCODE4U'] }),
          ),
        ),
        promo_discount: v.optional(
          v.pipe(
            v.number(),
            v.description('Discount percentage or amount applied to the subscription'),
            v.metadata({ examples: [10] }),
          ),
        ),
        is_amount_discount: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the discount is a fixed amount'),
            v.metadata({ examples: [true] }),
          ),
        ),
        allow_cancellation: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription can be cancelled'),
            v.metadata({ examples: [true] }),
          ),
        ),
        per_seat_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription pricing is per seat'),
            v.metadata({ examples: [true] }),
          ),
        ),
        currency_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the currency used in the subscription, an empty string when not set',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        max_seats_limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of seats allowed for the subscription'),
            v.metadata({ examples: [100] }),
          ),
        ),
        trial_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription has a trial period'),
            v.metadata({ examples: [true] }),
          ),
        ),
        trial_duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Duration of the trial period in days'),
            v.metadata({ examples: [14] }),
          ),
        ),
        allow_query_overrides: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether query overrides are allowed for the subscription'),
            v.metadata({ examples: [true] }),
          ),
        ),
        allow_plan_changes: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether plan changes are allowed for the subscription'),
            v.metadata({ examples: [true] }),
          ),
        ),
        refund_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of days within which refunds can be requested'),
            v.metadata({ examples: [30] }),
          ),
        ),
        webhook_configuration: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
            ),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription has been deleted'),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hashed id of the user the subscription is assigned to; empty if none',
            ),
          ),
        ),
        company_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the company the subscription belongs to'),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the group settings applied to clients who subscribe'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the subscription, shown in the billing portal'),
          ),
        ),
        optional_product_ids: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma separated list of the hashed ids of optional one-off products'),
          ),
        ),
        optional_recurring_product_ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma separated list of the hashed ids of optional recurring products',
            ),
          ),
        ),
        plan_map: v.optional(
          v.pipe(v.string(), v.description('Deprecated, always an empty string')),
        ),
        price: v.optional(
          v.pipe(
            v.number(),
            v.description('The price charged in the billing portal when no promo code is applied'),
          ),
        ),
        product_ids: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma separated list of the hashed ids of one-off products'),
          ),
        ),
        promo_price: v.optional(
          v.pipe(
            v.number(),
            v.description('The price charged in the billing portal once the promo_code is entered'),
          ),
        ),
        purchase_page: v.optional(
          v.pipe(v.string(), v.description('The client portal URL to purchase the subscription')),
        ),
        recurring_product_ids: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma separated list of the hashed ids of recurring products'),
          ),
        ),
        registration_required: v.optional(
          v.pipe(v.boolean(), v.description('Whether clients have to register before purchasing')),
        ),
        remaining_cycles: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of billing cycles, -1 for endless'),
          ),
        ),
        steps: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
            ),
          ),
        ),
        use_inventory_management: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the billing portal checks product stock and blocks products that are out of stock',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema }))),
  deleteApiV1SubscriptionsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/subscriptions/{id}',
      tags: ['subscriptions'],
      summary: 'Deletes a subscriptions',
      description: 'Handles the deletion of an subscriptions by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema }))),
  getApiV1SubscriptionsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/subscriptions/{id}/edit',
      tags: ['subscriptions'],
      summary: 'Shows an subscriptions for editting',
      description: 'Displays an subscriptions by id',
      successDescription: 'Returns the invoice object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema }))),
  postApiV1SubscriptionsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions/bulk',
      tags: ['subscriptions'],
      summary: 'Performs bulk actions on an array of subscriptions',
      successDescription: 'The Subscription response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(SubscriptionSchema) }))),
  getApiV1Scheduler: oc.route({
    method: 'GET',
    path: '/api/v1/scheduler',
    tags: ['scheduler'],
    summary: 'Get scheduler status',
    description: 'Returns the task scheduler status and job list',
    successDescription: 'Scheduler status response',
  }),
  postApiV1SupportMessagesSend: oc
    .route({
      method: 'POST',
      path: '/api/v1/support/messages/send',
      tags: ['support'],
      summary: 'Sends a support message to Invoice Ninja team',
      description: 'Allows a user to send a support message to the Invoice Ninja Team',
      successDescription: 'Success',
    })
    .input(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('The support message')) })),
    )
    .output(
      v.array(
        v.pipe(v.string(), v.description('Server response'), v.metadata({ examples: ['success'] })),
      ),
    ),
  getApiV1SystemLogs: oc
    .route({
      method: 'GET',
      path: '/api/v1/system_logs',
      tags: ['system_logs'],
      summary: 'Gets a list of system logs',
      description:
        'Lists system logs, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the system logs, these are handled by the SystemLogFilters class which defines the methods available',
      successDescription: 'A list of system logs',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['created_at|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(SystemLogSchema), meta: MetaSchema }))),
  getApiV1SystemLogsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/system_logs/{id}',
      tags: ['system_logs'],
      summary: 'Shows a system_logs',
      description: 'Displays a system_logs by id',
      successDescription: 'Returns the system_logs object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(SystemLogSchema),
  getApiV1TaskSchedulers: oc
    .route({
      method: 'GET',
      path: '/api/v1/task_schedulers',
      tags: ['task_schedulers'],
      summary: 'Task Scheduler Index',
      description: 'Get all schedulers with associated jobs',
      successDescription: 'success',
    })
    .output(v.partial(v.object({ data: v.array(TaskSchedulerSchema) }))),
  postApiV1TaskSchedulers: oc
    .route({
      method: 'POST',
      path: '/api/v1/task_schedulers',
      tags: ['task_schedulers'],
      summary: 'Create task scheduler with job ',
      description:
        'Create task scheduler with a job (action(job) request should be sent via request also. Example: We want client report to be job which will be run\n     * multiple times, we should send the same parameters in the request as we would send if we wanted to get report, see example',
      successDescription: 'success',
    })
    .input(TaskSchedulerSchemaSchema)
    .output(v.partial(v.object({ data: TaskSchedulerSchema }))),
  getApiV1TaskSchedulersCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/task_schedulers/create',
      tags: ['task_schedulers'],
      summary: 'Gets a new blank scheduler object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank scheduler object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchedulerSchema }))),
  getApiV1TaskSchedulersId: oc
    .route({
      method: 'GET',
      path: '/api/v1/task_schedulers/{id}',
      tags: ['task_schedulers'],
      summary: 'Show given scheduler',
      description: 'Get scheduler with associated job',
      successDescription: 'success',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaskSchedulerSchema }))),
  putApiV1TaskSchedulersId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/task_schedulers/{id}',
      tags: ['task_schedulers'],
      summary: 'Update task scheduler ',
      description: 'Update task scheduler',
      successDescription: 'success',
    })
    .input(
      v.object({
        id: v.string(),
        paused: v.optional(
          v.pipe(
            v.boolean(),
            v.description('The scheduler paused state'),
            v.metadata({ examples: [false] }),
          ),
        ),
        repeat_every: v.optional(
          v.pipe(
            v.string(),
            v.description('Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)'),
            v.metadata({ examples: ['DAY'] }),
          ),
        ),
        start_from: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp when we should start the scheduler, default is today'),
            v.metadata({ examples: [1652898504] }),
          ),
        ),
        job: v.optional(
          v.pipe(
            v.string(),
            v.description('Job, we can find list of available jobs in Scheduler model'),
            v.metadata({ examples: ['create_credit_report'] }),
          ),
        ),
        date_range: v.optional(
          v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
        ),
        date_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2022-10-31'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2022-10-31'] }),
          ),
        ),
        report_keys: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchedulerSchema }))),
  deleteApiV1TaskSchedulersId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/task_schedulers/{id}',
      tags: ['task_schedulers'],
      summary: 'Destroy Task Scheduler',
      description: 'Destroy task scheduler and its associated job',
      successDescription: 'success',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaskSchedulerSchema }))),
  getApiV1TaskSchedulersIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/task_schedulers/{id}/edit',
      tags: ['task_schedulers'],
      summary: 'Shows a task scheduler for editing',
      description: 'Get scheduler with associated job',
      successDescription: 'success',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaskSchedulerSchema }))),
  postApiV1TaskSchedulersBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/task_schedulers/bulk',
      tags: ['task_schedulers'],
      summary: 'Performs bulk actions on an array of task_schedulers',
      successDescription: 'The TaskSchedule response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskSchedulerSchema) }))),
  getApiV1TaskStatuses: oc
    .route({
      method: 'GET',
      path: '/api/v1/task_statuses',
      tags: ['task_status'],
      summary: 'Gets a list of task statuses',
      description: 'Lists task statuses',
      successDescription: 'A list of task statuses',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['sort_order|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskStatusSchema), meta: MetaSchema }))),
  postApiV1TaskStatuses: oc
    .route({
      method: 'POST',
      path: '/api/v1/task_statuses',
      tags: ['task_status'],
      summary: 'Adds a TaskStatus',
      description: 'Adds a TaskStatusto the system',
      successDescription: 'Returns the saved TaskStatus object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The task status hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The task status name'),
            v.metadata({ examples: ['Backlog'] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('The task status color - hex value'),
            v.metadata({ examples: ['#000000'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234], readOnly: true }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean flag determining if the task status has been deleted'),
            v.metadata({ examples: [true], readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234], readOnly: true }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234], readOnly: true }),
          ),
        ),
        status_order: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The sort order of the status, null when the statuses have not been sorted',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema }))),
  getApiV1TaskStatusesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/task_statuses/create',
      tags: ['task_status'],
      summary: 'Gets a new blank TaskStatus object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank TaskStatus object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema }))),
  getApiV1TaskStatusesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/task_statuses/{id}',
      tags: ['task_status'],
      summary: 'Shows a TaskStatus Term',
      description: 'Displays an TaskStatusby id',
      successDescription: 'Returns the TaskStatusobject',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema }))),
  putApiV1TaskStatusesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/task_statuses/{id}',
      tags: ['task_status'],
      summary: 'Updates a TaskStatus Term',
      description: 'Handles the updating of an TaskStatus Termby id',
      successDescription: 'Returns the TaskStatusobject',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The task status name'),
            v.metadata({ examples: ['Backlog'] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('The task status color - hex value'),
            v.metadata({ examples: ['#000000'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234], readOnly: true }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean flag determining if the task status has been deleted'),
            v.metadata({ examples: [true], readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234], readOnly: true }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234], readOnly: true }),
          ),
        ),
        status_order: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The sort order of the status, null when the statuses have not been sorted',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema }))),
  deleteApiV1TaskStatusesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/task_statuses/{id}',
      tags: ['task_status'],
      summary: 'Deletes a TaskStatus Term',
      description: 'Handles the deletion of an TaskStatus by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema }))),
  getApiV1TaskStatusesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/task_statuses/{id}/edit',
      tags: ['task_status'],
      summary: 'Shows an TaskStatusfor editting',
      description: 'Displays an TaskStatusby id',
      successDescription: 'Returns the TaskStatus object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema }))),
  postApiV1TaskStatusesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/task_statuses/bulk',
      tags: ['task_status'],
      summary: 'Performs bulk actions on an array of task statuses',
      successDescription: 'The TaskStatus Terms response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskStatusSchema) }))),
  getApiV1TaxRates: oc
    .route({
      method: 'GET',
      path: '/api/v1/tax_rates',
      tags: ['tax_rates'],
      summary: 'Gets a list of tax_rates',
      description: 'Lists tax rates',
      successDescription: 'A list of tax_rates',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaxRateSchema), meta: MetaSchema }))),
  postApiV1TaxRates: oc
    .route({
      method: 'POST',
      path: '/api/v1/tax_rates',
      tags: ['tax_rates'],
      summary: 'Adds a tax rate',
      description: 'Adds a tax rate to the company. Administrator only.',
      successDescription: 'Returns the TaxRate object',
    })
    .input(TaxRateRequestSchema)
    .output(v.partial(v.object({ data: TaxRateSchema }))),
  getApiV1TaxRatesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/tax_rates/create',
      tags: ['tax_rates'],
      summary: 'Gets a new blank Tax Rate object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank Tax Rate object',
    })
    .output(v.partial(v.object({ data: TaxRateSchema }))),
  getApiV1TaxRatesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/tax_rates/{id}',
      tags: ['tax_rates'],
      summary: 'Shows a Tax Rate',
      description: 'Displays an TaxRate by id',
      successDescription: 'Returns the Tax Rate object',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaxRateSchema }))),
  putApiV1TaxRatesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/tax_rates/{id}',
      tags: ['tax_rates'],
      summary: 'Updates a tax rate',
      description: 'Handles the updating of a tax rate by id',
      successDescription: 'Returns the TaxRate object',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
        ),
        rate: v.optional(
          v.pipe(v.number(), v.description('The tax rate'), v.metadata({ examples: [10] })),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean flag determining if the tax has been deleted'),
            v.metadata({ examples: [true] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the tax rate was created, as a Unix timestamp in seconds'),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the tax rate was last changed, as a Unix timestamp in seconds'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TaxRateSchema }))),
  deleteApiV1TaxRatesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tax_rates/{id}',
      tags: ['tax_rates'],
      summary: 'Deletes a TaxRate',
      description: 'Handles the deletion of an TaxRate by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaxRateSchema }))),
  getApiV1TaxRatesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/tax_rates/{id}/edit',
      tags: ['tax_rates'],
      summary: 'Shows a Tax Rate for editting',
      description: 'Displays a Tax Rate by id',
      successDescription: 'Returns the Tax Rate object',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaxRateSchema }))),
  postApiV1TaxRatesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/tax_rates/bulk',
      tags: ['tax_rates'],
      summary: 'Performs bulk actions on an array of TaxRates',
      successDescription: 'The TaxRate List response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaxRateSchema) }))),
  postApiV1Templates: oc
    .route({
      method: 'POST',
      path: '/api/v1/templates',
      tags: ['templates'],
      summary: 'Returns a entity template with the template variables replaced with the Entities',
      description:
        'Returns a entity template with the template variables replaced with the Entities',
      successDescription: 'The template response',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        subject: v.optional(v.pipe(v.string(), v.description('The email template subject'))),
        body: v.optional(v.pipe(v.string(), v.description('The email template body'))),
      }),
    )
    .output(
      v.partial(
        v.object({
          subject: v.string(),
          body: v.string(),
          wrapper: v.string(),
          raw_body: v.string(),
          raw_subject: v.string(),
        }),
      ),
    ),
  postApiV1TemplatesPreviewHash: oc
    .route({
      method: 'POST',
      path: '/api/v1/templates/preview/{hash}',
      tags: ['templates'],
      summary: 'Preview template by hash',
      description: 'Returns a template preview for the given hash',
      successDescription: 'Template preview response',
    })
    .input(v.object({ hash: v.string() })),
  postApiV1Search: oc
    .route({
      method: 'POST',
      path: '/api/v1/search',
      tags: ['search'],
      summary: 'Search',
      description: 'Performs a search across entities',
      successDescription: 'Search results',
    })
    .input(v.object({}))
    .output(
      v.partial(
        v.object({
          clients: v.array(
            v.partial(
              v.object({ name: v.string(), type: v.string(), id: v.string(), path: v.string() }),
            ),
          ),
          client_contacts: v.array(
            v.partial(
              v.object({ name: v.string(), type: v.string(), id: v.string(), path: v.string() }),
            ),
          ),
          invoices: v.array(
            v.partial(
              v.object({ name: v.string(), type: v.string(), id: v.string(), path: v.string() }),
            ),
          ),
          projects: v.array(
            v.partial(
              v.object({ name: v.string(), type: v.string(), id: v.string(), path: v.string() }),
            ),
          ),
          settings: v.array(
            v.partial(
              v.object({
                name: v.string(),
                heading: v.string(),
                type: v.string(),
                id: v.string(),
                path: v.string(),
                keywords: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
  getApiV1Tokens: oc
    .route({
      method: 'GET',
      path: '/api/v1/tokens',
      tags: ['tokens'],
      summary: 'Gets a list of company tokens',
      description:
        'Lists company tokens.\n     *\n     *   Query parameters can be added to performed more fine grained filtering of the tokens, these are handled by the TokenFilters class which defines the methods available',
      successDescription: 'A list of tokens',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CompanyTokenSchema), meta: MetaSchema }))),
  postApiV1Tokens: oc
    .route({
      method: 'POST',
      path: '/api/v1/tokens',
      tags: ['tokens'],
      summary: 'Adds a token',
      description: 'Adds an token to a company',
      successDescription: 'Returns the saved token object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The token name'),
            v.metadata({ examples: ['Token Name'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description('The token value'),
            v.metadata({ examples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'] }),
          ),
        ),
        is_system: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines whether the token is created by the system rather than a user',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the API token was created, as a Unix timestamp in seconds'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The company token hashed id'))),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the company token has been deleted')),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the API token was last changed, as a Unix timestamp in seconds'),
          ),
        ),
        user_id: v.optional(
          v.pipe(v.string(), v.description('The hashed id of the user the token belongs to')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema }))),
  getApiV1TokensId: oc
    .route({
      method: 'GET',
      path: '/api/v1/tokens/{id}',
      tags: ['tokens'],
      summary: 'Shows a token',
      description: 'Displays a token by id',
      successDescription: 'Returns the token object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema }))),
  putApiV1TokensId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/tokens/{id}',
      tags: ['tokens'],
      summary: 'Updates a token',
      description: 'Handles the updating of a token by id',
      successDescription: 'Returns the token object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The token name'),
            v.metadata({ examples: ['Token Name'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description('The token value'),
            v.metadata({ examples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'] }),
          ),
        ),
        is_system: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines whether the token is created by the system rather than a user',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the API token was created, as a Unix timestamp in seconds'),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the company token has been deleted')),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the API token was last changed, as a Unix timestamp in seconds'),
          ),
        ),
        user_id: v.optional(
          v.pipe(v.string(), v.description('The hashed id of the user the token belongs to')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema }))),
  deleteApiV1TokensId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tokens/{id}',
      tags: ['tokens'],
      summary: 'Deletes a token',
      description: 'Handles the deletion of a token by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema }))),
  getApiV1TokensIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/tokens/{id}/edit',
      tags: ['tokens'],
      summary: 'Shows a token for editting',
      description: 'Displays a token by id',
      successDescription: 'Returns the token object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema }))),
  getApiV1TokensCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/tokens/create',
      tags: ['tokens'],
      summary: 'Gets a new blank token object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank token object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema }))),
  postApiV1TokensBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/tokens/bulk',
      tags: ['tokens'],
      summary: 'Performs bulk actions on an array of tokens',
      successDescription: 'The Token response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CompanyTokenSchema) }))),
  getApiV1Users: oc
    .route({
      method: 'GET',
      path: '/api/v1/users',
      tags: ['users'],
      summary: 'Gets a list of users',
      description:
        'Lists users, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the users, these are handled by the UserFilters class which defines the methods available',
      successDescription: 'A list of users',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['first_name|asc', 'email|asc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(UserSchema), meta: MetaSchema }))),
  postApiV1Users: oc
    .route({
      method: 'POST',
      path: '/api/v1/users',
      tags: ['users'],
      summary: 'Adds a User',
      description: 'Adds an User to the system',
      successDescription: 'Returns the saved User object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: UserSchema }))),
  getApiV1UsersCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/create',
      tags: ['users'],
      summary: 'Gets a new blank User object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank User object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: UserSchema }))),
  getApiV1UsersId: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/{id}',
      tags: ['users'],
      summary: 'Shows an User',
      description: 'Displays an User by id',
      successDescription: 'Returns the User object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: UserSchema }))),
  putApiV1UsersId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/users/{id}',
      tags: ['users'],
      summary: 'Updates an User',
      description: 'Handles the updating of an User by id',
      successDescription: 'Returns the User object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: UserSchema }))),
  postApiV1UsersBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/bulk',
      tags: ['users'],
      summary: 'Performs bulk actions on an array of users',
      successDescription: 'The User response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(UserSchema) }))),
  deleteApiV1UsersUserDetachFromCompany: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/users/{user}/detach_from_company',
      tags: ['users'],
      summary: 'Detach an existing user to a company',
      description: 'Detach an existing user from a company',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        user: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1UsersUserInvite: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{user}/invite',
      tags: ['users'],
      summary: 'Reconfirm an existing user to a company',
      description: 'Reconfirm an existing user from a company',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        user: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1UserUserReconfirm: oc
    .route({
      method: 'POST',
      path: '/api/v1/user/{user}/reconfirm',
      tags: ['users'],
      summary: 'Reconfirm an existing user to a company',
      description: 'Reconfirm an existing user from a company',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        user: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  getWebcron: oc.route({
    method: 'GET',
    path: '/webcron',
    tags: ['webcron'],
    summary: 'Executes the task scheduler via a webcron service',
    description: 'Executes the task scheduler via a webcron service',
    successDescription: 'Success response',
  }),
  getApiV1Webhooks: oc
    .route({
      method: 'GET',
      path: '/api/v1/webhooks',
      tags: ['webhooks'],
      summary: 'Gets a list of Webhooks',
      description:
        'Lists Webhooks, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the Webhooks, these are handled by the WebhookFilters class which defines the methods available',
      successDescription: 'A list of Webhooks',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['created_at|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(WebhookSchema), meta: MetaSchema }))),
  postApiV1Webhooks: oc
    .route({
      method: 'POST',
      path: '/api/v1/webhooks',
      tags: ['webhooks'],
      summary: 'Adds a Webhook',
      description: 'Adds an Webhook to a company',
      successDescription: 'Returns the saved Webhook object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The subscription hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        event_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The subscription event id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        target_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The api endpoint'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        format: v.optional(
          v.pipe(v.string(), v.description('JSON or UBL'), v.metadata({ examples: ['JSON'] })),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        company_id: v.optional(
          v.pipe(v.string(), v.description('The hashed id of the company the webhook belongs to')),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the webhook was created, as a Unix timestamp in seconds'),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.union([v.record(v.string(), v.string()), v.pipe(v.array(v.any()), v.maxLength(0))]),
            v.description(
              'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
            ),
            v.metadata({ examples: [{ 'X-Custom-Header': 'value' }] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the webhook has been deleted')),
        ),
        rest_method: v.optional(
          v.pipe(
            v.string(),
            v.description('The HTTP method used to call the target URL, post or put'),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the webhook was last changed, as a Unix timestamp in seconds'),
          ),
        ),
        user_id: v.optional(
          v.pipe(v.string(), v.description('The hashed id of the user who created the webhook')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema }))),
  getApiV1WebhooksId: oc
    .route({
      method: 'GET',
      path: '/api/v1/webhooks/{id}',
      tags: ['webhooks'],
      summary: 'Shows a Webhook',
      description: 'Displays a Webhook by id',
      successDescription: 'Returns the Webhook object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema }))),
  putApiV1WebhooksId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/webhooks/{id}',
      tags: ['webhooks'],
      summary: 'Updates a Webhook',
      description: 'Handles the updating of a Webhook by id',
      successDescription: 'Returns the Webhook object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        event_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The subscription event id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        target_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The api endpoint'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
        ),
        format: v.optional(
          v.pipe(v.string(), v.description('JSON or UBL'), v.metadata({ examples: ['JSON'] })),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
        ),
        company_id: v.optional(
          v.pipe(v.string(), v.description('The hashed id of the company the webhook belongs to')),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the webhook was created, as a Unix timestamp in seconds'),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.union([v.record(v.string(), v.string()), v.pipe(v.array(v.any()), v.maxLength(0))]),
            v.description(
              'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
            ),
            v.metadata({ examples: [{ 'X-Custom-Header': 'value' }] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the webhook has been deleted')),
        ),
        rest_method: v.optional(
          v.pipe(
            v.string(),
            v.description('The HTTP method used to call the target URL, post or put'),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the webhook was last changed, as a Unix timestamp in seconds'),
          ),
        ),
        user_id: v.optional(
          v.pipe(v.string(), v.description('The hashed id of the user who created the webhook')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema }))),
  deleteApiV1WebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Deletes a Webhook',
      description: 'Handles the deletion of a Webhook by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema }))),
  getApiV1WebhooksIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/webhooks/{id}/edit',
      tags: ['webhooks'],
      summary: 'Shows a Webhook for editting',
      description: 'Displays a Webhook by id',
      successDescription: 'Returns the Webhook object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema }))),
  getApiV1WebhooksCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/webhooks/create',
      tags: ['webhooks'],
      summary: 'Gets a new blank Webhook object',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank Webhook object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema }))),
  postApiV1WebhooksBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/webhooks/bulk',
      tags: ['webhooks'],
      summary: 'Performs bulk actions on an array of Webhooks',
      successDescription: 'The Webhook User response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(WebhookSchema) }))),
  postApiV1ReportsVendors: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/vendors',
      tags: ['reports'],
      summary: 'Vendor report',
      description:
        'Generates the vendor report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      successDescription: 'Report vendors',
    })
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsPurchaseOrders: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/purchase_orders',
      tags: ['reports'],
      summary: 'Purchase order report',
      description:
        'Generates the purchase order report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      successDescription: 'Report purchase orders',
    })
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsPurchaseOrderItems: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/purchase_order_items',
      tags: ['reports'],
      summary: 'Purchase order item report',
      description:
        'Generates the purchase order line item report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      successDescription: 'Report purchase order items',
    })
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsRecurringInvoiceItems: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/recurring_invoice_items',
      tags: ['reports'],
      summary: 'Recurring invoice item report',
      description:
        'Generates the recurring invoice line item report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      successDescription: 'Report recurring invoice items',
    })
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsLocations: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/locations',
      tags: ['reports'],
      summary: 'Location report',
      description:
        'Generates the location report. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      successDescription: 'Report locations',
    })
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ReportsClientLocations: oc
    .route({
      method: 'POST',
      path: '/api/v1/reports/client_locations',
      tags: ['reports'],
      summary: 'Client location report',
      description:
        'Generates the location report for client locations. Returns a hash to fetch the result from /api/v1/reports/preview/{hash}, or emails the report when send_email is true.',
      successDescription: 'Report client locations',
    })
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  getApiV1SubscriptionsSteps: oc
    .route({
      method: 'GET',
      path: '/api/v1/subscriptions/steps',
      tags: ['subscriptions'],
      summary: 'List subscription purchase steps',
      description:
        'Returns the steps available for a subscription purchase flow and the steps each one depends on.',
      successDescription: 'Subscription steps',
    })
    .output(
      v.partial(
        v.object({
          'App\\Livewire\\BillingPortal\\Authentication\\Login': v.partial(
            v.object({ id: v.string(), dependencies: v.array(v.object({})) }),
          ),
          'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin': v.partial(
            v.object({ id: v.string(), dependencies: v.array(v.object({})) }),
          ),
          'App\\Livewire\\BillingPortal\\Authentication\\Register': v.partial(
            v.object({ id: v.string(), dependencies: v.array(v.object({})) }),
          ),
          'App\\Livewire\\BillingPortal\\Cart\\Cart': v.partial(
            v.object({ id: v.string(), dependencies: v.array(v.object({})) }),
          ),
        }),
      ),
    ),
  postApiV1RefreshReact: oc
    .route({
      method: 'POST',
      path: '/api/v1/refresh_react',
      tags: ['refresh_react'],
      summary: 'Refresh the session for the web app',
      description:
        'Returns the same payload as /api/v1/refresh for the web app, creating a system token for each company where one is missing. Pass current_company=true to return only the current company.',
      successDescription: 'Refresh react',
    })
    .input(
      v.partial(
        v.object({
          created_at: v.pipe(v.number(), v.integer()),
          updated_at: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CompanyUserSchema), meta: MetaSchema }))),
  postApiV1LoginPrecheck: oc
    .route({
      method: 'POST',
      path: '/api/v1/login/precheck',
      tags: ['login'],
      summary: 'Check the login methods for an email',
      description:
        'Returns the login methods available for an email address (password, and totp when two factor authentication is enabled), and whether an API secret is required. Responses are padded to a minimum duration, so known and unknown email addresses take the same time.',
      successDescription: 'Login precheck',
    })
    .input(v.partial(v.object({ email: v.string() })))
    .output(v.partial(v.object({ methods: v.array(v.string()), secret_required: v.boolean() }))),
  postApiV1CompanyGatewaysCompanyGatewayClone: oc
    .route({
      method: 'POST',
      path: '/api/v1/company_gateways/{company_gateway}/clone',
      tags: ['company_gateways'],
      summary: 'Clone a company gateway',
      description:
        'Creates a copy of the company gateway with "(Clone)" and a timestamp appended to its label, and returns the copy.',
      successDescription: 'Clone company gateway',
    })
    .input(v.object({ company_gateway: v.string() }))
    .output(v.partial(v.object({ data: CompanyGatewaySchema }))),
  postApiV1WebhooksWebhookRetry: oc
    .route({
      method: 'POST',
      path: '/api/v1/webhooks/{webhook}/retry',
      tags: ['webhooks'],
      summary: 'Resend a webhook',
      description: 'Sends the webhook again for the record given by entity and entity_id.',
      successDescription: 'Retry webhook',
    })
    .input(
      v.object({
        webhook: v.string(),
        entity: v.optional(v.string()),
        entity_id: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema }))),
  postApiV1FiltersEntity: oc
    .route({
      method: 'POST',
      path: '/api/v1/filters/{entity}',
      tags: ['filters'],
      summary: 'List bulk actions for an entity',
      description:
        'Returns the bulk actions available for an entity type, such as mark_paid or email for invoices.',
      successDescription: 'Filters',
    })
    .input(v.object({ entity: v.string() }))
    .output(v.array(v.string())),
  postApiV1LivePreview: oc
    .route({
      method: 'POST',
      path: '/api/v1/live_preview',
      tags: ['live_preview'],
      summary: 'Preview an unsaved entity',
      description:
        'Renders the PDF of an invoice, quote, credit, purchase order or recurring invoice from the request body without saving it.',
      successDescription: 'Live preview',
    })
    .input(
      v.partial(
        v.object({
          entity: v.string(),
          entity_id: v.string(),
          client_id: v.string(),
          line_items: v.array(
            v.partial(
              v.object({
                product_key: v.string(),
                notes: v.string(),
                cost: v.pipe(v.number(), v.integer()),
                quantity: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
    ),
  getApiV1CompaniesCompanyLogo: oc
    .route({
      method: 'GET',
      path: '/api/v1/companies/{company}/logo',
      tags: ['companies'],
      summary: 'Company logo',
      description:
        'Returns the logo image of the current company, or the Invoice Ninja logo when none is set.',
      successDescription: 'Company logo',
    })
    .input(v.object({ company: v.string() })),
  getApiV1DocumentsDocumentDownload: oc
    .route({
      method: 'GET',
      path: '/api/v1/documents/{document}/download',
      tags: ['documents'],
      summary: 'Download a document',
      description: 'Returns the file of the document.',
      successDescription: 'Download document',
    })
    .input(v.object({ document: v.string() })),
  putApiV1CompanyUsersUser: oc
    .route({
      method: 'PUT',
      path: '/api/v1/company_users/{user}',
      tags: ['company_users'],
      summary: 'Update a company user',
      description: 'Updates the company user of a user in the current company and returns it.',
      successDescription: 'Update company user',
    })
    .input(
      v.object({
        user: v.string(),
        company_user: v.optional(
          v.partial(
            v.object({ notifications: v.partial(v.object({ email: v.array(v.string()) })) }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CompanyUserRefSchema }))),
  putApiV1CompanyUsersUserFlutterSettings: oc
    .route({
      method: 'PUT',
      path: '/api/v1/company_users/{user}/flutter_settings',
      tags: ['company_users'],
      summary: 'Update the flutter settings of a company user',
      description:
        'Applies a patch to the flutter_settings of the authenticated user in the current company and returns the user.\nEach key of flutter_settings is a dot separated path into the stored object; a null value removes that path.\nPaths not named are left as they are, so devices that change different paths do not overwrite each other.\n',
      successDescription:
        'The user, with the updated flutter_settings under company_user when included',
    })
    .input(
      v.object({
        user: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        flutter_settings: v.pipe(
          v.any(),
          v.metadata({
            examples: [
              {
                'dashboard.panels': ['overview|1', 'activity|0'],
                'saved_views.4f1c2e9a-5b7d-4c3e-9a1f-2d8e6b0c7a51': {
                  name: 'Overdue',
                  entity_type: 'invoice',
                },
                welcome: null,
              },
            ],
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: UserSchema }))),
  getApiV1Credits: oc
    .route({
      method: 'GET',
      path: '/api/v1/credits',
      tags: ['credits'],
      summary: 'List credits',
      description:
        'Lists credits, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the credits, these are handled by the CreditFilters class which defines the methods available',
      successDescription: 'A list of credits',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc', 'balance|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CreditSchema), meta: MetaSchema }))),
  postApiV1Credits: oc
    .route({
      method: 'POST',
      path: '/api/v1/credits',
      tags: ['credits'],
      summary: 'Create credit',
      description: 'Adds an credit to the system',
      successDescription: 'Returns the saved credit object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['AxP7K9nY5z'] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Bw2M8vR4qL'] }),
          ),
        ),
        client_id: v.pipe(
          v.string(),
          v.description('The client hashed id'),
          v.metadata({ examples: ['Ht5N9cX3jK'] }),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The credit number - is a unique alpha numeric number per credit per company',
            ),
            v.metadata({ examples: ['INV-2024-0001'] }),
          ),
        ),
        po_number: v.optional(
          v.pipe(
            v.string(),
            v.description('The purchase order associated with this credit'),
            v.metadata({ examples: ['PO-2024-0123'] }),
          ),
        ),
        terms: v.optional(
          v.pipe(
            v.string(),
            v.description('The credit terms'),
            v.metadata({ examples: ['Net 30 - Payment is due within 30 days of credit date'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The public notes of the credit'),
            v.metadata({
              examples: ['Thank you for your business. Please include credit number with payment.'],
            }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The private notes of the credit'),
            v.metadata({ examples: ['Client requested expedited delivery - premium rates apply'] }),
          ),
        ),
        footer: v.optional(
          v.pipe(
            v.string(),
            v.description('The credit footer notes'),
            v.metadata({ examples: ['Payment accepted via bank transfer or credit card'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Department: Sales'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Region: North America'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Contract: C-2024-156'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Priority: High'] }),
          ),
        ),
        tax_name1: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['VAT'] })),
        ),
        tax_name2: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
        ),
        tax_rate1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [20] }),
          ),
        ),
        tax_rate2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [5] }),
          ),
        ),
        tax_name3: v.optional(
          v.pipe(
            v.string(),
            v.description('The tax name'),
            v.metadata({ examples: ['State Tax'] }),
          ),
        ),
        tax_rate3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [8.5] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the credit'),
          ),
        ),
        invitations: v.optional(
          v.pipe(
            v.array(CreditInvitationRequestSchema),
            v.description('An array of objects which define the invitations of the credit'),
          ),
        ),
        discount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The credit discount, can be an amount or a percentage'),
            v.metadata({ examples: [15] }),
          ),
        ),
        partial: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The deposit/partial amount'),
            v.metadata({ examples: [250] }),
          ),
        ),
        is_amount_discount: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag determining if the discount is an amount or a percentage'),
            v.metadata({ examples: [true] }),
          ),
        ),
        uses_inclusive_taxes: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines the type of taxes used as either inclusive or exclusive'),
            v.metadata({ examples: [true] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The credit Date'),
            v.metadata({ examples: ['2024-03-15'] }),
          ),
        ),
        partial_due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The due date for the deposit/partial amount'),
            v.metadata({ examples: ['2024-03-29'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The due date of the credit'),
            v.metadata({ examples: ['2024-04-14'] }),
          ),
        ),
        custom_surcharge1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('First Custom Surcharge'),
            v.metadata({ examples: [25] }),
          ),
        ),
        custom_surcharge2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Second Custom Surcharge'),
            v.metadata({ examples: [35] }),
          ),
        ),
        custom_surcharge3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Third Custom Surcharge'),
            v.metadata({ examples: [45] }),
          ),
        ),
        custom_surcharge4: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Fourth Custom Surcharge'),
            v.metadata({ examples: [55] }),
          ),
        ),
        custom_surcharge_tax1: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax2: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax3: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax4: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The project associated with this credit'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema }))),
  getApiV1CreditsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/credits/{id}',
      tags: ['credits'],
      summary: 'Show credit',
      description: 'Displays an credit by id',
      successDescription: 'Returns the credit object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema }))),
  putApiV1CreditsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/credits/{id}',
      tags: ['Credits'],
      summary: 'Update credit',
      description: 'Handles the updating of an Credit by id',
      successDescription: 'Returns the Credit object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['AxP7K9nY5z'] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Bw2M8vR4qL'] }),
          ),
        ),
        client_id: v.pipe(
          v.string(),
          v.description('The client hashed id'),
          v.metadata({ examples: ['Ht5N9cX3jK'] }),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The credit number - is a unique alpha numeric number per credit per company',
            ),
            v.metadata({ examples: ['INV-2024-0001'] }),
          ),
        ),
        po_number: v.optional(
          v.pipe(
            v.string(),
            v.description('The purchase order associated with this credit'),
            v.metadata({ examples: ['PO-2024-0123'] }),
          ),
        ),
        terms: v.optional(
          v.pipe(
            v.string(),
            v.description('The credit terms'),
            v.metadata({ examples: ['Net 30 - Payment is due within 30 days of credit date'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The public notes of the credit'),
            v.metadata({
              examples: ['Thank you for your business. Please include credit number with payment.'],
            }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The private notes of the credit'),
            v.metadata({ examples: ['Client requested expedited delivery - premium rates apply'] }),
          ),
        ),
        footer: v.optional(
          v.pipe(
            v.string(),
            v.description('The credit footer notes'),
            v.metadata({ examples: ['Payment accepted via bank transfer or credit card'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Department: Sales'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Region: North America'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Contract: C-2024-156'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Priority: High'] }),
          ),
        ),
        tax_name1: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['VAT'] })),
        ),
        tax_name2: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
        ),
        tax_rate1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [20] }),
          ),
        ),
        tax_rate2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [5] }),
          ),
        ),
        tax_name3: v.optional(
          v.pipe(
            v.string(),
            v.description('The tax name'),
            v.metadata({ examples: ['State Tax'] }),
          ),
        ),
        tax_rate3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [8.5] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the credit'),
          ),
        ),
        invitations: v.optional(
          v.pipe(
            v.array(CreditInvitationRequestSchema),
            v.description('An array of objects which define the invitations of the credit'),
          ),
        ),
        discount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The credit discount, can be an amount or a percentage'),
            v.metadata({ examples: [15] }),
          ),
        ),
        partial: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The deposit/partial amount'),
            v.metadata({ examples: [250] }),
          ),
        ),
        is_amount_discount: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag determining if the discount is an amount or a percentage'),
            v.metadata({ examples: [true] }),
          ),
        ),
        uses_inclusive_taxes: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines the type of taxes used as either inclusive or exclusive'),
            v.metadata({ examples: [true] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The credit Date'),
            v.metadata({ examples: ['2024-03-15'] }),
          ),
        ),
        partial_due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The due date for the deposit/partial amount'),
            v.metadata({ examples: ['2024-03-29'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The due date of the credit'),
            v.metadata({ examples: ['2024-04-14'] }),
          ),
        ),
        custom_surcharge1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('First Custom Surcharge'),
            v.metadata({ examples: [25] }),
          ),
        ),
        custom_surcharge2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Second Custom Surcharge'),
            v.metadata({ examples: [35] }),
          ),
        ),
        custom_surcharge3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Third Custom Surcharge'),
            v.metadata({ examples: [45] }),
          ),
        ),
        custom_surcharge4: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Fourth Custom Surcharge'),
            v.metadata({ examples: [55] }),
          ),
        ),
        custom_surcharge_tax1: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax2: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax3: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax4: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The project associated with this credit'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema }))),
  deleteApiV1CreditsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/credits/{id}',
      tags: ['credits'],
      summary: 'Delete credit',
      description: 'Handles the deletion of an credit by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema }))),
  getApiV1CreditsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/credits/{id}/edit',
      tags: ['credits'],
      summary: 'Edit credit',
      description: 'Displays an credit by id',
      successDescription: 'Returns the credit object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema }))),
  getApiV1CreditsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/credits/create',
      tags: ['credits'],
      summary: 'Blank credit',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank credit object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema }))),
  postApiV1CreditsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/credits/bulk',
      tags: ['credits'],
      summary: 'Bulk credit actions',
      successDescription: 'The Bulk Action response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CreditSchema) }))),
  getApiV1CreditInvitationKeyDownload: oc
    .route({
      method: 'GET',
      path: '/api/v1/credit/{invitation_key}/download',
      tags: ['quotes'],
      summary: 'Download quote PDF',
      description: 'Downloads a specific quote',
      successDescription: 'Returns the credit pdf',
    })
    .input(
      v.object({
        invitation_key: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    ),
  postApiV1CreditsIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/credits/{id}/upload',
      tags: ['credits'],
      summary: 'Upload a credit document',
      description: 'Handles the uploading of a document to a credit',
      successDescription: 'Returns the Credit object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema }))),
  getApiV1CreditsCreditAction: oc
    .route({
      method: 'GET',
      path: '/api/v1/credits/{credit}/{action}',
      tags: ['credits'],
      summary: 'Perform a credit action',
      description:
        'Requires edit access to the credit. Actions include mark_paid, clone_to_credit, mark_sent, archive, restore, delete, email and send_email. Download returns a PDF rather than JSON. This GET endpoint can mutate records and send mail.',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        credit: v.string(),
        action: v.picklist([
          'mark_paid',
          'clone_to_credit',
          'mark_sent',
          'archive',
          'restore',
          'delete',
          'email',
          'send_email',
          'download',
        ]),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema }))),
  getApiV1DocumentsDocument: oc
    .route({
      method: 'GET',
      path: '/api/v1/documents/{document}',
      tags: ['documents'],
      summary: 'Show document metadata',
      description:
        'Returns a document. Requires view access to the document through its related entity.',
      successDescription: 'Show document',
    })
    .input(v.object({ document: v.string() }))
    .output(v.partial(v.object({ data: DocumentSchema }))),
  putApiV1DocumentsDocument: oc
    .route({
      method: 'PUT',
      path: '/api/v1/documents/{document}',
      tags: ['documents'],
      summary: 'Update document metadata',
      description:
        'Updates a document and returns it. Requires edit access to the document. Updates metadata and touches its related entity.',
      successDescription: 'Update document',
    })
    .input(
      v.object({
        document: v.string(),
        name: v.optional(v.string()),
        is_public: v.optional(v.boolean()),
      }),
    )
    .output(v.partial(v.object({ data: DocumentSchema }))),
  deleteApiV1DocumentsDocument: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/documents/{document}',
      tags: ['documents'],
      summary: 'Delete a document',
      description: 'Deletes a document.',
      successDescription: 'Delete document',
    })
    .input(v.object({ document: v.string() }))
    .output(v.partial(v.object({ message: v.string() }))),
  getApiV1DocumentsDocumentEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/documents/{document}/edit',
      tags: ['documents'],
      summary: 'Get document metadata for editing',
      description: 'Requires edit access to the document.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ document: v.string() }))
    .output(v.partial(v.object({ data: DocumentSchema }))),
  postApiV1DocumentsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/documents/bulk',
      tags: ['documents'],
      summary: 'Apply an action to documents',
      description:
        'Archive, restore and delete require edit access to each related entity. Download requires document view access and queues ZIP delivery.',
      successDescription: 'Successful response.',
    })
    .input(DocumentBulkRequestSchema)
    .output(
      v.union([
        v.object({ data: v.array(DocumentSchema), meta: v.optional(MetaSchema) }),
        v.object({ message: v.string() }),
      ]),
    ),
  getApiV1Tags: oc
    .route({
      method: 'GET',
      path: '/api/v1/tags',
      tags: ['tags'],
      summary: 'List tags',
      description:
        'Lists company tags for a single taggable entity type.\n\n`entity_type` is required so task tags and project tags never bleed into the same picker.\n',
      successDescription: 'A list of tags',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        entity_type: v.picklist(['task', 'project']),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TagSchema), meta: MetaSchema }))),
  postApiV1Tags: oc
    .route({
      method: 'POST',
      path: '/api/v1/tags',
      tags: ['tags'],
      summary: 'Create tag',
      description: 'Creates a tag catalog entry for a supported entity type.',
      successDescription: 'Returns the saved tag object',
    })
    .input(TagRequestSchema)
    .output(v.partial(v.object({ data: TagSchema }))),
  getApiV1TagsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/tags/create',
      tags: ['tags'],
      summary: 'Blank tag',
      description: 'Returns a blank tag object with default values.',
      successDescription: 'A blank tag object',
    })
    .output(v.partial(v.object({ data: TagSchema }))),
  getApiV1TagsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/tags/{id}',
      tags: ['tags'],
      summary: 'Show tag',
      description: 'Displays a tag by id.',
      successDescription: 'Returns the tag object',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TagSchema }))),
  putApiV1TagsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/tags/{id}',
      tags: ['tags'],
      summary: 'Update tag',
      description:
        'Updates a tag name or color. `entity_type` is immutable and should not be sent.',
      successDescription: 'Returns the updated tag object',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(191)),
            v.metadata({ examples: ['High priority'] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/))),
            v.metadata({ examples: ['#FF5500'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TagSchema }))),
  deleteApiV1TagsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tags/{id}',
      tags: ['tags'],
      summary: 'Delete tag',
      description: 'Soft-deletes a tag catalog entry and cascades its pivot assignments.',
      successDescription: 'Returns the deleted tag object',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TagSchema }))),
  getApiV1TagsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/tags/{id}/edit',
      tags: ['tags'],
      summary: 'Edit tag',
      description: 'Displays a tag by id for editing.',
      successDescription: 'Returns the tag object',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TagSchema }))),
  postApiV1TagsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/tags/bulk',
      tags: ['tags'],
      summary: 'Bulk tag actions',
      description: 'Archives, restores, or deletes multiple tags.',
      successDescription: 'Returns the affected tag objects',
    })
    .input(
      v.object({
        action: v.picklist(['archive', 'restore', 'delete']),
        ids: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
          v.description('Array of hashed tag IDs to action'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TagSchema) }))),
  getApiV1Locations: oc
    .route({
      method: 'GET',
      path: '/api/v1/locations',
      tags: ['locations'],
      summary: 'List locations',
      description:
        '##  GET /api/v1/locations\n\nLocations are additional addresses that are applicable to a client. This is useful when a client has multiple addresses for shipping, billing, etc.\n\nWhen retrieving a list of locations you can chain query parameters to filter the dataset. For example:\n\n```html\n/api/v1/locations?name=warehouse*\n```\n\nSorting uses `column|asc` or `column|desc`. Use a single `sort` parameter for one column, or repeated `sort[]` parameters for multi-level ordering (first is primary):\n\n```html\n/api/v1/locations?sort=id|desc\n/api/v1/locations?sort[]=id|desc&sort[]=name|asc\n```\n\nFor pagination, use per_page and page parameters:\n\n```html\n/api/v1/locations?per_page=15&page=2\n```\n\nThe default per_page value is 20.\n',
      successDescription: 'A list of locations',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|desc']] }),
          ),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(LocationSchema) }))),
  postApiV1Locations: oc
    .route({
      method: 'POST',
      path: '/api/v1/locations',
      tags: ['locations'],
      summary: 'Create location',
      description: '##  POST /api/v1/locations\n\nAdds a location to a company\n',
      successDescription: 'Returns the saved location object',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The location name'),
            v.metadata({ examples: ['Warehouse A'] }),
          ),
        ),
        address1: v.optional(
          v.pipe(
            v.string(),
            v.description('The first line of the address'),
            v.metadata({ examples: ['123 Business Street'] }),
          ),
        ),
        address2: v.optional(
          v.pipe(
            v.string(),
            v.description('The second line of the address'),
            v.metadata({ examples: ['Suite 100'] }),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.string(),
            v.description('The city name'),
            v.metadata({ examples: ['San Francisco'] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description('The state or region'),
            v.metadata({ examples: ['CA'] }),
          ),
        ),
        postal_code: v.optional(
          v.pipe(
            v.string(),
            v.description('The postal or zip code'),
            v.metadata({ examples: ['94107'] }),
          ),
        ),
        country_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the associated country'),
            v.metadata({ examples: ['840'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Custom field value 1')),
        ),
        custom_value2: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Custom field value 2')),
        ),
        custom_value3: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Custom field value 3')),
        ),
        custom_value4: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Custom field value 4')),
        ),
        is_shipping_location: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if this is a shipping location'),
            v.metadata({ examples: [true] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The vendor hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: LocationSchema }))),
  getApiV1LocationsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/locations/{id}',
      tags: ['locations'],
      summary: 'Show location',
      description: '##  GET /api/v1/locations/{id}\n\nDisplays a location by id\n',
      successDescription: 'Returns the location object',
    })
    .input(
      v.object({
        id: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
      }),
    )
    .output(v.partial(v.object({ data: LocationSchema }))),
  putApiV1LocationsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/locations/{id}',
      tags: ['locations'],
      summary: 'Update location',
      description: '##  PUT /api/v1/locations/{id}\n\nHandles the updating of a location by id\n',
      successDescription: 'Returns the location object',
    })
    .input(
      v.object({
        id: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The location name'),
            v.metadata({ examples: ['Warehouse A'] }),
          ),
        ),
        address1: v.optional(
          v.pipe(
            v.string(),
            v.description('The first line of the address'),
            v.metadata({ examples: ['123 Business Street'] }),
          ),
        ),
        address2: v.optional(
          v.pipe(
            v.string(),
            v.description('The second line of the address'),
            v.metadata({ examples: ['Suite 100'] }),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.string(),
            v.description('The city name'),
            v.metadata({ examples: ['San Francisco'] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description('The state or region'),
            v.metadata({ examples: ['CA'] }),
          ),
        ),
        postal_code: v.optional(
          v.pipe(
            v.string(),
            v.description('The postal or zip code'),
            v.metadata({ examples: ['94107'] }),
          ),
        ),
        country_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the associated country'),
            v.metadata({ examples: ['840'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Custom field value 1')),
        ),
        custom_value2: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Custom field value 2')),
        ),
        custom_value3: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Custom field value 3')),
        ),
        custom_value4: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Custom field value 4')),
        ),
        is_shipping_location: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if this is a shipping location'),
            v.metadata({ examples: [true] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The vendor hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: LocationSchema }))),
  deleteApiV1LocationsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/locations/{id}',
      tags: ['locations'],
      summary: 'Delete location',
      description:
        '##  DELETE /api/v1/locations/{id}\n\nHandles the deletion of a location by id\n',
      successDescription: 'Returns a HTTP status',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: LocationSchema }))),
  getApiV1LocationsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/locations/{id}/edit',
      tags: ['locations'],
      summary: 'Edit location',
      description:
        '##  GET /api/v1/locations/{id}/edit\n\nDisplays a location by id for editing. Requires edit access to the location.\n',
      successDescription: 'Returns the location object',
    })
    .input(
      v.object({
        id: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
      }),
    )
    .output(v.partial(v.object({ data: LocationSchema }))),
  getApiV1LocationsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/locations/create',
      tags: ['locations'],
      summary: 'Blank Location',
      description:
        '##  GET /api/v1/locations/create\n\nReturns a blank object with default values\n',
      successDescription: 'A blank location object',
    })
    .input(v.object({ index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))) }))
    .output(v.partial(v.object({ data: LocationSchema }))),
  postApiV1LocationsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/locations/bulk',
      tags: ['locations'],
      summary: 'Bulk location actions',
      description:
        "##  POST /api/v1/locations/bulk\n\nBulk actions allow to make changes to multiple locations in a single request. The following actions are supported:\n\n- archive\n- restore\n- delete\n\nAll of these actions require an array of location ids to perform the requested action on ie.\n\n\"ids\":['id1','id2']\n",
      successDescription:
        'The Location list Response of the updated locations that were bulk updated',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(LocationSchema) }))),
  getApiV1RecurringInvoices: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_invoices',
      tags: ['Recurring Invoices'],
      summary: 'List recurring invoices',
      description:
        '## GET /api/v1/recurring_invoices\n\nLists invoices with the option to chain multiple query parameters allowing fine grained filtering of the list.  \n',
      successDescription: 'A list of recurring_invoices',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc', 'next_send_date|desc']] }),
          ),
        ),
        client_id: v.optional(v.string()),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filter_deleted_clients: v.optional(v.string()),
        vendor_id: v.optional(v.string()),
        filter: v.optional(v.string()),
        client_status: v.optional(v.string()),
        number: v.optional(v.string()),
        product_key: v.optional(v.string()),
        next_send_between: v.optional(v.string()),
        frequency_id: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RecurringInvoiceSchema), meta: MetaSchema }))),
  postApiV1RecurringInvoices: oc
    .route({
      method: 'POST',
      path: '/api/v1/recurring_invoices',
      tags: ['Recurring Invoices'],
      summary: 'Create recurring invoice',
      description: '## POST /api/v1/recurring_invoices\n\nAdds a Recurring Invoice to the system\n',
      successDescription: 'Returns the saved RecurringInvoice object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        client_id: v.pipe(
          v.string(),
          v.description('The hashed ID of the client'),
          v.metadata({ examples: ['D2J234DFA'] }),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Recurring invoice date'),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Due date for the recurring invoice'),
            v.metadata({ examples: ['2024-01-31'] }),
          ),
        ),
        frequency_id: v.pipe(
          v.string(),
          v.description('Frequency ID for recurring invoice'),
          v.metadata({ examples: ['1'] }),
        ),
        remaining_cycles: v.optional(
          v.pipe(
            v.string(),
            v.description('Number of remaining cycles'),
            v.metadata({ examples: ['5'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Private notes for the recurring invoice'),
            v.metadata({ examples: ['Internal notes about this recurring invoice'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Public notes for the recurring invoice'),
            v.metadata({ examples: ['Thank you for your business!'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the invoice'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema }))),
  getApiV1RecurringInvoicesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_invoices/{id}',
      tags: ['Recurring Invoices'],
      summary: 'Show recurring invoice',
      description: 'Displays an RecurringInvoice by id',
      successDescription: 'Returns the RecurringInvoice object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema }))),
  putApiV1RecurringInvoicesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/recurring_invoices/{id}',
      tags: ['Recurring Invoices'],
      summary: 'Update recurring invoice',
      description: 'Handles the updating of an RecurringInvoice by id',
      successDescription: 'Returns the RecurringInvoice object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        client_id: v.pipe(
          v.string(),
          v.description('The hashed ID of the client'),
          v.metadata({ examples: ['D2J234DFA'] }),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Recurring invoice date'),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Due date for the recurring invoice'),
            v.metadata({ examples: ['2024-01-31'] }),
          ),
        ),
        frequency_id: v.pipe(
          v.string(),
          v.description('Frequency ID for recurring invoice'),
          v.metadata({ examples: ['1'] }),
        ),
        remaining_cycles: v.optional(
          v.pipe(
            v.string(),
            v.description('Number of remaining cycles'),
            v.metadata({ examples: ['5'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Private notes for the recurring invoice'),
            v.metadata({ examples: ['Internal notes about this recurring invoice'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Public notes for the recurring invoice'),
            v.metadata({ examples: ['Thank you for your business!'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the invoice'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema }))),
  deleteApiV1RecurringInvoicesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/recurring_invoices/{id}',
      tags: ['Recurring Invoices'],
      summary: 'Delete recurring invoice',
      description: 'Handles the deletion of an RecurringInvoice by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema }))),
  getApiV1RecurringInvoicesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_invoices/{id}/edit',
      tags: ['Recurring Invoices'],
      summary: 'Edit recurring invoice',
      description: 'Displays an RecurringInvoice by id',
      successDescription: 'Returns the RecurringInvoice object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema }))),
  getApiV1RecurringInvoicesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/recurring_invoices/create',
      tags: ['Recurring Invoices'],
      summary: 'Blank recurring invoice',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank RecurringInvoice object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema }))),
  postApiV1RecurringInvoicesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/recurring_invoices/bulk',
      tags: ['Recurring Invoices'],
      summary: 'Bulk recurring invoice actions',
      description: 'There are multiple actions that are available including:\n',
      successDescription: 'The RecurringInvoice response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
            ),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RecurringInvoiceSchema) }))),
  postApiV1RecurringInvoicesIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/recurring_invoices/{id}/upload',
      tags: ['Recurring Invoices'],
      summary: 'Add recurring invoice document',
      description: 'Handles the uploading of a document to a recurring_invoice',
      successDescription: 'Returns the RecurringInvoice object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema }))),
  getApiV1Tasks: oc
    .route({
      method: 'GET',
      path: '/api/v1/tasks',
      tags: ['tasks'],
      summary: 'List tasks',
      description:
        'Lists tasks, search and filters allow fine grained lists to be generated.\n     *\n     *   Query parameters can be added to performed more fine grained filtering of the tasks, these are handled by the TaskFilters class which defines the methods available',
      successDescription: 'A list of tasks',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['due_date|asc', 'id|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskSchema), meta: MetaSchema }))),
  postApiV1Tasks: oc
    .route({
      method: 'POST',
      path: '/api/v1/tasks',
      tags: ['tasks'],
      summary: 'Create task',
      description: 'Adds an task to a company',
      successDescription: 'Returns the saved task object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        description: v.pipe(
          v.string(),
          v.description('Task description'),
          v.metadata({ examples: ['Complete project documentation'] }),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed ID of the client'),
            v.metadata({ examples: ['D2J234DFA'] }),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed ID of the project'),
            v.metadata({ examples: ['P2J234DFA'] }),
          ),
        ),
        time_log: v.optional(
          v.pipe(
            v.string(),
            v.description('Time logged for the task'),
            v.metadata({ examples: ['2.5'] }),
          ),
        ),
        status_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Status ID of the task'),
            v.metadata({ examples: [1] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the task is deleted'),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp when task was archived'),
            v.metadata({ examples: [1640995200] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Due date for the task'),
            v.metadata({ examples: ['2024-01-31'] }),
          ),
        ),
        estimated_duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Estimated duration for the task in seconds'),
            v.metadata({ examples: [7200] }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Priority level of the task'),
            v.metadata({ examples: [1] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema }))),
  getApiV1TasksId: oc
    .route({
      method: 'GET',
      path: '/api/v1/tasks/{id}',
      tags: ['tasks'],
      summary: 'Show task',
      description: 'Displays a task by id',
      successDescription: 'Returns the task object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema }))),
  putApiV1TasksId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/tasks/{id}',
      tags: ['tasks'],
      summary: 'Update task',
      description: 'Handles the updating of a task by id',
      successDescription: 'Returns the task object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        description: v.pipe(
          v.string(),
          v.description('Task description'),
          v.metadata({ examples: ['Complete project documentation'] }),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed ID of the client'),
            v.metadata({ examples: ['D2J234DFA'] }),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed ID of the project'),
            v.metadata({ examples: ['P2J234DFA'] }),
          ),
        ),
        time_log: v.optional(
          v.pipe(
            v.string(),
            v.description('Time logged for the task'),
            v.metadata({ examples: ['2.5'] }),
          ),
        ),
        status_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Status ID of the task'),
            v.metadata({ examples: [1] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the task is deleted'),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp when task was archived'),
            v.metadata({ examples: [1640995200] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Due date for the task'),
            v.metadata({ examples: ['2024-01-31'] }),
          ),
        ),
        estimated_duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Estimated duration for the task in seconds'),
            v.metadata({ examples: [7200] }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Priority level of the task'),
            v.metadata({ examples: [1] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema }))),
  deleteApiV1TasksId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/tasks/{id}',
      tags: ['tasks'],
      summary: 'Delete task',
      description: 'Handles the deletion of a task by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema }))),
  getApiV1TasksIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/tasks/{id}/edit',
      tags: ['tasks'],
      summary: 'Edit task',
      description: 'Displays a task by id',
      successDescription: 'Returns the client object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema }))),
  getApiV1TasksCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/tasks/create',
      tags: ['tasks'],
      summary: 'Blank task',
      description: 'Returns a blank task with default values',
      successDescription: 'A blank task object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema }))),
  postApiV1TasksBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/tasks/bulk',
      tags: ['tasks'],
      summary: 'Bulk task actions',
      successDescription: 'The Task User response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskSchema) }))),
  postApiV1TasksIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/tasks/{id}/upload',
      tags: ['tasks'],
      summary: 'Uploads a task document',
      description: 'Handles the uploading of a document to a task',
      successDescription: 'Returns the Task object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema }))),
  postApiV1TasksSort: oc
    .route({
      method: 'POST',
      path: '/api/v1/tasks/sort',
      tags: ['tasks'],
      summary: 'Sort tasks on KanBan',
      description: 'Sorts tasks after drag and drop on the KanBan.',
      successDescription: 'Returns an Ok, 200 HTTP status',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        status_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Hashed task status ids in their new order; each status gets its position as status_order',
            ),
            v.metadata({ examples: [['Wpmbk5ezJn', 'Opnel5aKBz']] }),
          ),
        ),
        task_ids: v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description(
            'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
          ),
          v.metadata({
            examples: [{ Wpmbk5ezJn: ['D2J234DFA', 'E3K345EFB'], Opnel5aKBz: ['F4L456FGC'] }],
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1DesignsSetDefault: oc
    .route({
      method: 'POST',
      path: '/api/v1/designs/set/default',
      tags: ['designs'],
      summary: 'Apply a default design',
      description:
        'Sets a design as the default for an entity at the company, group or client settings level. Administrator only. Updates existing entities at company, group settings or client scope.',
      successDescription: 'Default design',
    })
    .input(DesignDefaultRequestSchema)
    .output(v.partial(v.object({ message: v.string() }))),
  getApiV1Quotes: oc
    .route({
      method: 'GET',
      path: '/api/v1/quotes',
      tags: ['quotes'],
      summary: 'List quotes',
      description:
        '## GET /api/v1/quotes\n\nLists quotes, search and filters allow fine grained lists to be generated.\n\nQuery parameters can be added to performed more fine grained filtering of the quotes, these are handled by the QuoteFilters class which defines the methods available\n',
      successDescription: 'A list of quotes',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc', 'id|desc']] }),
          ),
        ),
        status: v.optional(v.string()),
        client_id: v.optional(v.string()),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filter_deleted_clients: v.optional(v.string()),
        vendor_id: v.optional(v.string()),
        filter: v.optional(v.string()),
        client_status: v.optional(v.string()),
        number: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(QuoteSchema), meta: MetaSchema }))),
  postApiV1Quotes: oc
    .route({
      method: 'POST',
      path: '/api/v1/quotes',
      tags: ['quotes'],
      summary: 'Create quote',
      description:
        '## POST /api/v1/quotes\nCreates an quote for a client.\n\nTriggered actions are available when updating or creating an quote.\n\nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n```\n?send_email=true [Saves and sends the quote]\n?mark_sent=true [Saves and marks the quote as sent]\n?approve=true [Saves and approves the quote]\n?convert=true [Saves and converts the quote to an invoice]\n?save_default_footer=true [Saves the current footer as the default footer]\n?save_default_terms=true [Saves the current terms as the default terms]\n\n```\n',
      successDescription: 'Returns the saved Quote object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        client_id: v.pipe(
          v.string(),
          v.description('The hashed ID of the client'),
          v.metadata({ examples: ['D2J234DFA'] }),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Quote date'),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Due date for the quote'),
            v.metadata({ examples: ['2024-01-31'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Private notes for the quote'),
            v.metadata({ examples: ['Internal notes about this quote'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Public notes for the quote'),
            v.metadata({ examples: ['Thank you for your business!'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the quote'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema }))),
  getApiV1QuotesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/quotes/{id}',
      tags: ['quotes'],
      summary: 'Show quote',
      description: '## GET /api/v1/quotes/{id}\n\nDisplays an Quote by id\n',
      successDescription: 'Returns the Quote object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema }))),
  putApiV1QuotesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/quotes/{id}',
      tags: ['quotes'],
      summary: 'Update quote',
      description:
        '## PUT /api/v1/quotes/{id}\n\nHandles the updating of an Quote by id.\n\nTriggered actions are available when updating or creating an quote.\n\nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n```\n?send_email=true [Saves and sends the quote]\n?mark_sent=true [Saves and marks the quote as sent]\n?approve=true [Saves and approves the quote]\n?convert=true [Saves and converts the quote to an invoice]\n?save_default_footer=true [Saves the current footer as the default footer]\n?save_default_terms=true [Saves the current terms as the default terms]\n\n```\n',
      successDescription: 'Returns the Quote object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        client_id: v.pipe(
          v.string(),
          v.description('The hashed ID of the client'),
          v.metadata({ examples: ['D2J234DFA'] }),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Quote date'),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Due date for the quote'),
            v.metadata({ examples: ['2024-01-31'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Private notes for the quote'),
            v.metadata({ examples: ['Internal notes about this quote'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Public notes for the quote'),
            v.metadata({ examples: ['Thank you for your business!'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the quote'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema }))),
  deleteApiV1QuotesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/quotes/{id}',
      tags: ['quotes'],
      summary: 'Delete quote',
      description: '## DELETE /api/v1/quotes/{id}\n\nHandles the deletion of an Quote by id.\n',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema }))),
  getApiV1QuotesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/quotes/{id}/edit',
      tags: ['quotes'],
      summary: 'Edit quote',
      description: '## GET /api/v1/quotes/{id}/edit\n\nDisplays an Quote by id for editting\n',
      successDescription: 'Returns the Quote object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema }))),
  getApiV1QuotesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/quotes/create',
      tags: ['quotes'],
      summary: 'Blank quote',
      description: '## GET /api/v1/quotes/create\n\nReturns a blank object with default values\n',
      successDescription: 'A blank Quote object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema }))),
  postApiV1QuotesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/quotes/bulk',
      tags: ['quotes'],
      summary: 'Bulk quote actions',
      description: '## POST /api/v1/quotes/bulk\n\nPerforms bulk actions on an array of quotes\n',
      successDescription: 'The Quote response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
            ),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(QuoteSchema) }))),
  getApiV1QuotesIdAction: oc
    .route({
      method: 'GET',
      path: '/api/v1/quotes/{id}/{action}',
      tags: ['quotes'],
      summary: 'Performs a custom action on an Quote',
      description:
        'Performs a custom action on an Quote.\n\n    The current range of actions are as follows\n    - clone_to_quote\n    - history\n    - delivery_note\n    - mark_paid\n    - download\n    - archive\n    - delete\n    - convert\n    - convert_to_invoice\n    - email',
      deprecated: true,
      successDescription: 'Returns the Quote object',
    })
    .input(
      v.object({
        id: v.string(),
        action: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema }))),
  getApiV1QuoteInvitationKeyDownload: oc
    .route({
      method: 'GET',
      path: '/api/v1/quote/{invitation_key}/download',
      tags: ['quotes'],
      summary: 'Download quote PDF',
      description: 'Downloads a specific quote',
      successDescription: 'Returns the quote pdf',
    })
    .input(
      v.object({
        invitation_key: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    ),
  postApiV1QuotesIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/quotes/{id}/upload',
      tags: ['quotes'],
      summary: 'Upload a quote document',
      description: 'Handles the uploading of a document to a quote',
      successDescription: 'Returns the Quote object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema }))),
  getApiV1Invoices: oc
    .route({
      method: 'GET',
      path: '/api/v1/invoices',
      tags: ['invoices'],
      summary: 'List invoices',
      description:
        '##  GET /api/v1/invoices\n\nLists invoices with the option to chain multiple query parameters allowing fine grained filtering of the list.  \n',
      successDescription: 'A list of invoices',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc', 'balance|desc']] }),
          ),
        ),
        status: v.optional(v.string()),
        client_id: v.optional(v.string()),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filter_deleted_clients: v.optional(v.string()),
        vendor_id: v.optional(v.string()),
        client_status: v.optional(v.string()),
        number: v.optional(v.string()),
        filter: v.optional(v.string()),
        without_deleted_clients: v.optional(v.string()),
        overdue: v.optional(v.string()),
        payable: v.optional(v.string()),
        private_notes: v.optional(v.string()),
        date: v.optional(v.string()),
        date_range: v.optional(v.string()),
        status_id: v.optional(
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
    .output(v.partial(v.object({ data: v.array(InvoiceSchema), meta: MetaSchema }))),
  postApiV1Invoices: oc
    .route({
      method: 'POST',
      path: '/api/v1/invoices',
      tags: ['invoices'],
      summary: 'Create invoice',
      description:
        '## POST /api/v1/invoices\nCreates an invoice for a client.\n\nTriggered actions are available when updating or creating an invoice.\n\nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n  ```\n  ?send_email=true [Saves and sends the invoice]\n  ?mark_sent=true [Saves and marks the invoice as sent]\n  ?paid=true [Saves and marks the invoice as paid]\n  ?amount_paid=100 [Saves and marks the invoice as paid with the given amount]\n  ?cancel=true [Saves and marks the invoice as cancelled]\n  ?save_default_footer=true [Saves the current footer as the default footer]\n  ?save_default_terms=true [Saves the current terms as the default terms]\n  ?retry_e_send=true [Saves and retries the e-send for the invoice]\n  ?redirect=https://example.com [Saves and redirects to the given url]\n  ```\n',
      successDescription: 'Returns the saved invoice entity',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['AxP7K9nY5z'] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Bw2M8vR4qL'] }),
          ),
        ),
        client_id: v.pipe(
          v.string(),
          v.description('The client hashed id'),
          v.metadata({ examples: ['Ht5N9cX3jK'] }),
        ),
        location_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The location id of the client this request related to'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The invoice number - is a unique alpha numeric number per invoice per company',
            ),
            v.metadata({ examples: ['INV-2024-0001'] }),
          ),
        ),
        po_number: v.optional(
          v.pipe(
            v.string(),
            v.description('The purchase order associated with this invoice'),
            v.metadata({ examples: ['PO-2024-0123'] }),
          ),
        ),
        terms: v.optional(
          v.pipe(
            v.string(),
            v.description('The invoice terms'),
            v.metadata({ examples: ['Net 30 - Payment is due within 30 days of invoice date'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The public notes of the invoice'),
            v.metadata({
              examples: [
                'Thank you for your business. Please include invoice number with payment.',
              ],
            }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The private notes of the invoice'),
            v.metadata({ examples: ['Client requested expedited delivery - premium rates apply'] }),
          ),
        ),
        footer: v.optional(
          v.pipe(
            v.string(),
            v.description('The invoice footer notes'),
            v.metadata({ examples: ['Payment accepted via bank transfer or credit card'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Department: Sales'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Region: North America'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Contract: C-2024-156'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Priority: High'] }),
          ),
        ),
        tax_name1: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['VAT'] })),
        ),
        tax_name2: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
        ),
        tax_rate1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [20] }),
          ),
        ),
        tax_rate2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [5] }),
          ),
        ),
        tax_name3: v.optional(
          v.pipe(
            v.string(),
            v.description('The tax name'),
            v.metadata({ examples: ['State Tax'] }),
          ),
        ),
        tax_rate3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [8.5] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the invoice'),
          ),
        ),
        invitations: v.optional(
          v.pipe(
            v.array(InvoiceInvitationRequestSchema),
            v.description('An array of objects which define the invitations of the invoice'),
          ),
        ),
        discount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The invoice discount, can be an amount or a percentage'),
            v.metadata({ examples: [15] }),
          ),
        ),
        partial: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The deposit/partial amount'),
            v.metadata({ examples: [250] }),
          ),
        ),
        is_amount_discount: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag determining if the discount is an amount or a percentage'),
            v.metadata({ examples: [true] }),
          ),
        ),
        uses_inclusive_taxes: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines the type of taxes used as either inclusive or exclusive'),
            v.metadata({ examples: [true] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The Invoice Date'),
            v.metadata({ examples: ['2024-03-15'] }),
          ),
        ),
        partial_due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The due date for the deposit/partial amount'),
            v.metadata({ examples: ['2024-03-29'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The due date of the invoice'),
            v.metadata({ examples: ['2024-04-14'] }),
          ),
        ),
        custom_surcharge1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('First Custom Surcharge'),
            v.metadata({ examples: [25] }),
          ),
        ),
        custom_surcharge2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Second Custom Surcharge'),
            v.metadata({ examples: [35] }),
          ),
        ),
        custom_surcharge3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Third Custom Surcharge'),
            v.metadata({ examples: [45] }),
          ),
        ),
        custom_surcharge4: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Fourth Custom Surcharge'),
            v.metadata({ examples: [55] }),
          ),
        ),
        custom_surcharge_tax1: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax2: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax3: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax4: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The project associated with this invoice'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  getApiV1InvoicesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/invoices/{id}',
      tags: ['invoices'],
      summary: 'Show invoice',
      description: '## GET /api/v1/invoices/{id}\n\nDisplays an invoice by id\n',
      successDescription: 'Returns the invoice object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  putApiV1InvoicesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/invoices/{id}',
      tags: ['invoices'],
      summary: 'Update invoice',
      description:
        '## PUT /api/v1/invoices/{id}\nHandles the updating of an invoice by id.\n\nTriggered actions are available when updating or creating an invoice.  \nThese are query parameters that can be chained in order to perform additional actions on the entity, these include:\n\n  ```\n  ?send_email=true [Saves and sends the invoice]\n  ?mark_sent=true [Saves and marks the invoice as sent]\n  ?paid=true [Saves and marks the invoice as paid]\n  ?amount_paid=100 [Saves and marks the invoice as paid with the given amount]\n  ?cancel=true [Saves and marks the invoice as cancelled]\n  ?save_default_footer=true [Saves the current footer as the default footer]\n  ?save_default_terms=true [Saves the current terms as the default terms]\n  ?retry_e_send=true [Saves and retries the e-send for the invoice]\n  ?redirect=https://example.com [Saves and redirects to the given url]\n  ```\n',
      successDescription: 'Returns the invoice object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['AxP7K9nY5z'] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Bw2M8vR4qL'] }),
          ),
        ),
        client_id: v.pipe(
          v.string(),
          v.description('The client hashed id'),
          v.metadata({ examples: ['Ht5N9cX3jK'] }),
        ),
        location_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The location id of the client this request related to'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The invoice number - is a unique alpha numeric number per invoice per company',
            ),
            v.metadata({ examples: ['INV-2024-0001'] }),
          ),
        ),
        po_number: v.optional(
          v.pipe(
            v.string(),
            v.description('The purchase order associated with this invoice'),
            v.metadata({ examples: ['PO-2024-0123'] }),
          ),
        ),
        terms: v.optional(
          v.pipe(
            v.string(),
            v.description('The invoice terms'),
            v.metadata({ examples: ['Net 30 - Payment is due within 30 days of invoice date'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The public notes of the invoice'),
            v.metadata({
              examples: [
                'Thank you for your business. Please include invoice number with payment.',
              ],
            }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The private notes of the invoice'),
            v.metadata({ examples: ['Client requested expedited delivery - premium rates apply'] }),
          ),
        ),
        footer: v.optional(
          v.pipe(
            v.string(),
            v.description('The invoice footer notes'),
            v.metadata({ examples: ['Payment accepted via bank transfer or credit card'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Department: Sales'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Region: North America'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Contract: C-2024-156'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Priority: High'] }),
          ),
        ),
        tax_name1: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['VAT'] })),
        ),
        tax_name2: v.optional(
          v.pipe(v.string(), v.description('The tax name'), v.metadata({ examples: ['GST'] })),
        ),
        tax_rate1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [20] }),
          ),
        ),
        tax_rate2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [5] }),
          ),
        ),
        tax_name3: v.optional(
          v.pipe(
            v.string(),
            v.description('The tax name'),
            v.metadata({ examples: ['State Tax'] }),
          ),
        ),
        tax_rate3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [8.5] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the invoice'),
          ),
        ),
        invitations: v.optional(
          v.pipe(
            v.array(InvoiceInvitationRequestSchema),
            v.description('An array of objects which define the invitations of the invoice'),
          ),
        ),
        discount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The invoice discount, can be an amount or a percentage'),
            v.metadata({ examples: [15] }),
          ),
        ),
        partial: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The deposit/partial amount'),
            v.metadata({ examples: [250] }),
          ),
        ),
        is_amount_discount: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag determining if the discount is an amount or a percentage'),
            v.metadata({ examples: [true] }),
          ),
        ),
        uses_inclusive_taxes: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines the type of taxes used as either inclusive or exclusive'),
            v.metadata({ examples: [true] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The Invoice Date'),
            v.metadata({ examples: ['2024-03-15'] }),
          ),
        ),
        partial_due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The due date for the deposit/partial amount'),
            v.metadata({ examples: ['2024-03-29'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The due date of the invoice'),
            v.metadata({ examples: ['2024-04-14'] }),
          ),
        ),
        custom_surcharge1: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('First Custom Surcharge'),
            v.metadata({ examples: [25] }),
          ),
        ),
        custom_surcharge2: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Second Custom Surcharge'),
            v.metadata({ examples: [35] }),
          ),
        ),
        custom_surcharge3: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Third Custom Surcharge'),
            v.metadata({ examples: [45] }),
          ),
        ),
        custom_surcharge4: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Fourth Custom Surcharge'),
            v.metadata({ examples: [55] }),
          ),
        ),
        custom_surcharge_tax1: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax2: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax3: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_surcharge_tax4: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The project associated with this invoice'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  deleteApiV1InvoicesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/invoices/{id}',
      tags: ['invoices'],
      summary: 'Delete invoice',
      description: '## DELETE /api/v1/invoices/{id}\n\nHandles the deletion of an invoice by id.\n',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  getApiV1InvoicesIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/invoices/{id}/edit',
      tags: ['invoices'],
      summary: 'Edit invoice',
      description: '## GET /api/v1/invoices/{id}/edit\n\nDisplays an invoice by id for editting\n',
      successDescription: 'Returns the invoice object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  getApiV1InvoicesCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/invoices/create',
      tags: ['invoices'],
      summary: 'Blank invoice',
      description: '## GET /api/v1/invoices/create\n\nReturns a blank object with default values\n',
      successDescription: 'A blank invoice object',
    })
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  postApiV1InvoicesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/invoices/bulk',
      tags: ['invoices'],
      summary: 'Bulk invoice actions',
      description:
        '## POST /api/v1/invoices/bulk\n\nThere are multiple actions that are available including:  \n',
      successDescription: 'The Bulk Action response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        email_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
            ),
          ),
        ),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
            ),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(InvoiceSchema) }))),
  getApiV1InvoicesIdAction: oc
    .route({
      method: 'GET',
      path: '/api/v1/invoices/{id}/{action}',
      tags: ['invoices'],
      summary: 'Custom invoice action',
      description:
        'Performs a custom action on an invoice.  \nThe current range of actions are as follows  \n- clone_to_invoice  \n- clone_to_quote  \n- history  \n- delivery_note  \n- mark_paid  \n- download  \n- archive  \n- delete  \n- email  \n',
      deprecated: true,
      successDescription: 'Returns the invoice object',
    })
    .input(
      v.object({
        id: v.string(),
        action: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  getApiV1InvoiceInvitationKeyDownload: oc
    .route({
      method: 'GET',
      path: '/api/v1/invoice/{invitation_key}/download',
      tags: ['invoices'],
      summary: 'Download invoice PDF',
      description:
        "## GET /api/v1/invoice/{invitation_key}/download\n\nDownloads the invoice PDF by an invitation key: the key in the link a client contact receives.\nTo download by the invoice's hashed id, use /api/v1/invoices/{id}/download.\n",
      successDescription: 'Returns the invoice pdf',
    })
    .input(
      v.object({
        invitation_key: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    ),
  getApiV1InvoicesIdDownload: oc
    .route({
      method: 'GET',
      path: '/api/v1/invoices/{id}/download',
      tags: ['invoices'],
      summary: 'Download invoice PDF by id',
      description:
        "## GET /api/v1/invoices/{id}/download\n\nDownloads the invoice PDF by the invoice's hashed id.\nTo download with the invitation key from a client contact's link instead, use /api/v1/invoice/{invitation_key}/download.\n",
      successDescription: 'Returns the invoice pdf',
    })
    .input(v.object({ id: v.string() })),
  getApiV1InvoicesIdDeliveryNote: oc
    .route({
      method: 'GET',
      path: '/api/v1/invoices/{id}/delivery_note',
      tags: ['invoices'],
      summary: 'Download delivery note',
      description:
        '## GET /api/v1/invoices/{id}/delivery_note\n\nDownloads a specific invoice delivery notes\n',
      successDescription: 'Returns the invoice delivery note pdf',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    ),
  postApiV1InvoicesIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/invoices/{id}/upload',
      tags: ['invoices'],
      summary: 'Add invoice document',
      description:
        '## POST /api/v1/invoices/{id}/upload\n\nHandles the uploading of a document to a invoice\n',
      successDescription: 'Returns the Invoice object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  postApiV1InvoicesInvoicePaymentSchedule: oc
    .route({
      method: 'POST',
      path: '/api/v1/invoices/{invoice}/payment_schedule',
      tags: ['invoices'],
      summary: 'Create an invoice payment schedule',
      description:
        'Creates a payment schedule for the invoice from the schedule in the request body, and returns the invoice. Requires edit access to the invoice. Creates a payment scheduler using the existing scheduler repository.',
      successDescription: 'Payment schedule',
    })
    .input(
      v.object({
        invoice: v.string(),
        next_run: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        frequency_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
            ),
          ),
        ),
        remaining_cycles: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Required with frequency_id.')),
        ),
        parameters: v.optional(
          v.object({
            auto_bill: v.optional(v.boolean(), false),
            schedule: v.optional(
              v.array(
                v.object({
                  id: v.pipe(v.number(), v.integer()),
                  date: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  amount: v.number(),
                  is_amount: v.boolean(),
                }),
              ),
            ),
          }),
        ),
        schedule: v.optional(
          v.pipe(
            v.array(
              v.object({
                date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                amount: v.number(),
                is_amount: v.boolean(),
              }),
            ),
            v.description(
              'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  deleteApiV1InvoicesInvoicePaymentSchedule: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/invoices/{invoice}/payment_schedule',
      tags: ['invoices'],
      summary: 'Delete an invoice payment schedule',
      description:
        'Requires edit access to the invoice. Deletes its payment scheduler and resets partial payment fields.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ invoice: v.string() }))
    .output(v.partial(v.object({ data: InvoiceSchema }))),
  postApiV1InvoicesUpdateReminders: oc
    .route({
      method: 'POST',
      path: '/api/v1/invoices/update_reminders',
      tags: ['invoices'],
      summary: 'Recalculate company invoice reminders',
      description:
        'Queues a job that recalculates the next reminder date of every open invoice of the company. Administrator only. Dispatches the existing reminder update job for the authenticated company.',
      successDescription: 'Update reminders',
    })
    .output(v.partial(v.object({ message: v.string() }))),
  getApiV1Projects: oc
    .route({
      method: 'GET',
      path: '/api/v1/projects',
      tags: ['projects'],
      summary: 'List projects',
      description: 'Lists projects',
      successDescription: 'A list of projects',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc', 'due_date|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ProjectSchema), meta: MetaSchema }))),
  postApiV1Projects: oc
    .route({
      method: 'POST',
      path: '/api/v1/projects',
      tags: ['projects'],
      summary: 'Create project',
      description: 'Adds an project to a company',
      successDescription: 'Returns the saved project object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        name: v.pipe(
          v.string(),
          v.description('Project name'),
          v.metadata({ examples: ['Website Redesign Project'] }),
        ),
        client_id: v.pipe(
          v.string(),
          v.description('The hashed ID of the client'),
          v.metadata({ examples: ['D2J234DFA'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Project description'),
            v.metadata({ examples: ['Complete redesign of company website'] }),
          ),
        ),
        budgeted_hours: v.optional(
          v.pipe(
            v.number(),
            v.description('Budgeted hours for the project'),
            v.metadata({ examples: [120.5] }),
          ),
        ),
        task_rate: v.optional(
          v.pipe(
            v.number(),
            v.description('Hourly rate for tasks in this project'),
            v.metadata({ examples: [75] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Due date for the project'),
            v.metadata({ examples: ['2024-03-31'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the project is deleted'),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp when project was archived'),
            v.metadata({ examples: [1640995200] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('Project color for UI display'),
            v.metadata({ examples: ['#FF5733'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema }))),
  getApiV1ProjectsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/projects/{id}',
      tags: ['projects'],
      summary: 'Show project',
      description: 'Displays a project by id',
      successDescription: 'Returns the expense object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema }))),
  putApiV1ProjectsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/projects/{id}',
      tags: ['projects'],
      summary: 'Update project',
      description: 'Handles the updating of a project by id',
      successDescription: 'Returns the project object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        name: v.pipe(
          v.string(),
          v.description('Project name'),
          v.metadata({ examples: ['Website Redesign Project'] }),
        ),
        client_id: v.pipe(
          v.string(),
          v.description('The hashed ID of the client'),
          v.metadata({ examples: ['D2J234DFA'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Project description'),
            v.metadata({ examples: ['Complete redesign of company website'] }),
          ),
        ),
        budgeted_hours: v.optional(
          v.pipe(
            v.number(),
            v.description('Budgeted hours for the project'),
            v.metadata({ examples: [120.5] }),
          ),
        ),
        task_rate: v.optional(
          v.pipe(
            v.number(),
            v.description('Hourly rate for tasks in this project'),
            v.metadata({ examples: [75] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Due date for the project'),
            v.metadata({ examples: ['2024-03-31'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the project is deleted'),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp when project was archived'),
            v.metadata({ examples: [1640995200] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('Project color for UI display'),
            v.metadata({ examples: ['#FF5733'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema }))),
  deleteApiV1ProjectsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/projects/{id}',
      tags: ['projects'],
      summary: 'Delete project',
      description: 'Handles the deletion of a project by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema }))),
  getApiV1ProjectsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/projects/{id}/edit',
      tags: ['projects'],
      summary: 'Edit project',
      description: 'Displays a project by id',
      successDescription: 'Returns the project object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema }))),
  getApiV1ProjectsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/projects/create',
      tags: ['projects'],
      summary: 'Blank project',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank project object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema }))),
  postApiV1ProjectsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/projects/bulk',
      tags: ['projects'],
      summary: 'Bulk project actions',
      successDescription: 'The Project User response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ProjectSchema) }))),
  postApiV1ProjectsIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/projects/{id}/upload',
      tags: ['projects'],
      summary: 'Uploads a project document',
      description: 'Handles the uploading of a document to a project',
      successDescription: 'Returns the Project object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema }))),
  getApiV1Vendors: oc
    .route({
      method: 'GET',
      path: '/api/v1/vendors',
      tags: ['vendors'],
      summary: 'List vendors',
      description:
        'Lists vendors, search and filters allow fine grained lists to be generated.\n\n    Query parameters can be added to performed more fine grained filtering of the vendors, these are handled by the VendorFilters class which defines the methods available',
      successDescription: 'A list of vendors',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|asc', 'id|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(VendorSchema), meta: MetaSchema }))),
  postApiV1Vendors: oc
    .route({
      method: 'POST',
      path: '/api/v1/vendors',
      tags: ['vendors'],
      summary: 'Create vendor',
      description: 'Adds a vendor to a company',
      successDescription: 'Returns the saved vendor object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        name: v.pipe(
          v.string(),
          v.description('Vendor name'),
          v.metadata({ examples: ['ABC Supply Company'] }),
        ),
        address1: v.optional(
          v.pipe(
            v.string(),
            v.description('Primary address line'),
            v.metadata({ examples: ['123 Main Street'] }),
          ),
        ),
        address2: v.optional(
          v.pipe(
            v.string(),
            v.description('Secondary address line'),
            v.metadata({ examples: ['Suite 100'] }),
          ),
        ),
        city: v.optional(
          v.pipe(v.string(), v.description('City'), v.metadata({ examples: ['New York'] })),
        ),
        state: v.optional(
          v.pipe(v.string(), v.description('State or province'), v.metadata({ examples: ['NY'] })),
        ),
        postal_code: v.optional(
          v.pipe(v.string(), v.description('Postal code'), v.metadata({ examples: ['10001'] })),
        ),
        country_id: v.optional(
          v.pipe(v.string(), v.description('Country ID'), v.metadata({ examples: ['1'] })),
        ),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description('Phone number'),
            v.metadata({ examples: ['+1-555-123-4567'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address'),
            v.metadata({ examples: ['contact@abcsupply.com'] }),
          ),
        ),
        website: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Website URL'),
            v.metadata({ examples: ['https://www.abcsupply.com'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the vendor is deleted'),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp when vendor was archived'),
            v.metadata({ examples: [1640995200] }),
          ),
        ),
        contacts: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  first_name: v.pipe(v.string(), v.metadata({ examples: ['John'] })),
                  last_name: v.pipe(v.string(), v.metadata({ examples: ['Doe'] })),
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.metadata({ examples: ['john.doe@abcsupply.com'] }),
                  ),
                  phone: v.pipe(v.string(), v.metadata({ examples: ['+1-555-123-4567'] })),
                  send_email: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                }),
              ),
            ),
            v.description('Array of vendor contacts'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema }))),
  getApiV1VendorsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/vendors/{id}',
      tags: ['vendors'],
      summary: 'Show vendor',
      description: 'Displays a vendor by id',
      successDescription: 'Returns the vendor object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema }))),
  putApiV1VendorsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/vendors/{id}',
      tags: ['vendors'],
      summary: 'Update vendor',
      description: 'Handles the updating of a vendor by id',
      successDescription: 'Returns the vendor object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        name: v.pipe(
          v.string(),
          v.description('Vendor name'),
          v.metadata({ examples: ['ABC Supply Company'] }),
        ),
        address1: v.optional(
          v.pipe(
            v.string(),
            v.description('Primary address line'),
            v.metadata({ examples: ['123 Main Street'] }),
          ),
        ),
        address2: v.optional(
          v.pipe(
            v.string(),
            v.description('Secondary address line'),
            v.metadata({ examples: ['Suite 100'] }),
          ),
        ),
        city: v.optional(
          v.pipe(v.string(), v.description('City'), v.metadata({ examples: ['New York'] })),
        ),
        state: v.optional(
          v.pipe(v.string(), v.description('State or province'), v.metadata({ examples: ['NY'] })),
        ),
        postal_code: v.optional(
          v.pipe(v.string(), v.description('Postal code'), v.metadata({ examples: ['10001'] })),
        ),
        country_id: v.optional(
          v.pipe(v.string(), v.description('Country ID'), v.metadata({ examples: ['1'] })),
        ),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description('Phone number'),
            v.metadata({ examples: ['+1-555-123-4567'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address'),
            v.metadata({ examples: ['contact@abcsupply.com'] }),
          ),
        ),
        website: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Website URL'),
            v.metadata({ examples: ['https://www.abcsupply.com'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the vendor is deleted'),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp when vendor was archived'),
            v.metadata({ examples: [1640995200] }),
          ),
        ),
        contacts: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  first_name: v.pipe(v.string(), v.metadata({ examples: ['John'] })),
                  last_name: v.pipe(v.string(), v.metadata({ examples: ['Doe'] })),
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.metadata({ examples: ['john.doe@abcsupply.com'] }),
                  ),
                  phone: v.pipe(v.string(), v.metadata({ examples: ['+1-555-123-4567'] })),
                  send_email: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                }),
              ),
            ),
            v.description('Array of vendor contacts'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema }))),
  deleteApiV1VendorsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/vendors/{id}',
      tags: ['vendors'],
      summary: 'Delete vendor',
      description: 'Handles the deletion of a vendor by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema }))),
  getApiV1VendorsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/vendors/{id}/edit',
      tags: ['vendors'],
      summary: 'Edit vendor',
      description: 'Displays a vendor by id',
      successDescription: 'Returns the vendor object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema }))),
  getApiV1VendorsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/vendors/create',
      tags: ['vendors'],
      summary: 'Blank vendor',
      description: 'Returns a blank vendor with default values',
      successDescription: 'A blank vendor object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema }))),
  postApiV1VendorsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/vendors/bulk',
      tags: ['vendors'],
      summary: 'Bulk vendor actions',
      successDescription: 'The Vendor User response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(VendorSchema) }))),
  postApiV1VendorsIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/vendors/{id}/upload',
      tags: ['vendors'],
      summary: 'Uploads a vendor document',
      description: 'Handles the uploading of a document to a vendor',
      successDescription: 'Returns the Vendor object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema }))),
  getApiV1Payments: oc
    .route({
      method: 'GET',
      path: '/api/v1/payments',
      tags: ['payments'],
      summary: 'List payments',
      description:
        'Lists payments, search and filters allow fine grained lists to be generated.\n\n        Query parameters can be added to performed more fine grained filtering of the payments, these are handled by the PaymentFilters class which defines the methods available',
      successDescription: 'A list of payments',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['date|desc', 'amount|asc']] }),
          ),
        ),
        status: v.optional(v.string()),
        client_id: v.optional(v.string()),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filter_deleted_clients: v.optional(v.string()),
        vendor_id: v.optional(v.string()),
        filter: v.optional(v.string()),
        number: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PaymentSchema), meta: MetaSchema }))),
  postApiV1Payments: oc
    .route({
      method: 'POST',
      path: '/api/v1/payments',
      tags: ['payments'],
      summary: 'Create payment',
      description: 'Adds an Payment to the system',
      successDescription: 'Returns the saved Payment object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        email_receipt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the payment category'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        idempotency_key: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique key to ensure idempotent payment processing'),
            v.metadata({ examples: ['key_1234567890abcdef'] }),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        client_contact_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client contact hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        type_id: v.optional(PaymentTypeSchema),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The Payment date'),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        transaction_reference: v.optional(
          v.pipe(
            v.string(),
            v.description('The transaction reference as defined by the payment gateway'),
            v.metadata({ examples: ['xcsSxcs124asd'] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The private notes of the payment'),
            v.metadata({ examples: ['The payment was refunded due to error'] }),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('The amount of this payment'),
            v.metadata({ examples: [10] }),
          ),
        ),
        invoices: v.optional(v.pipe(v.array(InvoicePaymentableSchema), v.description(''))),
        credits: v.optional(v.pipe(v.array(CreditPaymentableSchema), v.description(''))),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The payment number - is a unique alpha numeric number per payment per company',
            ),
            v.metadata({ examples: ['PAY_101'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema }))),
  getApiV1PaymentsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/payments/{id}',
      tags: ['payments'],
      summary: 'Show payment',
      description: 'Displays an Payment by id',
      successDescription: 'Returns the Payment object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema }))),
  putApiV1PaymentsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/payments/{id}',
      tags: ['payments'],
      summary: 'Update payment',
      description: 'Handles the updating of an Payment by id',
      successDescription: 'Returns the Payment object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        category_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the payment category'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        idempotency_key: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique key to ensure idempotent payment processing'),
            v.metadata({ examples: ['key_1234567890abcdef'] }),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        client_contact_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client contact hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        type_id: v.optional(PaymentTypeSchema),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The Payment date'),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        transaction_reference: v.optional(
          v.pipe(
            v.string(),
            v.description('The transaction reference as defined by the payment gateway'),
            v.metadata({ examples: ['xcsSxcs124asd'] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The private notes of the payment'),
            v.metadata({ examples: ['The payment was refunded due to error'] }),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('The amount of this payment'),
            v.metadata({ examples: [10] }),
          ),
        ),
        invoices: v.optional(v.pipe(v.array(InvoicePaymentableSchema), v.description(''))),
        credits: v.optional(v.pipe(v.array(CreditPaymentableSchema), v.description(''))),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The payment number - is a unique alpha numeric number per payment per company',
            ),
            v.metadata({ examples: ['PAY_101'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema }))),
  deleteApiV1PaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/payments/{id}',
      tags: ['payments'],
      summary: 'Delete payment',
      description: 'Handles the deletion of an Payment by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema }))),
  getApiV1PaymentsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/payments/{id}/edit',
      tags: ['payments'],
      summary: 'Edit payment',
      description: 'Displays an Payment by id',
      successDescription: 'Returns the Payment object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema }))),
  getApiV1PaymentsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/payments/create',
      tags: ['payments'],
      summary: 'Blank payment',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank Payment object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema }))),
  postApiV1PaymentsRefund: oc
    .route({
      method: 'POST',
      path: '/api/v1/payments/refund',
      tags: ['payments'],
      summary: 'Refund payment',
      description: 'Adds an Refund to the system',
      successDescription: 'Returns the saved Payment object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The payment hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        invitation_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The invitation hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        client_contact_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The client contact hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        type_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The payment type id (see PaymentType for the values), an empty string when not set',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.description('The Payment date'),
            v.metadata({ examples: ['1-1-2014'] }),
          ),
        ),
        transaction_reference: v.optional(
          v.pipe(
            v.string(),
            v.description('The transaction reference as defined by the payment gateway'),
            v.metadata({ examples: ['xcsSxcs124asd'] }),
          ),
        ),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('The private notes of the payment'),
            v.metadata({ examples: ['The payment was refunded due to error'] }),
          ),
        ),
        is_manual: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flags whether the payment was made manually or processed via a gateway'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if the payment has been deleted'),
            v.metadata({ examples: [true] }),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('The amount of this payment'),
            v.metadata({ examples: [10] }),
          ),
        ),
        refunded: v.optional(
          v.pipe(
            v.number(),
            v.description('The refunded amount of this payment'),
            v.metadata({ examples: [10] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
        ),
        archived_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
        ),
        company_gateway_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The company gateway id'),
            v.metadata({ examples: ['3'] }),
          ),
        ),
        paymentables: v.optional(
          v.pipe(
            v.array(PaymentableSchema),
            v.description('The invoices and credits this payment is applied to'),
          ),
        ),
        invoices: v.optional(v.pipe(v.array(InvoicePaymentableSchema), v.description(''))),
        credits: v.optional(v.pipe(v.array(CreditPaymentableSchema), v.description(''))),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The payment number - is a unique alpha numeric number per payment per company',
            ),
            v.metadata({ examples: ['PAY_101'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field for storing additional information'),
            v.metadata({ examples: ['Payment reference 123'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field for storing additional information'),
            v.metadata({ examples: ['Approved by John'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field for storing additional information'),
            v.metadata({ examples: ['Urgent payment'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field for storing additional information'),
            v.metadata({ examples: ['Q1 2024'] }),
          ),
        ),
        exchange_currency_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the exchange currency'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        exchange_rate: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The exchange rate used for currency conversion'),
            v.metadata({ examples: [1] }),
          ),
        ),
        tags: v.optional(
          v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
        ),
        applied: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The amount of this payment already applied to invoices or credits'),
            v.metadata({ examples: [50], readOnly: true }),
          ),
        ),
        transaction_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed id of the related bank transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the payment was created, as a Unix timestamp in seconds'),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
        ),
        gateway_type_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The payment gateway type id'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        status_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The payment status id'),
            v.metadata({ examples: ['4'] }),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The project associated with this payment'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The vendor associated with this payment'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        currency_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency id of the payment'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        documents: v.optional(
          v.pipe(v.array(DocumentSchema), v.description('The documents attached to the payment')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema }))),
  postApiV1PaymentsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/payments/bulk',
      tags: ['payments'],
      summary: 'Bulk payment actions',
      successDescription: 'The Payment response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PaymentSchema) }))),
  postApiV1PaymentsIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/payments/{id}/upload',
      tags: ['payments'],
      summary: 'Upload a payment document',
      description: 'Handles the uploading of a document to a payment',
      successDescription: 'Returns the Payment object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema }))),
  postApiV1EmailsClientHistoryClient: oc
    .route({
      method: 'POST',
      path: '/api/v1/emails/clientHistory/{client}',
      tags: ['emails'],
      summary: 'Get client email history',
      description: 'Read-only POST. Requires view access to the client.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ client: v.string() }))
    .output(v.array(v.object({}))),
  postApiV1EmailsEntityHistory: oc
    .route({
      method: 'POST',
      path: '/api/v1/emails/entityHistory',
      tags: ['emails'],
      summary: 'Get entity email history',
      description: 'Read-only POST. The entity must belong to the authenticated company.',
      successDescription: 'Successful response.',
    })
    .input(EntityEmailHistoryRequestSchema)
    .output(v.array(v.object({}))),
  getApiV1Clients: oc
    .route({
      method: 'GET',
      path: '/api/v1/clients',
      tags: ['clients'],
      summary: 'List clients\n',
      description:
        '###  GET /api/v1/clients  \nWhen retrieving a list of clients you can also chain query parameters in order to filter the dataset that is returned. For example, you can send a request to the following URL to retrieve clients that have a balance greater than 1000\n  \n```\n/api/v1/clients?balance=gt:1000\n``` \n\nYou can also sort the results by adding a sort parameter. The following example will sort the results by the client name in descending order\n\n```\n/api/v1/clients?sort=name|desc\n```\n\nYou can also combine multiple filters together. The following example will return clients that have a balance greater than 1000 and are not deleted and have a name that starts with "Bob"\n\n```\n/api/v1/clients?balance=gt:1000&name=Bob\n```\n\nIf you wish to retrieve child relations, you can also combine the query parameter `?include=` with a comma separated list of relationships\n\n```\n/api/v1/clients?include=activities,ledger,system_logs\'\n```\n\nThe per_page and page variables allow pagination of the list of clients. The following example will return the second page of clients with 15 clients per page\n\n```\n/api/v1/clients?per_page=15&page=2\n```\n\nThe default per_page value is 20.\n',
      successDescription: 'A list of clients',
    })
    .input(
      v.object({
        include: v.optional(v.string()),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['name|desc', 'balance|asc']] }),
          ),
        ),
        status: v.optional(v.string()),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filter_deleted_clients: v.optional(v.string()),
        name: v.optional(v.string()),
        balance: v.optional(v.string()),
        between_balance: v.optional(v.string()),
        email: v.optional(v.string()),
        id_number: v.optional(v.string()),
        number: v.optional(v.string()),
        filter: v.optional(v.string()),
        group: v.optional(v.string()),
        client_id: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ClientSchema), meta: MetaSchema }))),
  postApiV1Clients: oc
    .route({
      method: 'POST',
      path: '/api/v1/clients',
      tags: ['clients'],
      summary: 'Create client',
      description:
        '\n##  POST /api/v1/clients  \nAdds a client to a company\n  \n> 🚨 Important    \nWhen creating (or updating) a client you must include the child contacts with all mutating requests. Client contacts cannot be modified in isolation.\n',
      successDescription: 'Returns the saved client object',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the client'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
        ),
        contacts: v.optional(
          v.pipe(
            v.array(ClientContactRequestSchema),
            v.description('A list of contacts associated with the client'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the client company or organization'),
            v.metadata({ examples: ['Bob & Co Housekeeping'] }),
          ),
        ),
        website: v.optional(
          v.pipe(
            v.string(),
            v.description('The website URL of the client company or organization'),
            v.metadata({ examples: ['https://www.boandco-housekeeping.com'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Notes that are only visible to the user who created the client'),
            v.metadata({ examples: ['Client prefers email communication over phone calls'] }),
          ),
        ),
        industry_id: v.optional(
          v.pipe(
            v.number(),
            v.description('The unique identifier of the industry the client operates in'),
            v.metadata({ examples: [5] }),
          ),
        ),
        size_id: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The unique identifier for the size category of the client company or organization',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        address1: v.optional(
          v.pipe(
            v.string(),
            v.description("First line of the client's address"),
            v.metadata({ examples: ['123 Main St'] }),
          ),
        ),
        address2: v.optional(
          v.pipe(
            v.string(),
            v.description("Second line of the client's address, if needed"),
            v.metadata({ examples: ['Apt 4B'] }),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.string(),
            v.description('The city the client is located in'),
            v.metadata({ examples: ['Beverly Hills'] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description('The state, province, or locality the client is located in'),
            v.metadata({ examples: ['California'] }),
          ),
        ),
        postal_code: v.optional(
          v.pipe(
            v.string(),
            v.description('The postal code or ZIP code of the client'),
            v.metadata({ examples: ['90210'] }),
          ),
        ),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description("The client's phone number"),
            v.metadata({ examples: ['555-3434-3434'] }),
          ),
        ),
        country_id: v.optional(CountryTypeSchema),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['Preferred contact: Email'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['Account manager: John Doe'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['VIP client: Yes'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['Annual contract value: $50,000'] }),
          ),
        ),
        vat_number: v.optional(
          v.pipe(
            v.string(),
            v.description("The client's VAT (Value Added Tax) number, if applicable"),
            v.metadata({ examples: ['VAT123456'] }),
          ),
        ),
        id_number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identification number for the client, such as a tax ID or business registration number',
            ),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A system-assigned unique number for the client, typically used for invoicing purposes',
            ),
            v.metadata({ examples: ['CL-0001'] }),
          ),
        ),
        shipping_address1: v.optional(
          v.pipe(
            v.string(),
            v.description("First line of the client's shipping address"),
            v.metadata({ examples: ['5 Wallaby Way'] }),
          ),
        ),
        shipping_address2: v.optional(
          v.pipe(
            v.string(),
            v.description("Second line of the client's shipping address, if needed"),
            v.metadata({ examples: ['Suite 5'] }),
          ),
        ),
        shipping_city: v.optional(
          v.pipe(
            v.string(),
            v.description("The city of the client's shipping address"),
            v.metadata({ examples: ['Perth'] }),
          ),
        ),
        shipping_state: v.optional(
          v.pipe(
            v.string(),
            v.description("The state, province, or locality of the client's shipping address"),
            v.metadata({ examples: ['Western Australia'] }),
          ),
        ),
        shipping_postal_code: v.optional(
          v.pipe(
            v.string(),
            v.description("The postal code or ZIP code of the client's shipping address"),
            v.metadata({ examples: ['6110'] }),
          ),
        ),
        shipping_country_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
            ),
            v.metadata({ examples: [4] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean value indicating whether the client has been deleted or not'),
            v.metadata({ examples: [false], readOnly: true }),
          ),
        ),
        group_settings_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The group settings assigned to the client'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        routing_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The routing address id for e-invoicing for this client'),
            v.metadata({ examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'] }),
          ),
        ),
        is_tax_exempt: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag which defines if the client is exempt from taxes'),
            v.metadata({ examples: [false] }),
          ),
        ),
        has_valid_vat_number: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag which defines if the client has a valid VAT number'),
            v.metadata({ examples: [false] }),
          ),
        ),
        classification: v.optional(
          v.pipe(
            v.string(),
            v.description('The classification of the client'),
            v.metadata({ examples: ['individual'] }),
          ),
        ),
        settings: v.optional(ClientSettingsSchema),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema }))),
  getApiV1ClientsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/clients/{id}',
      tags: ['clients'],
      summary: 'Show client',
      description: '##  GET /api/v1/clients/{id}\n\nDisplays a client by id\n',
      successDescription: 'Returns the client object',
    })
    .input(
      v.object({
        id: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema }))),
  putApiV1ClientsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/clients/{id}',
      tags: ['clients'],
      summary: 'Update client',
      description:
        '##  PUT /api/v1/clients/{id}\n\nHandles the updating of a client by id\n\n> 🚨 Important    \nWhen creating (or updating) a client you must include the child contacts with all mutating requests. Client contacts cannot be modified in isolation.\n',
      successDescription: 'Returns the client object',
    })
    .input(
      v.object({
        id: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        contacts: v.optional(
          v.pipe(
            v.array(ClientContactRequestSchema),
            v.description('A list of contacts associated with the client'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the client company or organization'),
            v.metadata({ examples: ['Bob & Co Housekeeping'] }),
          ),
        ),
        website: v.optional(
          v.pipe(
            v.string(),
            v.description('The website URL of the client company or organization'),
            v.metadata({ examples: ['https://www.boandco-housekeeping.com'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Notes that are only visible to the user who created the client'),
            v.metadata({ examples: ['Client prefers email communication over phone calls'] }),
          ),
        ),
        industry_id: v.optional(
          v.pipe(
            v.number(),
            v.description('The unique identifier of the industry the client operates in'),
            v.metadata({ examples: [5] }),
          ),
        ),
        size_id: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The unique identifier for the size category of the client company or organization',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        address1: v.optional(
          v.pipe(
            v.string(),
            v.description("First line of the client's address"),
            v.metadata({ examples: ['123 Main St'] }),
          ),
        ),
        address2: v.optional(
          v.pipe(
            v.string(),
            v.description("Second line of the client's address, if needed"),
            v.metadata({ examples: ['Apt 4B'] }),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.string(),
            v.description('The city the client is located in'),
            v.metadata({ examples: ['Beverly Hills'] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description('The state, province, or locality the client is located in'),
            v.metadata({ examples: ['California'] }),
          ),
        ),
        postal_code: v.optional(
          v.pipe(
            v.string(),
            v.description('The postal code or ZIP code of the client'),
            v.metadata({ examples: ['90210'] }),
          ),
        ),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description("The client's phone number"),
            v.metadata({ examples: ['555-3434-3434'] }),
          ),
        ),
        country_id: v.optional(CountryTypeSchema),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['Preferred contact: Email'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['Account manager: John Doe'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['VIP client: Yes'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['Annual contract value: $50,000'] }),
          ),
        ),
        vat_number: v.optional(
          v.pipe(
            v.string(),
            v.description("The client's VAT (Value Added Tax) number, if applicable"),
            v.metadata({ examples: ['VAT123456'] }),
          ),
        ),
        id_number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identification number for the client, such as a tax ID or business registration number',
            ),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A system-assigned unique number for the client, typically used for invoicing purposes',
            ),
            v.metadata({ examples: ['CL-0001'] }),
          ),
        ),
        shipping_address1: v.optional(
          v.pipe(
            v.string(),
            v.description("First line of the client's shipping address"),
            v.metadata({ examples: ['5 Wallaby Way'] }),
          ),
        ),
        shipping_address2: v.optional(
          v.pipe(
            v.string(),
            v.description("Second line of the client's shipping address, if needed"),
            v.metadata({ examples: ['Suite 5'] }),
          ),
        ),
        shipping_city: v.optional(
          v.pipe(
            v.string(),
            v.description("The city of the client's shipping address"),
            v.metadata({ examples: ['Perth'] }),
          ),
        ),
        shipping_state: v.optional(
          v.pipe(
            v.string(),
            v.description("The state, province, or locality of the client's shipping address"),
            v.metadata({ examples: ['Western Australia'] }),
          ),
        ),
        shipping_postal_code: v.optional(
          v.pipe(
            v.string(),
            v.description("The postal code or ZIP code of the client's shipping address"),
            v.metadata({ examples: ['6110'] }),
          ),
        ),
        shipping_country_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
            ),
            v.metadata({ examples: [4] }),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A boolean value indicating whether the client has been deleted or not'),
            v.metadata({ examples: [false], readOnly: true }),
          ),
        ),
        group_settings_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The group settings assigned to the client'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        ),
        routing_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The routing address id for e-invoicing for this client'),
            v.metadata({ examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'] }),
          ),
        ),
        is_tax_exempt: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag which defines if the client is exempt from taxes'),
            v.metadata({ examples: [false] }),
          ),
        ),
        has_valid_vat_number: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag which defines if the client has a valid VAT number'),
            v.metadata({ examples: [false] }),
          ),
        ),
        classification: v.optional(
          v.pipe(
            v.string(),
            v.description('The classification of the client'),
            v.metadata({ examples: ['individual'] }),
          ),
        ),
        settings: v.optional(ClientSettingsSchema),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema }))),
  deleteApiV1ClientsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/clients/{id}',
      tags: ['clients'],
      summary: 'Delete client',
      description:
        '##  DELETE /api/v1/clients/{id}\n\nHandles the deletion of a client by id\n\n> ❗ Note\nDeleting a client does not purge the client from the system. The delete action will remove the clients data from all \nviews in the application but keep it on file in case it needs to be restored.\n\nA Client can be later restored reversing this action.  \n\nTo permanently wipe a client and all of their records from the system, use the [/purge route](/#tag/clients/POST/api/v1/clients/{id}/purge)\n',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema }))),
  getApiV1ClientsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/clients/{id}/edit',
      tags: ['clients'],
      summary: 'Edit Client',
      description:
        '##  GET /api/v1/clients/{id}/edit\nDisplays a client by id, essentially an alias of the show route\n',
      successDescription: 'Returns the client object',
    })
    .input(
      v.object({
        id: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema }))),
  getApiV1ClientsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/clients/create',
      tags: ['clients'],
      summary: 'Blank Client',
      description:
        '##  GET /api/v1/clients/create  \n\nReturns a blank object with default values\n',
      successDescription: 'A blank client object',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema }))),
  postApiV1ClientsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/clients/bulk',
      tags: ['clients'],
      summary: 'Bulk client actions',
      description:
        "##  POST /api/v1/clients/bulk\n\nBulk actions allow to make changes to multiple clients in a single request the following actions are supported\n\n- archive\n- restore\n- delete\n- template _requires template,template_id properties also_\n- assign_group _requires group_settings_id also_\n- bulk_update _requires column,new_value also_\n\nAll of these actions require an array of client ids to perform the requested action on ie.\n\n\"ids\":['id1','id2']\n\nactions such as template, assign_group and bulk_update also require additional properties to be passed in the request\n\n- template\n\nThe template bulk action allows the creation of a custom template using the provided template_id to be run against the array of clients provided.\n\n- assign_group\n\nAllows setting multiple clients to a single group\n\n- bulk_update\n\nAllows updating certain columns on the client model in bulk. the current list of supported columns that can be updated archived_at:\n\n- public_notes\n- industry_id\n- size_id\n- country_id\n- custom_value1\n- custom_value2\n- custom_value3\n- custom_value4\n",
      successDescription: 'The Client list Response of the updated clients that were bulk updated',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ClientSchema) }))),
  postApiV1ClientsIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/clients/{id}/upload',
      tags: ['clients'],
      summary: 'Add client document',
      description:
        '##  POST /api/v1/clients/{id}/upload\n\nHandles the uploading of a document to a client, please note due to a quirk in REST you will need to use a _method parameter with value of POST\n',
      successDescription: 'Returns the client object',
    })
    .input(
      v.object({
        id: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema }))),
  postApiV1ClientsIdPurge: oc
    .route({
      method: 'POST',
      path: '/api/v1/clients/{id}/purge',
      tags: ['clients'],
      summary: 'Purge client',
      description:
        '##  POST /api/v1/clients/{id}/purge\n\nHandles purging a client.\n\n> ❗ Note\nThis is a destructive action.\nThis action will remove all data associated with the client and cannot be undone.\n',
      successDescription: 'Returns the client object',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ message: v.string() }))),
  postApiV1ClientsIdMergeableClientHashedIdMerge: oc
    .route({
      method: 'POST',
      path: '/api/v1/clients/{id}/{mergeable_client_hashed_id}/merge',
      tags: ['clients'],
      summary: 'Merge client',
      description:
        '##  POST /api/v1/clients/{id}/{mergeable_client_hashed_id}/merge\n\nHandles merging 2 clients\n\nThe id parameter is the client that will be the primary client after the merge has completed. \n\nThe mergeable_client_hashed_id is the client that will be merged into the primary client, this clients records will be updated and associated with the primary client.\n\n> 🚨 **Important**    \nThis action requires elevated permissions, please note the X-API-PASSWORD header requirements for this route.\n',
      successDescription: 'Returns the client object',
    })
    .input(
      v.object({
        id: v.string(),
        mergeable_client_hashed_id: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
      }),
    ),
  postApiV1ClientStatement: oc
    .route({
      method: 'POST',
      path: '/api/v1/client_statement',
      tags: ['clients'],
      summary: 'Client statement PDF',
      description:
        '##  POST /api/v1/client_statement\n\nReturn a PDF of the client statement\n\nYou may also pass the query parameter `?send_email=true` to send the statement via email to the client.\n',
      successDescription: 'Returns the client object',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        send_email: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date of the statement period - format Y-m-d'),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date of the statement period - format Y-m-d'),
          ),
        ),
        client_id: v.optional(v.pipe(v.string(), v.description('The hashed ID of the client'))),
        show_payments_table: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag which determines if the payments table is shown'),
          ),
        ),
        show_credits_table: v.optional(
          v.pipe(v.boolean(), v.description('Flag which determines if the credits table is shown')),
        ),
        show_aging_table: v.optional(
          v.pipe(v.boolean(), v.description('Flag which determines if the aging table is shown')),
        ),
      }),
    ),
  postApiV1ReactivateEmailBounceId: oc
    .route({
      method: 'POST',
      path: '/api/v1/reactivate_email/{bounce_id}',
      tags: ['clients'],
      summary: 'Removes email suppression of a user in the system',
      description:
        '##  POST /api/v1/reactivate_email/{bounce_id}\n\nEmails are suppressed by PostMark, when they receive a Hard bounce / Spam Complaint. This endpoint allows you to remove the suppression and send emails to the user again.\n',
      successDescription: 'Success',
    })
    .input(
      v.object({
        bounce_id: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
      }),
    ),
  postApiV1ClientsClientUpdateTaxData: oc
    .route({
      method: 'POST',
      path: '/api/v1/clients/{client}/updateTaxData',
      tags: ['clients'],
      summary: 'Update tax data',
      description:
        '##  POST /api/v1/clients/{client}/updateTaxData\n\nUpdates the clients tax data - if their address has changed\n',
      successDescription: 'Success',
    })
    .input(
      v.object({
        client: v.string(),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
      }),
    ),
  postApiV1ClientsClientDocuments: oc
    .route({
      method: 'POST',
      path: '/api/v1/clients/{client}/documents',
      tags: ['clients'],
      summary: 'List client documents',
      description: 'Read-only POST. Requires view access to the client.',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        client: v.string(),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(DocumentSchema), meta: MetaSchema }))),
  postApiV1ClientsClientShowSettings: oc
    .route({
      method: 'POST',
      path: '/api/v1/clients/{client}/show_settings',
      tags: ['clients'],
      summary: 'Get resolved client settings map',
      description:
        'Returns the settings set on the client itself and the settings inherited only from its group, with their labels and values. Read-only POST. Requires view access to the client. Returns the effective settings map and its sources.',
      successDescription: 'Client settings',
    })
    .input(v.object({ client: v.string() }))
    .output(
      v.partial(
        v.object({ group_settings: v.array(v.object({})), client_settings: v.array(v.object({})) }),
      ),
    ),
  getApiV1ClientsClientVatStatus: oc
    .route({
      method: 'GET',
      path: '/api/v1/clients/{client}/vat_status',
      tags: ['clients'],
      summary: 'Get cached client VAT status',
      description:
        'Requires view access to the client. A completed cached status is consumed by this request.',
      successDescription: 'Successful response.',
    })
    .input(v.object({ client: v.string() }))
    .output(v.partial(v.object({ message: v.nullable(v.string()) }))),
  getApiV1PurchaseOrders: oc
    .route({
      method: 'GET',
      path: '/api/v1/purchase_orders',
      tags: ['Purchase Orders'],
      summary: 'List purchase orders',
      description:
        'Lists purchase orders, search and filters allow fine grained lists to be generated.\n     *\n     *      Query parameters can be added to performed more fine grained filtering of the purchase orders, these are handled by the PurchaseOrderFilters class which defines the methods available',
      successDescription: 'A list of purchase orders',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['number|asc', 'date|desc']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PurchaseOrderSchema), meta: MetaSchema }))),
  postApiV1PurchaseOrders: oc
    .route({
      method: 'POST',
      path: '/api/v1/purchase_orders',
      tags: ['Purchase Orders'],
      summary: 'Create purchase order',
      description: 'Adds a purchase order to the system',
      successDescription: 'Returns the saved purchase order object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        vendor_id: v.pipe(
          v.string(),
          v.description('The hashed ID of the vendor'),
          v.metadata({ examples: ['D2J234DFA'] }),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Purchase order date'),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Due date for the purchase order'),
            v.metadata({ examples: ['2024-01-31'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Private notes for the purchase order'),
            v.metadata({ examples: ['Internal notes about this purchase order'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Public notes for the purchase order'),
            v.metadata({ examples: ['Please deliver to our warehouse'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  quantity: v.pipe(v.number(), v.metadata({ examples: [10] })),
                  cost: v.pipe(v.number(), v.metadata({ examples: [25] })),
                  product_key: v.pipe(v.string(), v.metadata({ examples: ['PROD_001'] })),
                  notes: v.pipe(v.string(), v.metadata({ examples: ['Office supplies'] })),
                  discount: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  is_amount_discount: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  tax_name1: v.pipe(v.string(), v.metadata({ examples: ['Sales Tax'] })),
                  tax_rate1: v.pipe(v.number(), v.metadata({ examples: [8.5] })),
                  tax_name2: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  tax_rate2: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  tax_name3: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  tax_rate3: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  sort_id: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
                  custom_value1: v.pipe(v.string(), v.metadata({ examples: ['Department: IT'] })),
                  custom_value2: v.pipe(v.string(), v.metadata({ examples: ['Priority: High'] })),
                  custom_value3: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Approved by Manager'] }),
                  ),
                  custom_value4: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Budget Code: IT-2024'] }),
                  ),
                  type_id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                  tax_id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                }),
              ),
            ),
            v.description('Array of line items for the purchase order'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema }))),
  getApiV1PurchaseOrdersId: oc
    .route({
      method: 'GET',
      path: '/api/v1/purchase_orders/{id}',
      tags: ['Purchase Orders'],
      summary: 'Show purchase order',
      description: 'Displays an purchase order by id',
      successDescription: 'Returns the purchase order object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema }))),
  putApiV1PurchaseOrdersId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/purchase_orders/{id}',
      tags: ['Purchase Orders'],
      summary: 'Update purchase order',
      description: 'Handles the updating of a purchase order by id',
      successDescription: 'Returns the purchase order object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        vendor_id: v.pipe(
          v.string(),
          v.description('The hashed ID of the vendor'),
          v.metadata({ examples: ['D2J234DFA'] }),
        ),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Purchase order date'),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('Due date for the purchase order'),
            v.metadata({ examples: ['2024-01-31'] }),
          ),
        ),
        private_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Private notes for the purchase order'),
            v.metadata({ examples: ['Internal notes about this purchase order'] }),
          ),
        ),
        public_notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Public notes for the purchase order'),
            v.metadata({ examples: ['Please deliver to our warehouse'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 1'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 2'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 3'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom field value 4'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  quantity: v.pipe(v.number(), v.metadata({ examples: [10] })),
                  cost: v.pipe(v.number(), v.metadata({ examples: [25] })),
                  product_key: v.pipe(v.string(), v.metadata({ examples: ['PROD_001'] })),
                  notes: v.pipe(v.string(), v.metadata({ examples: ['Office supplies'] })),
                  discount: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  is_amount_discount: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  tax_name1: v.pipe(v.string(), v.metadata({ examples: ['Sales Tax'] })),
                  tax_rate1: v.pipe(v.number(), v.metadata({ examples: [8.5] })),
                  tax_name2: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  tax_rate2: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  tax_name3: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  tax_rate3: v.pipe(v.number(), v.metadata({ examples: [0] })),
                  sort_id: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
                  custom_value1: v.pipe(v.string(), v.metadata({ examples: ['Department: IT'] })),
                  custom_value2: v.pipe(v.string(), v.metadata({ examples: ['Priority: High'] })),
                  custom_value3: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Approved by Manager'] }),
                  ),
                  custom_value4: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Budget Code: IT-2024'] }),
                  ),
                  type_id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                  tax_id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                }),
              ),
            ),
            v.description('Array of line items for the purchase order'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema }))),
  deleteApiV1PurchaseOrdersId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/purchase_orders/{id}',
      tags: ['Purchase Orders'],
      summary: 'Delete purchase order',
      description: 'Handles the deletion of an purchase orders by id',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema }))),
  getApiV1PurchaseOrdersIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/purchase_orders/{id}/edit',
      tags: ['Purchase Orders'],
      summary: 'Edit purchase order',
      description: 'Displays an purchase order by id',
      successDescription: 'Returns the purchase order object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema }))),
  getApiV1PurchaseOrdersCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/purchase_orders/create',
      tags: ['Purchase Orders'],
      summary: 'Blank purchase order',
      description: 'Returns a blank object with default values',
      successDescription: 'A blank purchase order object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema }))),
  postApiV1PurchaseOrdersBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/purchase_orders/bulk',
      tags: ['Purchase Orders'],
      summary: 'Bulk purchase order action',
      successDescription: 'The Bulk Action response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
        ),
        ids: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PurchaseOrderSchema) }))),
  getApiV1PurchaseOrdersIdAction: oc
    .route({
      method: 'GET',
      path: '/api/v1/purchase_orders/{id}/{action}',
      tags: ['Purchase Orders'],
      summary: 'Custom purchase order actions',
      description:
        'Performs a custom action on an purchase order.\n     *\n     *        The current range of actions are as follows\n     *        - mark_paid\n     *        - download\n     *        - archive\n     *        - delete\n     *        - email',
      deprecated: true,
      successDescription: 'Returns the purchase order object',
    })
    .input(
      v.object({
        id: v.string(),
        action: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema }))),
  postApiV1PurchaseOrdersIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/purchase_orders/{id}/upload',
      tags: ['Purchase Orders'],
      summary: 'Uploads a purchase order document',
      description: 'Handles the uploading of a document to a purchase_order',
      successDescription: 'Returns the Purchase Order object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema }))),
  getApiV1PurchaseOrderInvitationKeyDownload: oc
    .route({
      method: 'GET',
      path: '/api/v1/purchase_order/{invitation_key}/download',
      tags: ['Purchase Orders'],
      summary: 'Download a purchase order PDF',
      description: 'Downloads a specific purchase order',
      successDescription: 'Returns the Purchase Order pdf',
    })
    .input(
      v.object({
        invitation_key: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    ),
  postApiV1ChartsChartSummary: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/chart_summary',
      tags: ['charts'],
      summary: 'Get dashboard chart summary',
      description:
        'Returns the invoice, outstanding, payment and expense series for the dashboard chart between start_date and end_date, per currency id and aggregated under key 999. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      successDescription: 'Chart summary',
    })
    .input(ChartDateRequestSchema)
    .output(
      v.pipe(
        v.partial(v.looseObject({ start_date: v.string(), end_date: v.string() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['start_date', 'end_date'].includes(key) || v.safeParse(v.object({}), value).success,
          ),
        ),
      ),
    ),
  postApiV1ChartsEntityTotals: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/entity_totals',
      tags: ['charts'],
      summary: 'Get entity totals',
      description:
        'Returns the amount and record count of an entity list per currency id. Archived and deleted records are excluded, as are records of archived or deleted clients and purchase orders of archived or deleted vendors. Results retain the current user visibility scope of the entity list. Client totals require permission to view client balances.',
      successDescription: 'Entity totals keyed by currency id',
    })
    .input(
      v.object({
        entity: v.pipe(
          v.picklist([
            'clients',
            'invoices',
            'quotes',
            'credits',
            'payments',
            'recurring_invoices',
            'purchase_orders',
            'expenses',
            'recurring_expenses',
          ]),
          v.description(
            'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.record(
            v.string(),
            v.partial(
              v.object({
                amount: v.pipe(v.string(), v.metadata({ examples: ['123.45'] })),
                count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
              }),
            ),
          ),
        }),
      ),
    ),
  postApiV1ChartsAnalyticsSummary: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/analytics_summary',
      tags: ['charts'],
      summary: 'Get analytics summary',
      description:
        'Returns the time series for the analytics charts between start_date and end_date, per currency id and aggregated under key 999. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      successDescription: 'Chart analytics summary',
    })
    .input(ChartDateRequestSchema)
    .output(
      v.pipe(
        v.partial(v.looseObject({ start_date: v.string(), end_date: v.string() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['start_date', 'end_date'].includes(key) || v.safeParse(v.object({}), value).success,
          ),
        ),
      ),
    ),
  postApiV1ChartsAnalyticsTotals: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/analytics_totals',
      tags: ['charts'],
      summary: 'Get analytics totals',
      description:
        'Returns the KPI totals for the analytics dashboard cards between start_date and end_date, per currency id and aggregated under key 999. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      successDescription: 'Chart analytics totals',
    })
    .input(ChartDateRequestSchema)
    .output(
      v.pipe(
        v.partial(
          v.looseObject({
            currencies: v.record(v.string(), v.string()),
            start_date: v.string(),
            end_date: v.string(),
          }),
        ),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['currencies', 'start_date', 'end_date'].includes(key) ||
              v.safeParse(v.object({}), value).success,
          ),
        ),
      ),
    ),
  postApiV1ChartsCashflowForecast: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/cashflow_forecast',
      tags: ['charts'],
      summary: 'Get cash flow forecast',
      description:
        'Returns the projected inflows and outflows between start_date and end_date, grouped by bucket_type (monthly by default). Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      successDescription: 'Chart cashflow forecast',
    })
    .input(ChartForecastRequestSchema)
    .output(
      v.partial(
        v.object({
          start_date: v.string(),
          end_date: v.string(),
          bucket_type: v.string(),
          buckets: v.array(
            v.partial(
              v.object({
                period: v.string(),
                period_start: v.string(),
                period_end: v.string(),
                inflows: v.any(),
                outflows: v.any(),
                net: v.number(),
                weighted_net: v.number(),
                confidence: v.number(),
              }),
            ),
          ),
          totals: v.partial(
            v.object({
              total_inflows: v.number(),
              weighted_inflows: v.number(),
              total_outflows: v.number(),
              net: v.number(),
              weighted_net: v.number(),
            }),
          ),
        }),
      ),
    ),
  postApiV1ChartsClientPaymentAnalytics: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/client_payment_analytics',
      tags: ['charts'],
      summary: 'Get client payment analytics',
      description:
        'Returns payment scorecards per client, including a payment risk score. Requires administrator access or view_dashboard permission. Results retain the current user visibility scope.',
      successDescription: 'Chart client payment analytics',
    })
    .input(ChartDateRequestSchema)
    .output(
      v.partial(
        v.object({
          company_summary: v.partial(
            v.object({
              avg_payment_days: v.number(),
              stddev_payment_days: v.number(),
              total_invoices: v.number(),
              late_payment_ratio: v.number(),
            }),
          ),
          thresholds: v.partial(
            v.object({
              avg_days: v.partial(v.object({ green: v.number(), yellow: v.number() })),
              stddev: v.partial(v.object({ green: v.number(), yellow: v.number() })),
              late_rate: v.partial(v.object({ green: v.number(), yellow: v.number() })),
              data_points: v.partial(v.object({ green: v.number(), yellow: v.number() })),
            }),
          ),
          clients: v.array(v.object({})),
        }),
      ),
    ),
  postApiV1ChartsProjectAnalyticsProject: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/project_analytics/{project}',
      tags: ['charts'],
      summary: 'Get project analytics',
      description:
        'Returns the execution and financial datasets for the charts of a project. Draft invoices are included when include_drafts is true. Requires view access to an undeleted project. Results retain the current user visibility scope.',
      successDescription: 'Chart project analytics',
    })
    .input(
      v.object({
        project: v.string(),
        date_range: v.optional(
          v.picklist([
            'last7_days',
            'last30_days',
            'last365_days',
            'this_month',
            'last_month',
            'this_quarter',
            'last_quarter',
            'this_year',
            'last_year',
            'all_time',
            'custom',
          ]),
        ),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        include_drafts: v.optional(v.boolean()),
      }),
    )
    .output(
      v.partial(
        v.object({
          budget_summary: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                client_id: v.string(),
                budgeted_hours: v.number(),
                current_hours: v.number(),
                task_rate: v.number(),
                due_date: v.nullable(v.any()),
                total_tasks: v.number(),
                invoiced_tasks: v.number(),
                uninvoiced_tasks: v.number(),
                running_tasks: v.number(),
                utilization: v.number(),
                hours_remaining: v.number(),
                budgeted_amount: v.number(),
                actual_amount: v.number(),
                remaining_budget: v.number(),
                budget_utilization: v.number(),
                currency_id: v.string(),
              }),
            ),
          ),
          budget_vs_actual: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                budgeted_amount: v.number(),
                actual_amount: v.number(),
                labor_value: v.number(),
                expense_amount: v.number(),
                remaining_budget: v.number(),
                budget_utilization: v.number(),
                currency_id: v.string(),
              }),
            ),
          ),
          estimated_vs_logged_hours: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                estimated_hours: v.number(),
                logged_hours: v.number(),
                billable_hours: v.number(),
                remaining_hours: v.number(),
                task_estimated_hours: v.number(),
                remaining_estimated_hours: v.number(),
                unestimated_active_task_count: v.number(),
                active_tasks_over_estimate_count: v.number(),
                utilization: v.number(),
              }),
            ),
          ),
          invoice_progress: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                completion_percentage: v.number(),
                work_value: v.number(),
                invoiced_amount: v.number(),
                paid_amount: v.number(),
                outstanding_amount: v.number(),
                unbilled_amount: v.number(),
                invoice_progress: v.number(),
                paid_progress: v.number(),
                currency_id: v.string(),
              }),
            ),
          ),
          forecast_completion: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                average_daily_velocity: v.number(),
                remaining_hours: v.number(),
                forecast_finish_date: v.string(),
                due_date: v.nullable(v.any()),
                schedule_variance_days: v.nullable(v.any()),
              }),
            ),
          ),
          project_health: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                health_score: v.number(),
                health_status: v.string(),
                indicators: v.any(),
              }),
            ),
          ),
          team_contribution: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                team_contribution: v.array(v.object({})),
              }),
            ),
          ),
          time_distribution: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                time_distribution: v.array(v.object({})),
              }),
            ),
          ),
          unbilled_hours: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                unbilled_hours: v.number(),
                unbilled_amount: v.number(),
                uninvoiced_tasks: v.number(),
                currency_id: v.string(),
              }),
            ),
          ),
          velocity_trend: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                velocity_trend: v.array(v.object({})),
              }),
            ),
          ),
          timeline_variance: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                due_date: v.nullable(v.any()),
                forecast_finish_date: v.string(),
                completion_percentage: v.number(),
                ideal_progress_percentage: v.nullable(v.any()),
                schedule_variance_days: v.nullable(v.any()),
              }),
            ),
          ),
          expense_breakdown: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                expense_breakdown: v.array(v.object({})),
              }),
            ),
          ),
          cumulative_spend: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                cumulative_spend: v.array(v.object({})),
              }),
            ),
          ),
          profitability: v.array(
            v.partial(
              v.object({
                project_id: v.string(),
                project_name: v.string(),
                client_id: v.string(),
                invoiced_amount: v.number(),
                expense_amount: v.number(),
                net_margin: v.number(),
                margin_ratio: v.number(),
                currency_id: v.string(),
              }),
            ),
          ),
          metadata: v.partial(
            v.object({
              project_count: v.number(),
              include_drafts: v.boolean(),
              generated_at: v.string(),
              can_view_financials: v.boolean(),
            }),
          ),
        }),
      ),
    ),
  postApiV1ChartsProjectBurnupProject: oc
    .route({
      method: 'POST',
      path: '/api/v1/charts/project_burnup/{project}',
      tags: ['charts'],
      summary: 'Get project burnup',
      description:
        'Returns the cumulative logged time, invoiced, paid and expense series of a project between start_date and end_date, grouped by bucket_type (daily by default). Requires view access to an undeleted project. Results retain the current user visibility scope.',
      successDescription: 'Chart project burnup',
    })
    .input(
      v.object({
        project: v.string(),
        date_range: v.optional(ChartDateRequestPropertiesDateRangeSchema),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        include_drafts: v.optional(v.boolean()),
        bucket_type: v.optional(v.optional(v.picklist(['daily', 'weekly', 'monthly']), 'daily')),
      }),
    )
    .output(
      v.partial(
        v.object({
          start_date: v.string(),
          end_date: v.string(),
          bucket_type: v.string(),
          project: v.partial(
            v.object({
              id: v.string(),
              name: v.string(),
              client_id: v.string(),
              start_date: v.string(),
              due_date: v.nullable(v.any()),
              budgeted_hours: v.number(),
              task_estimated_hours: v.number(),
              task_rate: v.number(),
              budgeted_amount: v.number(),
              currency_id: v.string(),
            }),
          ),
          markers: v.partial(
            v.object({
              due_date: v.nullable(v.any()),
              budgeted_hours: v.number(),
              task_estimated_hours: v.number(),
              budgeted_amount: v.number(),
            }),
          ),
          series: v.array(
            v.partial(
              v.object({
                period: v.string(),
                date: v.string(),
                period_start: v.string(),
                period_end: v.string(),
                logged_hours: v.number(),
                billable_hours: v.number(),
                task_value: v.number(),
                invoiced_amount: v.number(),
                paid_to_date: v.number(),
                outstanding_amount: v.number(),
                expense_amount: v.number(),
                net_invoiced_amount: v.number(),
                net_paid_amount: v.number(),
                task_log_count: v.number(),
                invoice_count: v.number(),
                expense_count: v.number(),
                cumulative_logged_hours: v.number(),
                cumulative_billable_hours: v.number(),
                cumulative_task_value: v.number(),
                cumulative_invoiced_amount: v.number(),
                cumulative_paid_to_date: v.number(),
                cumulative_outstanding_amount: v.number(),
                cumulative_expense_amount: v.number(),
                cumulative_net_invoiced_amount: v.number(),
                cumulative_net_paid_amount: v.number(),
                budgeted_hours: v.number(),
                task_estimated_hours: v.number(),
                budgeted_amount: v.number(),
                ideal_hours: v.number(),
                ideal_amount: v.number(),
              }),
            ),
          ),
          totals: v.partial(
            v.object({
              logged_hours: v.number(),
              billable_hours: v.number(),
              task_value: v.number(),
              invoiced_amount: v.number(),
              paid_to_date: v.number(),
              outstanding_amount: v.number(),
              expense_amount: v.number(),
              net_invoiced_amount: v.number(),
              net_paid_amount: v.number(),
            }),
          ),
          metadata: v.partial(
            v.object({ can_view_financials: v.boolean(), unestimated_task_count: v.number() }),
          ),
        }),
      ),
    ),
  getApiV1Products: oc
    .route({
      method: 'GET',
      path: '/api/v1/products',
      tags: ['products'],
      summary: 'List products',
      description:
        '##  GET /api/v1/products\nLists products within your company.\n\nYou can search and filter the result set using query parameters. These can be chained together allowing fine grained lists to be generated.    \n',
      successDescription: 'A list of products',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['product_key|asc', 'id|desc']] }),
          ),
        ),
        status: v.optional(v.string()),
        client_id: v.optional(v.string()),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filter_deleted_clients: v.optional(v.string()),
        vendor_id: v.optional(v.string()),
        filter: v.optional(v.string()),
        product_key: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ProductSchema), meta: MetaSchema }))),
  postApiV1Products: oc
    .route({
      method: 'POST',
      path: '/api/v1/products',
      tags: ['products'],
      summary: 'Create Product',
      description: '##  POST /api/v1/products\nAdds a product to a company\n',
      successDescription: 'Returns the saved product object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed ID of the user assigned to this product.'),
            v.metadata({ examples: ['pR0j3'] }),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed ID of the project that this product is associated with.'),
            v.metadata({ examples: ['pR0j3'] }),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed ID of the vendor that this product is associated with.'),
            v.metadata({ examples: ['pR0j3'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom value field 1.'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom value field 2.'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom value field 3.'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom value field 4.'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        product_key: v.optional(
          v.pipe(v.string(), v.description('The product key.'), v.metadata({ examples: ['1234'] })),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Notes about the product.'),
            v.metadata({ examples: ['These are some notes about the product.'] }),
          ),
        ),
        cost: v.optional(
          v.pipe(
            v.number(),
            v.description('The cost of the product.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.number(),
            v.description('The price of the product.'),
            v.metadata({ examples: [20] }),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.optional(v.number(), 1),
            v.description('The quantity of the product.'),
            v.metadata({ examples: [5] }),
          ),
        ),
        tax_name1: v.optional(
          v.pipe(
            v.string(),
            v.description('The default tax name associated with this product'),
            v.metadata({ examples: ['Tax 1'] }),
          ),
        ),
        tax_rate1: v.optional(
          v.pipe(
            v.number(),
            v.description('The default tax rate for this product'),
            v.metadata({ examples: [10] }),
          ),
        ),
        tax_name2: v.optional(
          v.pipe(
            v.string(),
            v.description('The default tax name associated with this product'),
            v.metadata({ examples: ['Tax 2'] }),
          ),
        ),
        tax_rate2: v.optional(
          v.pipe(
            v.number(),
            v.description('The default tax rate for this product'),
            v.metadata({ examples: [5] }),
          ),
        ),
        tax_name3: v.optional(
          v.pipe(
            v.string(),
            v.description('The default tax name associated with this product'),
            v.metadata({ examples: ['Tax 3'] }),
          ),
        ),
        tax_rate3: v.optional(
          v.pipe(
            v.number(),
            v.description('The default tax rate for this product'),
            v.metadata({ examples: [0] }),
          ),
        ),
        in_stock_quantity: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              0,
            ),
            v.description(
              'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
            ),
          ),
        ),
        stock_notification: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Indicates whether stock notifications are enabled for this product'),
          ),
        ),
        stock_notification_threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              0,
            ),
            v.description(
              'The minimum quantity threshold for which stock notifications will be triggered',
            ),
          ),
        ),
        max_quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The maximum quantity that can be ordered for this product'),
          ),
        ),
        product_image: v.optional(
          v.pipe(v.string(), v.description('The URL of the product image')),
        ),
        tax_id: v.optional(
          v.pipe(
            v.optional(v.string(), '1'),
            v.description(
              "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        income_account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
            ),
            v.metadata({ examples: ['42'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ProductSchema }))),
  getApiV1ProductsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/products/{id}',
      tags: ['products'],
      summary: 'Show product',
      description: '##  GET /api/v1/products/{id}\nDisplays a product by id\n',
      successDescription: 'Returns the product object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ProductSchema }))),
  putApiV1ProductsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/products/{id}',
      tags: ['products'],
      summary: 'Update product',
      description: '##  PUT /api/v1/products/{id}\nHandles the updating of a product by id\n',
      successDescription: 'Returns the Product object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        assigned_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed ID of the user assigned to this product.'),
            v.metadata({ examples: ['pR0j3'] }),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed ID of the project that this product is associated with.'),
            v.metadata({ examples: ['pR0j3'] }),
          ),
        ),
        vendor_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The hashed ID of the vendor that this product is associated with.'),
            v.metadata({ examples: ['pR0j3'] }),
          ),
        ),
        custom_value1: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom value field 1.'),
            v.metadata({ examples: ['Custom value 1'] }),
          ),
        ),
        custom_value2: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom value field 2.'),
            v.metadata({ examples: ['Custom value 2'] }),
          ),
        ),
        custom_value3: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom value field 3.'),
            v.metadata({ examples: ['Custom value 3'] }),
          ),
        ),
        custom_value4: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom value field 4.'),
            v.metadata({ examples: ['Custom value 4'] }),
          ),
        ),
        product_key: v.optional(
          v.pipe(v.string(), v.description('The product key.'), v.metadata({ examples: ['1234'] })),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Notes about the product.'),
            v.metadata({ examples: ['These are some notes about the product.'] }),
          ),
        ),
        cost: v.optional(
          v.pipe(
            v.number(),
            v.description('The cost of the product.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.number(),
            v.description('The price of the product.'),
            v.metadata({ examples: [20] }),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.optional(v.number(), 1),
            v.description('The quantity of the product.'),
            v.metadata({ examples: [5] }),
          ),
        ),
        tax_name1: v.optional(
          v.pipe(
            v.string(),
            v.description('The default tax name associated with this product'),
            v.metadata({ examples: ['Tax 1'] }),
          ),
        ),
        tax_rate1: v.optional(
          v.pipe(
            v.number(),
            v.description('The default tax rate for this product'),
            v.metadata({ examples: [10] }),
          ),
        ),
        tax_name2: v.optional(
          v.pipe(
            v.string(),
            v.description('The default tax name associated with this product'),
            v.metadata({ examples: ['Tax 2'] }),
          ),
        ),
        tax_rate2: v.optional(
          v.pipe(
            v.number(),
            v.description('The default tax rate for this product'),
            v.metadata({ examples: [5] }),
          ),
        ),
        tax_name3: v.optional(
          v.pipe(
            v.string(),
            v.description('The default tax name associated with this product'),
            v.metadata({ examples: ['Tax 3'] }),
          ),
        ),
        tax_rate3: v.optional(
          v.pipe(
            v.number(),
            v.description('The default tax rate for this product'),
            v.metadata({ examples: [0] }),
          ),
        ),
        in_stock_quantity: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              0,
            ),
            v.description(
              'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
            ),
          ),
        ),
        stock_notification: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Indicates whether stock notifications are enabled for this product'),
          ),
        ),
        stock_notification_threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              0,
            ),
            v.description(
              'The minimum quantity threshold for which stock notifications will be triggered',
            ),
          ),
        ),
        max_quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The maximum quantity that can be ordered for this product'),
          ),
        ),
        product_image: v.optional(
          v.pipe(v.string(), v.description('The URL of the product image')),
        ),
        tax_id: v.optional(
          v.pipe(
            v.optional(v.string(), '1'),
            v.description(
              "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        income_account_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
            ),
            v.metadata({ examples: ['42'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ProductSchema }))),
  deleteApiV1ProductsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/products/{id}',
      tags: ['products'],
      summary: 'Delete product',
      description: '##  DELETE /api/v1/products/{id}\nHandles the deletion of a product by id\n',
      successDescription: 'Returns a HTTP status',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ProductSchema }))),
  getApiV1ProductsIdEdit: oc
    .route({
      method: 'GET',
      path: '/api/v1/products/{id}/edit',
      tags: ['products'],
      summary: 'Edit product',
      description: '##  GET /api/v1/products/{id}/edit\nDisplays an Product by id\n',
      successDescription: 'Returns the Product object',
    })
    .input(
      v.object({
        id: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ProductSchema }))),
  getApiV1ProductsCreate: oc
    .route({
      method: 'GET',
      path: '/api/v1/products/create',
      tags: ['products'],
      summary: 'Blank product',
      description:
        '##  GET /api/v1/products/create\nReturns a blank product object with default values\n',
      successDescription: 'A blank Product object',
    })
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
      }),
    )
    .output(v.partial(v.object({ data: ProductSchema }))),
  postApiV1ProductsBulk: oc
    .route({
      method: 'POST',
      path: '/api/v1/products/bulk',
      tags: ['products'],
      summary: 'Bulk product actions',
      description:
        '##  POST /api/v1/products/bulk\nArchive / Restore / Delete  / Set tax id in bulk\n',
      successDescription: 'The Product response',
    })
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        action: v.pipe(
          v.string(),
          v.description('The action to perform ie. archive / restore / delete / set_tax_id'),
          v.metadata({ examples: ['archive'] }),
        ),
        ids: v.array(
          v.pipe(
            v.string(),
            v.description('string array of client hashed ids'),
            v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
          ),
        ),
        tax_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ProductSchema) }))),
  postApiV1ProductsIdUpload: oc
    .route({
      method: 'POST',
      path: '/api/v1/products/{id}/upload',
      tags: ['products'],
      summary: 'Add product document',
      description:
        '##  POST /api/v1/products/{id}/upload\nHandles the uploading of a document to a product"\n',
      successDescription: 'Returns the Product object',
    })
    .input(v.object({ id: v.string(), include: v.optional(v.string()) }))
    .output(v.partial(v.object({ data: ProductSchema }))),
}
