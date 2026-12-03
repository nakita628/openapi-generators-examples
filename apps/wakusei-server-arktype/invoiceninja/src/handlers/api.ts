import { os } from '@orpc/server'
import { type } from 'arktype'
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
} from '../components'

export const postApiV1Login = os
  .route({
    method: 'POST',
    path: '/api/v1/login',
    tags: ['auth'],
    summary: 'Login',
    successDescription: 'Returns the company user object',
  })
  .input(
    type({
      'include?': type('string'),
      'include_static?': type('string'),
      'clear_cache?': type('string'),
      email: type('string').describe('The users email address.'),
      'password?': type('string').describe(
        'The user password. Optional when performing passkey passwordless login.',
      ),
      'one_time_password?': type('string').describe('The one time password if 2FA is enabled'),
      'passkey_challenge_token?': type('string').describe(
        'Challenge token returned by passkey login options or second-factor challenge.',
      ),
      'passkey_authentication?': type('unknown').describe('WebAuthn assertion payload.'),
    }),
  )
  .output(type({ 'data?': type(CompanyUserSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Activities = os
  .route({
    method: 'GET',
    path: '/api/v1/activities',
    tags: ['activities'],
    summary: 'Returns a list of activities',
    description: 'Lists all activities related to this company',
    successDescription: 'Returns the list of activities',
  })
  .input(
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(ActivitySchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ActivitiesDownloadEntityActivityId = os
  .route({
    method: 'GET',
    path: '/api/v1/activities/download_entity/{activity_id}',
    tags: ['activities'],
    summary: 'Returns a PDF for the given activity',
    description: 'Returns a PDF for the given activity',
    successDescription: 'PDF File',
  })
  .input(type({ activity_id: type('string'), 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ActivitiesEntity = os
  .route({
    method: 'POST',
    path: '/api/v1/activities/entity',
    tags: ['activities'],
    summary: 'Entity activity',
    description: 'Returns activity for a given entity',
    successDescription: 'Entity activity response',
  })
  .input(type({}))
  .output(
    type({
      'data?': type(
        type({
          'user?': 'unknown',
          'invoice?': 'unknown',
          'client?': 'unknown',
          'activity_type_id?': 'number.integer',
          'id?': 'string',
          'hashed_id?': 'string',
          'notes?': 'string',
          'created_at?': 'number.integer',
          'ip?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ActivitiesNotes = os
  .route({
    method: 'POST',
    path: '/api/v1/activities/notes',
    tags: ['activities'],
    summary: 'Activity note',
    description: 'Creates or updates an activity note',
    successDescription: 'Activity note response',
  })
  .input(type({}))
  .output(type({ 'data?': ActivitySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PasskeysLoginOptions = os
  .route({
    method: 'POST',
    path: '/api/v1/passkeys/login/options',
    tags: ['auth'],
    summary: 'Passkey login options',
    successDescription: 'Returns passkey authentication options and challenge token',
  })
  .input(type({ email: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SettingsPasskeys = os
  .route({
    method: 'GET',
    path: '/api/v1/settings/passkeys',
    tags: ['auth'],
    summary: 'List passkeys',
    successDescription: 'Returns passkeys for the current user',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SettingsPasskeys = os
  .route({
    method: 'POST',
    path: '/api/v1/settings/passkeys',
    tags: ['auth'],
    summary: 'Create passkey',
    successDescription: 'Passkey added',
  })
  .input(type({ challenge_token: 'string', credential: 'unknown', 'name?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SettingsPasskeysOptions = os
  .route({
    method: 'POST',
    path: '/api/v1/settings/passkeys/options',
    tags: ['auth'],
    summary: 'Passkey registration options',
    successDescription: 'Returns passkey registration options and challenge token',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SettingsPasskeysPasskey = os
  .route({
    method: 'DELETE',
    path: '/api/v1/settings/passkeys/{passkey}',
    tags: ['auth'],
    summary: 'Delete passkey',
    successDescription: 'Passkey removed',
  })
  .input(type({ passkey: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Refresh = os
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
    type({
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include?': type('string'),
      'include_static?': type('string'),
      'clear_cache?': type('string'),
    }),
  )
  .output(type({ 'data?': type(CompanyUserSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1YodleeRefresh = os
  .route({
    method: 'POST',
    path: '/api/v1/yodlee/refresh',
    tags: ['yodlee'],
    summary: 'Yodlee Webhook',
    description:
      'Webhook endpoint for Yodlee. Used to notify the system that a data point can be updated.',
  })
  .output(CreditSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankIntegrations = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_integrations',
    tags: ['bank_integrations'],
    summary: 'Returns a list of Bank Integrations',
    description: 'Lists all bank integrations',
    successDescription: 'A list of bank integrations',
  })
  .input(
    type({
      'include?': type('string'),
      'index?': type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(BankIntegrationSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BankIntegrations = os
  .route({
    method: 'POST',
    path: '/api/v1/bank_integrations',
    tags: ['bank_integrations'],
    summary: 'Adds a bank_integration',
    description: 'Adds an bank_integration to a company',
    successDescription: 'Returns the saved bank_integration object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The bank integration hashed id'),
      'bank_account_id?': type('number.integer').describe('The bank account id'),
      'bank_account_name?': type('string').describe('The name of the account'),
      'bank_account_number?': type('string').describe('The account number'),
      'bank_account_status?': type('string').describe('The status of the bank account'),
      'bank_account_type?': type('string').describe('The type of account'),
      'balance?': type('number').describe('The current bank balance if available'),
      'currency?': type('string').describe('iso_3166_3 code'),
      'archived_at?': type('number.integer').describe(
        'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'auto_sync?': type('boolean').describe(
        'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
      ),
      'created_at?': type('number.integer').describe(
        'When the bank integration was created, as a Unix timestamp in seconds',
      ),
      'disabled_upstream?': type('boolean').describe(
        'Whether the bank connection was disabled by the provider and needs to be reconnected',
      ),
      'from_date?': type('string').describe(
        'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
      ),
      'integration_type?': type('string').describe('The integration provider, YODLEE or NORDIGEN'),
      'is_deleted?': type('boolean').describe('Whether the bank integration has been deleted'),
      'nickname?': type('string').describe(
        'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
      ),
      'nordigen_institution_id?': type('string').describe(
        'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
      ),
      'provider_id?': type('number.integer').describe(
        'The Yodlee provider account id the integration was created from, 0 when not set',
      ),
      'provider_name?': type('string').describe(
        'The name of the bank as reported by the bank data provider, an empty string when not set',
      ),
      'updated_at?': type('number.integer').describe(
        'When the bank integration was last changed, as a Unix timestamp in seconds',
      ),
    }),
  )
  .output(type({ 'data?': BankIntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankIntegrationsId = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_integrations/{id}',
    tags: ['bank_integrations'],
    summary: 'Shows a bank_integration',
    description: 'Displays a bank_integration by id',
    successDescription: 'Returns the bank_integration object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': BankIntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BankIntegrationsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/bank_integrations/{id}',
    tags: ['bank_integrations'],
    summary: 'Updates a bank_integration',
    description: 'Handles the updating of a bank_integration by id',
    successDescription: 'Returns the bank_integration object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'bank_account_id?': type('number.integer').describe('The bank account id'),
      'bank_account_name?': type('string').describe('The name of the account'),
      'bank_account_number?': type('string').describe('The account number'),
      'bank_account_status?': type('string').describe('The status of the bank account'),
      'bank_account_type?': type('string').describe('The type of account'),
      'balance?': type('number').describe('The current bank balance if available'),
      'currency?': type('string').describe('iso_3166_3 code'),
      'archived_at?': type('number.integer').describe(
        'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'auto_sync?': type('boolean').describe(
        'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
      ),
      'created_at?': type('number.integer').describe(
        'When the bank integration was created, as a Unix timestamp in seconds',
      ),
      'disabled_upstream?': type('boolean').describe(
        'Whether the bank connection was disabled by the provider and needs to be reconnected',
      ),
      'from_date?': type('string').describe(
        'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
      ),
      'integration_type?': type('string').describe('The integration provider, YODLEE or NORDIGEN'),
      'is_deleted?': type('boolean').describe('Whether the bank integration has been deleted'),
      'nickname?': type('string').describe(
        'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
      ),
      'nordigen_institution_id?': type('string').describe(
        'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
      ),
      'provider_id?': type('number.integer').describe(
        'The Yodlee provider account id the integration was created from, 0 when not set',
      ),
      'provider_name?': type('string').describe(
        'The name of the bank as reported by the bank data provider, an empty string when not set',
      ),
      'updated_at?': type('number.integer').describe(
        'When the bank integration was last changed, as a Unix timestamp in seconds',
      ),
    }),
  )
  .output(type({ 'data?': BankIntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BankIntegrationsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/bank_integrations/{id}',
    tags: ['bank_integrations'],
    summary: 'Deletes a bank_integration',
    description: 'Handles the deletion of a bank_integration by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': BankIntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankIntegrationsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_integrations/{id}/edit',
    tags: ['bank_integrations'],
    summary: 'Shows a bank_integration for editing',
    description: 'Displays a bank_integration by id',
    successDescription: 'Returns the bank_integration object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': BankIntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankIntegrationsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_integrations/create',
    tags: ['bank_integrations'],
    summary: 'Gets a new blank bank_integration object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank bank_integration object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': BankIntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BankIntegrationsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/bank_integrations/bulk',
    tags: ['bank_integrations'],
    summary: 'Performs bulk actions on an array of bank_integrations',
    successDescription: 'The Bulk Action response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(BankIntegrationSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BankIntegrationsRefreshAccounts = os
  .route({
    method: 'POST',
    path: '/api/v1/bank_integrations/refresh_accounts',
    tags: ['bank_integrations'],
    summary: 'Gets the list of accounts from the remote server',
    description: 'Adds an bank_integration to a company',
    successDescription: 'Returns the saved bank_integration object',
  })
  .input(type({ 'include?': type('string') }))
  .output(BankIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BankIntegrationsRemoveAccountAccId = os
  .route({
    method: 'POST',
    path: '/api/v1/bank_integrations/remove_account/{acc_id}',
    tags: ['bank_integrations'],
    summary: 'Removes an account from the integration',
    description: 'Removes an account from the integration',
    successDescription: 'Returns the bank_integration object',
  })
  .input(type({ acc_id: type('string'), 'include?': type('string') }))
  .output(BankIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BankIntegrationsGetTransactionsAccId = os
  .route({
    method: 'POST',
    path: '/api/v1/bank_integrations/get_transactions/{acc_id}',
    tags: ['bank_integrations'],
    summary: 'Retrieve transactions for a account',
    description: 'Retrieve transactions for a account',
    successDescription: 'Retrieve transactions for a account',
  })
  .input(type({ acc_id: type('string'), 'include?': type('string') }))
  .output(BankIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankTransactions = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_transactions',
    tags: ['bank_transactions'],
    summary: 'Gets a list of bank_transactions',
    description: 'Lists all bank integrations',
    successDescription: 'A list of bank integrations',
  })
  .input(
    type({
      'include?': type('string'),
      'index?': type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(BankTransactionSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BankTransactions = os
  .route({
    method: 'POST',
    path: '/api/v1/bank_transactions',
    tags: ['bank_transactions'],
    summary: 'Adds a bank_transaction',
    description: 'Adds an bank_transaction to a company',
    successDescription: 'Returns the saved bank_transaction object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The bank integration hashed id'),
      'user_id?': type('string').describe('The user hashed id'),
      'transaction_id?': type('number.integer').describe('The id of the transaction rule'),
      'amount?': type('number').describe('The transaction amount'),
      'currency_id?': type('string').describe('The currency ID of the currency'),
      'account_type?': type('string').describe('The account type'),
      'description?': type('string').describe('The description of the transaction'),
      'category_id?': type('number.integer').describe('The category id'),
      'category_type?': type('string').describe('The category description'),
      'base_type?': type('string').describe('Either CREDIT or DEBIT'),
      'date?': type('string').describe('The date of the transaction'),
      'bank_account_id?': type('number.integer').describe('The ID number of the bank account'),
      'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
      'bank_integration_id?': type('string').describe(
        'The hashed id of the bank account (bank integration) the transaction was imported from',
      ),
      'ninja_category_id?': type('string').describe(
        'The hashed id of the mapped Invoice Ninja expense category',
      ),
      'status_id?': type('string').describe('The bank transaction status id'),
      'participant?': type('string').describe(
        'The counterparty account identifier from the bank feed',
      ),
      'participant_name?': type('string').describe('The counterparty name from the bank feed'),
      'invoice_ids?': type('string').describe(
        'Comma-separated hashed invoice ids matched to this transaction',
      ),
      'expense_id?': type('string').describe('The hashed expense id created from this transaction'),
      'payment_id?': type('string').describe('The hashed payment id matched to this transaction'),
      'vendor_id?': type('string').describe('The hashed vendor id matched to this transaction'),
      'bank_transaction_rule_id?': type('string').describe(
        'The hashed id of the rule that matched this transaction',
      ),
      'is_deleted?': type('boolean').describe('Whether the bank transaction is deleted'),
      'nordigen_transaction_id?': type('string').describe(
        'The upstream Nordigen/GoCardless transaction id',
      ),
      'created_at?': type('number.integer').describe(
        'When the bank transaction was created, as a Unix timestamp in seconds',
      ),
      'updated_at?': type('number.integer').describe(
        'When the bank transaction was last changed, as a Unix timestamp in seconds',
      ),
      'archived_at?': type('number.integer').describe(
        'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    }),
  )
  .output(type({ 'data?': BankTransactionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankTransactionsId = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_transactions/{id}',
    tags: ['bank_transactions'],
    summary: 'Shows a bank_transaction',
    description: 'Displays a bank_transaction by id',
    successDescription: 'Returns the bank_transaction object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': BankTransactionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BankTransactionsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/bank_transactions/{id}',
    tags: ['bank_transactions'],
    summary: 'Updates a bank_transaction',
    description: 'Handles the updating of a bank_transaction by id',
    successDescription: 'Returns the bank_transaction object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'user_id?': type('string').describe('The user hashed id'),
      'transaction_id?': type('number.integer').describe('The id of the transaction rule'),
      'amount?': type('number').describe('The transaction amount'),
      'currency_id?': type('string').describe('The currency ID of the currency'),
      'account_type?': type('string').describe('The account type'),
      'description?': type('string').describe('The description of the transaction'),
      'category_id?': type('number.integer').describe('The category id'),
      'category_type?': type('string').describe('The category description'),
      'base_type?': type('string').describe('Either CREDIT or DEBIT'),
      'date?': type('string').describe('The date of the transaction'),
      'bank_account_id?': type('number.integer').describe('The ID number of the bank account'),
      'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
      'bank_integration_id?': type('string').describe(
        'The hashed id of the bank account (bank integration) the transaction was imported from',
      ),
      'ninja_category_id?': type('string').describe(
        'The hashed id of the mapped Invoice Ninja expense category',
      ),
      'status_id?': type('string').describe('The bank transaction status id'),
      'participant?': type('string').describe(
        'The counterparty account identifier from the bank feed',
      ),
      'participant_name?': type('string').describe('The counterparty name from the bank feed'),
      'invoice_ids?': type('string').describe(
        'Comma-separated hashed invoice ids matched to this transaction',
      ),
      'expense_id?': type('string').describe('The hashed expense id created from this transaction'),
      'payment_id?': type('string').describe('The hashed payment id matched to this transaction'),
      'vendor_id?': type('string').describe('The hashed vendor id matched to this transaction'),
      'bank_transaction_rule_id?': type('string').describe(
        'The hashed id of the rule that matched this transaction',
      ),
      'is_deleted?': type('boolean').describe('Whether the bank transaction is deleted'),
      'nordigen_transaction_id?': type('string').describe(
        'The upstream Nordigen/GoCardless transaction id',
      ),
      'created_at?': type('number.integer').describe(
        'When the bank transaction was created, as a Unix timestamp in seconds',
      ),
      'updated_at?': type('number.integer').describe(
        'When the bank transaction was last changed, as a Unix timestamp in seconds',
      ),
      'archived_at?': type('number.integer').describe(
        'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
    }),
  )
  .output(type({ 'data?': BankTransactionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BankTransactionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/bank_transactions/{id}',
    tags: ['bank_transactions'],
    summary: 'Deletes a bank_transaction',
    description: 'Handles the deletion of a bank_transaction by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': BankTransactionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankTransactionsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_transactions/{id}/edit',
    tags: ['bank_transactions'],
    summary: 'Shows a bank_transaction for editing',
    description: 'Displays a bank_transaction by id',
    successDescription: 'Returns the bank_transaction object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': BankTransactionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankTransactionsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_transactions/create',
    tags: ['bank_transactions'],
    summary: 'Gets a new blank bank_transaction object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank bank_transaction object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': BankTransactionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BankTransactionsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/bank_transactions/bulk',
    tags: ['bank_transactions'],
    summary: 'Bulk actions',
    successDescription: 'The Bulk Action response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(BankTransactionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BankTransactionsMatch = os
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
    type({
      'index?': type('string'),
      transactions: type(
        type({
          id: type('string').describe('The hashed id of the bank transaction'),
          'invoice_ids?': type('string | null').describe(
            'Comma separated hashed invoice ids to pay with a credit transaction',
          ),
          'payment_id?': type('string | null').describe(
            'The hashed id of an existing payment to link',
          ),
          'expense_id?': type('string | null').describe(
            'Comma separated hashed ids of existing expenses to link to a debit transaction',
          ),
          'vendor_id?': type('string | null').describe(
            'The hashed vendor id for the expense created from a debit transaction',
          ),
          'ninja_category_id?': type('string | null').describe(
            'The hashed expense category id for the created expense',
          ),
          'client_id?': type('string | null').describe(
            'The hashed client id for the created expense',
          ),
          'project_id?': type('string | null').describe(
            'The hashed project id for the created expense',
          ),
          'should_be_invoiced?': type('boolean').describe(
            'Whether the created expense should be invoiced',
          ),
        }),
      ).array(),
    }),
  )
  .output(type({ 'data?': type(BankTransactionSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankTransactionRules = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_transaction_rules',
    tags: ['bank_transaction_rules'],
    summary: 'Gets a list of bank_transaction_rules',
    description: 'Lists all bank transaction rules',
    successDescription: 'A list of bank integrations',
  })
  .input(
    type({
      'include?': type('string'),
      'index?': type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(BankTransactionRuleSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BankTransactionRules = os
  .route({
    method: 'POST',
    path: '/api/v1/bank_transaction_rules',
    tags: ['bank_transaction_rules'],
    summary: 'Adds a bank_transaction rule',
    description: 'Adds an bank_transaction to a company',
    successDescription: 'Returns the saved bank_transaction rule object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The bank transaction rules hashed id'),
      'name?': type('string').describe('The name of the transaction'),
      'rules?': type(BTRulesSchema)
        .array()
        .describe('A mapped collection of the sub rules for the BankTransactionRule'),
      'auto_convert?': type('boolean').describe(
        'Flags whether the rule converts the transaction automatically',
      ),
      'matches_on_all?': type('boolean').describe(
        'Flags whether all subrules are required for the match',
      ),
      'applies_to?': type('string').describe('Flags whether the rule applies to a CREDIT or DEBIT'),
      'client_id?': type('string').describe('The client hashed id'),
      'vendor_id?': type('string').describe('The vendor hashed id'),
      'category_id?': type('string').describe('The category hashed id'),
      'archived_at?': type('number.integer').describe(
        'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'created_at?': type('number.integer').describe(
        'When the bank transaction rule was created, as a Unix timestamp in seconds',
      ),
      'is_deleted?': type('boolean').describe('Whether the bank transaction rule has been deleted'),
      'updated_at?': type('number.integer').describe(
        'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
      ),
    }),
  )
  .output(type({ 'data?': BankTransactionRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankTransactionRulesId = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_transaction_rules/{id}',
    tags: ['bank_transaction_rules'],
    summary: 'Shows a bank_transaction',
    description: 'Displays a bank_transaction by id',
    successDescription: 'Returns the bank_transaction rule object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': BankTransactionRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BankTransactionRulesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/bank_transaction_rules/{id}',
    tags: ['bank_transaction_rules'],
    summary: 'Updates a bank_transaction Rule',
    description: 'Handles the updating of a bank_transaction rule by id',
    successDescription: 'Returns the bank_transaction rule object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'name?': type('string').describe('The name of the transaction'),
      'rules?': type(BTRulesSchema)
        .array()
        .describe('A mapped collection of the sub rules for the BankTransactionRule'),
      'auto_convert?': type('boolean').describe(
        'Flags whether the rule converts the transaction automatically',
      ),
      'matches_on_all?': type('boolean').describe(
        'Flags whether all subrules are required for the match',
      ),
      'applies_to?': type('string').describe('Flags whether the rule applies to a CREDIT or DEBIT'),
      'client_id?': type('string').describe('The client hashed id'),
      'vendor_id?': type('string').describe('The vendor hashed id'),
      'category_id?': type('string').describe('The category hashed id'),
      'archived_at?': type('number.integer').describe(
        'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'created_at?': type('number.integer').describe(
        'When the bank transaction rule was created, as a Unix timestamp in seconds',
      ),
      'is_deleted?': type('boolean').describe('Whether the bank transaction rule has been deleted'),
      'updated_at?': type('number.integer').describe(
        'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
      ),
    }),
  )
  .output(type({ 'data?': BankTransactionRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BankTransactionRulesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/bank_transaction_rules/{id}',
    tags: ['bank_transaction_rules'],
    summary: 'Deletes a bank_transaction rule',
    description: 'Handles the deletion of a bank_transaction rule by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': BankTransactionRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankTransactionRulesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_transaction_rules/{id}/edit',
    tags: ['bank_transaction_rules'],
    summary: 'Shows a bank_transaction for editing',
    description: 'Displays a bank_transaction by id',
    successDescription: 'Returns the bank_transaction rule object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': BankTransactionRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BankTransactionRulesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/bank_transaction_rules/create',
    tags: ['bank_transaction_rules'],
    summary: 'Gets a new blank bank_transaction rule object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank bank_transaction rule object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': BankTransactionRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BankTransactionRulesBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/bank_transaction_rules/bulk',
    tags: ['bank_transaction_rules'],
    summary: 'Performs bulk actions on an array of bank_transaction rules',
    successDescription: 'The Bulk Action response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(BankTransactionRuleSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsTotals = os
  .route({
    method: 'POST',
    path: '/api/v1/charts/totals',
    tags: ['charts'],
    summary: 'Get chart data',
    description: 'Get chart data',
    successDescription: 'json dataset of chart data',
  })
  .input(
    type({
      'include?': type('string'),
      'index?': type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'date_range?': type(
        "'last7_days' | 'last30_days' | 'last365_days' | 'this_month' | 'last_month' | 'this_quarter' | 'last_quarter' | 'this_year' | 'last_year' | 'all_time' | 'custom'",
      ).describe(
        'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
      ),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(
    type({
      'currencies?': type({ '[string]': 'string' }),
      'start_date?': 'string',
      'end_date?': 'string',
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsTotalsV2 = os
  .route({
    method: 'POST',
    path: '/api/v1/charts/totals_v2',
    tags: ['charts'],
    summary: 'Get chart data v2',
    description: 'Get chart data (v2)',
    successDescription: 'json dataset of chart data',
  })
  .input(type({}))
  .output(
    type({
      'currencies?': type({ '[string]': 'string' }),
      'start_date?': 'string',
      'end_date?': 'string',
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsChartSummaryV2 = os
  .route({
    method: 'POST',
    path: '/api/v1/charts/chart_summary_v2',
    tags: ['charts'],
    summary: 'Get chart summary v2',
    description: 'Get chart summary (v2)',
    successDescription: 'json dataset of chart summary',
  })
  .input(type({}))
  .output(
    type({ 'start_date?': 'string', 'end_date?': 'string' }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsCalculatedFields = os
  .route({
    method: 'POST',
    path: '/api/v1/charts/calculated_fields',
    tags: ['charts'],
    summary: 'Get calculated fields',
    description: 'Get chart calculated fields',
    successDescription: 'json dataset of calculated fields',
  })
  .input(type({}))
  .output(type('number'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientGatewayTokens = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(ClientGatewayTokenSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientGatewayTokens = os
  .route({
    method: 'POST',
    path: '/api/v1/client_gateway_tokens',
    tags: ['client_gateway_tokens'],
    summary: 'Adds a client payment token',
    description: 'Adds a client payment token to a company',
    successDescription: 'Returns the saved client payment token object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': ClientGatewayTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientGatewayTokensId = os
  .route({
    method: 'GET',
    path: '/api/v1/client_gateway_tokens/{id}',
    tags: ['client_gateway_tokens'],
    summary: 'Shows a client payment token',
    description: 'Displays a client payment token by id',
    successDescription: 'Returns the client payment token object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ClientGatewayTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ClientGatewayTokensId = os
  .route({
    method: 'PUT',
    path: '/api/v1/client_gateway_tokens/{id}',
    tags: ['client_gateway_tokens'],
    summary: 'Updates a client payment token',
    description: 'Handles the updating of a client payment token by id',
    successDescription: 'Returns the client payment token object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ClientGatewayTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ClientGatewayTokensId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/client_gateway_tokens/{id}',
    tags: ['client_gateway_tokens'],
    summary: 'Deletes a client',
    description: 'Handles the deletion of a client payment token by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ClientGatewayTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientGatewayTokensIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/client_gateway_tokens/{id}/edit',
    tags: ['client_gateway_tokens'],
    summary: 'Shows a client payment token for editting',
    description: 'Displays a client by id',
    successDescription: 'Returns the client payment token object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ClientGatewayTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientGatewayTokensCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/client_gateway_tokens/create',
    tags: ['client_gateway_tokens'],
    summary: 'Gets a new blank client payment token object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank client payment token object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': ClientGatewayTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Companies = os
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
    type({
      'include?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(CompanySchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Companies = os
  .route({
    method: 'POST',
    path: '/api/v1/companies',
    tags: ['companies'],
    summary: 'Adds a company',
    description: 'Adds an company to the system',
    successDescription: 'Returns the company users of the new company',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': type(CompanyUserSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompaniesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/companies/create',
    tags: ['companies'],
    summary: 'Gets a new blank company object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank company object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': CompanySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompaniesId = os
  .route({
    method: 'GET',
    path: '/api/v1/companies/{id}',
    tags: ['companies'],
    summary: 'Shows an company',
    description: 'Displays an company by id',
    successDescription: 'Returns the company object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CompaniesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/companies/{id}',
    tags: ['companies'],
    summary: 'Updates an company',
    description: 'Handles the updating of an company by id',
    successDescription: 'Returns the company object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CompaniesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/companies/{id}',
    tags: ['companies'],
    summary: 'Deletes a company',
    description: 'Handles the deletion of an company by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompaniesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/companies/{id}/edit',
    tags: ['companies'],
    summary: 'Shows an company for editting',
    description: 'Displays an company by id',
    successDescription: 'Returns the company object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompaniesIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/companies/{id}/upload',
    tags: ['companies'],
    summary: 'Uploads a document to a company',
    description: 'Handles the uploading of a document to a company',
    successDescription: 'Returns the client object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompaniesCompanyDefault = os
  .route({
    method: 'POST',
    path: '/api/v1/companies/{company}/default',
    tags: ['companies'],
    summary: 'Sets the company as the default company.',
    description: 'Sets the company as the default company.',
    successDescription: 'Returns the company object',
  })
  .input(type({ company: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompaniesCurrent = os
  .route({
    method: 'POST',
    path: '/api/v1/companies/current',
    tags: ['companies'],
    summary: 'Returns the current comapny',
    description: 'Returns the current company based on the API token passed in',
    successDescription: 'Returns the company object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': CompanySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyGateways = os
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
    type({
      'include?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(CompanyGatewaySchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompanyGateways = os
  .route({
    method: 'POST',
    path: '/api/v1/company_gateways',
    tags: ['company_gateways'],
    summary: 'Adds a CompanyGateway',
    description: 'Adds an CompanyGateway to the system',
    successDescription: 'Returns the saved CompanyGateway object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The hashed id of the company gateway'),
      'gateway_key?': type('string').describe('The gateway key (hash)'),
      'gateway?': GatewaySchema,
      'accepted_credit_cards?': type('number.integer').describe('Bitmask representation of cards'),
      'require_billing_address?': type('boolean').describe(
        'Determines if the the billing address is required prior to payment.',
      ),
      'require_shipping_address?': type('boolean').describe(
        'Determines if the the billing address is required prior to payment.',
      ),
      'config?': type('string').describe('The configuration map for the gateway'),
      'update_details?': type('boolean').describe(
        'Determines if the client details should be updated.',
      ),
      'fees_and_limits?': type({ '[string]': FeesAndLimitsSchema }).describe(
        'The fees and limits for the configured gateway, keyed by gateway type id',
      ),
      'always_show_required_fields?': type('boolean').describe(
        "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
      ),
      'archived_at?': type('number.integer').describe(
        'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'created_at?': type('number.integer').describe(
        'When the gateway was created, as a Unix timestamp in seconds',
      ),
      'custom_value1?': type('string').describe(
        'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
      'custom_value2?': type('string').describe(
        'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
      'custom_value3?': type('string').describe(
        'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
      'custom_value4?': type('string').describe(
        'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
      'is_deleted?': type('boolean').describe('Whether the company gateway has been deleted'),
      'label?': type('string').describe(
        "The name of this gateway configuration, defaults to the gateway's name",
      ),
      'require_client_name?': type('boolean').describe(
        'Whether the client must enter the client name before paying with this gateway',
      ),
      'require_client_phone?': type('boolean').describe(
        'Whether the client must enter the client phone number before paying with this gateway',
      ),
      'require_contact_email?': type('boolean').describe(
        'Whether the client must enter the contact email before paying with this gateway',
      ),
      'require_contact_name?': type('boolean').describe(
        'Whether the client must enter the contact name before paying with this gateway',
      ),
      'require_custom_value1?': type('boolean').describe(
        'Whether the client must fill in client custom field 1 before paying with this gateway',
      ),
      'require_custom_value2?': type('boolean').describe(
        'Whether the client must fill in client custom field 2 before paying with this gateway',
      ),
      'require_custom_value3?': type('boolean').describe(
        'Whether the client must fill in client custom field 3 before paying with this gateway',
      ),
      'require_custom_value4?': type('boolean').describe(
        'Whether the client must fill in client custom field 4 before paying with this gateway',
      ),
      'require_cvv?': type('boolean').describe(
        "Whether the Authorize.net card form asks for the card's CVV",
      ),
      'require_postal_code?': type('boolean').describe(
        'Whether the client must enter a postal code before paying with this gateway',
      ),
      'require_zip?': type('boolean').describe(
        'Legacy flag, not used by the payment flow. require_postal_code is used instead',
      ),
      'settings?': type('unknown').describe('Gateway settings that override the company settings'),
      'show_billing_address?': type('boolean').describe(
        'Deprecated and not used. require_billing_address is used instead',
      ),
      'show_shipping_address?': type('boolean').describe(
        'Deprecated and not used. require_shipping_address is used instead',
      ),
      'test_mode?': type('boolean').describe('Whether the gateway runs in test mode'),
      'token_billing?': type('string').describe(
        'When card details are saved: always, optin, optout or off',
      ),
      'updated_at?': type('number.integer').describe(
        'When the gateway was last changed, as a Unix timestamp in seconds',
      ),
    }),
  )
  .output(type({ 'data?': CompanyGatewaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyGatewaysCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/company_gateways/create',
    tags: ['company_gateways'],
    summary: 'Gets a new blank CompanyGateway object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank CompanyGateway object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': CompanyGatewaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyGatewaysId = os
  .route({
    method: 'GET',
    path: '/api/v1/company_gateways/{id}',
    tags: ['company_gateways'],
    summary: 'Shows an CompanyGateway',
    description: 'Displays an CompanyGateway by id',
    successDescription: 'Returns the CompanyGateway object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanyGatewaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CompanyGatewaysId = os
  .route({
    method: 'PUT',
    path: '/api/v1/company_gateways/{id}',
    tags: ['company_gateways'],
    summary: 'Updates an CompanyGateway',
    description: 'Handles the updating of an CompanyGateway by id',
    successDescription: 'Returns the CompanyGateway object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'gateway_key?': type('string').describe('The gateway key (hash)'),
      'gateway?': GatewaySchema,
      'accepted_credit_cards?': type('number.integer').describe('Bitmask representation of cards'),
      'require_billing_address?': type('boolean').describe(
        'Determines if the the billing address is required prior to payment.',
      ),
      'require_shipping_address?': type('boolean').describe(
        'Determines if the the billing address is required prior to payment.',
      ),
      'config?': type('string').describe('The configuration map for the gateway'),
      'update_details?': type('boolean').describe(
        'Determines if the client details should be updated.',
      ),
      'fees_and_limits?': type({ '[string]': FeesAndLimitsSchema }).describe(
        'The fees and limits for the configured gateway, keyed by gateway type id',
      ),
      'always_show_required_fields?': type('boolean').describe(
        "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
      ),
      'archived_at?': type('number.integer').describe(
        'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'created_at?': type('number.integer').describe(
        'When the gateway was created, as a Unix timestamp in seconds',
      ),
      'custom_value1?': type('string').describe(
        'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
      'custom_value2?': type('string').describe(
        'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
      'custom_value3?': type('string').describe(
        'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
      'custom_value4?': type('string').describe(
        'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
      ),
      'is_deleted?': type('boolean').describe('Whether the company gateway has been deleted'),
      'label?': type('string').describe(
        "The name of this gateway configuration, defaults to the gateway's name",
      ),
      'require_client_name?': type('boolean').describe(
        'Whether the client must enter the client name before paying with this gateway',
      ),
      'require_client_phone?': type('boolean').describe(
        'Whether the client must enter the client phone number before paying with this gateway',
      ),
      'require_contact_email?': type('boolean').describe(
        'Whether the client must enter the contact email before paying with this gateway',
      ),
      'require_contact_name?': type('boolean').describe(
        'Whether the client must enter the contact name before paying with this gateway',
      ),
      'require_custom_value1?': type('boolean').describe(
        'Whether the client must fill in client custom field 1 before paying with this gateway',
      ),
      'require_custom_value2?': type('boolean').describe(
        'Whether the client must fill in client custom field 2 before paying with this gateway',
      ),
      'require_custom_value3?': type('boolean').describe(
        'Whether the client must fill in client custom field 3 before paying with this gateway',
      ),
      'require_custom_value4?': type('boolean').describe(
        'Whether the client must fill in client custom field 4 before paying with this gateway',
      ),
      'require_cvv?': type('boolean').describe(
        "Whether the Authorize.net card form asks for the card's CVV",
      ),
      'require_postal_code?': type('boolean').describe(
        'Whether the client must enter a postal code before paying with this gateway',
      ),
      'require_zip?': type('boolean').describe(
        'Legacy flag, not used by the payment flow. require_postal_code is used instead',
      ),
      'settings?': type('unknown').describe('Gateway settings that override the company settings'),
      'show_billing_address?': type('boolean').describe(
        'Deprecated and not used. require_billing_address is used instead',
      ),
      'show_shipping_address?': type('boolean').describe(
        'Deprecated and not used. require_shipping_address is used instead',
      ),
      'test_mode?': type('boolean').describe('Whether the gateway runs in test mode'),
      'token_billing?': type('string').describe(
        'When card details are saved: always, optin, optout or off',
      ),
      'updated_at?': type('number.integer').describe(
        'When the gateway was last changed, as a Unix timestamp in seconds',
      ),
    }),
  )
  .output(type({ 'data?': CompanyGatewaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CompanyGatewaysId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/company_gateways/{id}',
    tags: ['company_gateways'],
    summary: 'Deletes a CompanyGateway',
    description: 'Handles the deletion of an CompanyGateway by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanyGatewaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyGatewaysIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/company_gateways/{id}/edit',
    tags: ['company_gateways'],
    summary: 'Shows an CompanyGateway for editting',
    description: 'Displays an CompanyGateway by id',
    successDescription: 'Returns the CompanyGateway object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanyGatewaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompanyGatewaysBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/company_gateways/bulk',
    tags: ['company_gateways'],
    summary: 'Performs bulk actions on an array of company_gateways',
    successDescription: 'The Company Gateways response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(CompanyGatewaySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompanyLedger = os
  .route({
    method: 'GET',
    path: '/api/v1/company_ledger',
    tags: ['company_ledger'],
    summary: 'Gets a list of company_ledger',
    description: 'Lists the company_ledger.',
    successDescription: 'A list of company_ledger',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': type(CompanyLedgerSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ConnectedAccount = os
  .route({
    method: 'POST',
    path: '/api/v1/connected_account',
    tags: ['connected_account'],
    summary: 'Connect an oauth user to an existing user',
    description: 'Refreshes the dataset',
    successDescription: 'The Company User response',
  })
  .input(
    type({
      'include?': type('string'),
      'include_static?': type('string'),
      'clear_cache?': type('string'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Designs = os
  .route({
    method: 'GET',
    path: '/api/v1/designs',
    tags: ['designs'],
    summary: 'Gets a list of designs',
    description: 'Lists designs',
    successDescription: 'A list of designs',
  })
  .input(
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(DesignSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Designs = os
  .route({
    method: 'POST',
    path: '/api/v1/designs',
    tags: ['designs'],
    summary: 'Adds a design',
    description: 'Adds an design to a company',
    successDescription: 'Returns the saved design object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The design hashed id'),
      'name?': type('string').describe('The design name'),
      'design?': type({
        'includes?': type('string').describe(
          'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        ),
        'header?': type('string').describe(
          'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        ),
        'body?': type('string').describe(
          'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        ),
        'product?': type('string').describe(
          'Legacy product table section, kept for older designs. It is not used when the PDF is built',
        ),
        'task?': type('string').describe(
          'Legacy task table section, kept for older designs. It is not used when the PDF is built',
        ),
        'footer?': type('string').describe(
          'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        ),
      }).describe('The HTML sections of the design'),
      'is_custom?': type('boolean').describe(
        'Flag to determine if the design is a custom user design',
      ),
      'is_active?': type('boolean').describe(
        'Flag to determine if the design is available for use',
      ),
      'is_deleted?': type('boolean').describe('Flag to determine if the design is deleted'),
      'created_at?': type('number.integer').describe('Timestamp'),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'archived_at?': type('number.integer').describe(
        'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'entities?': type('string').describe(
        'A comma separated list of the entities the design can be used for',
      ),
      'is_free?': type('boolean').describe(
        'Whether the design is one of the built-in free designs (ids 1 to 4)',
      ),
      'is_template?': type('boolean').describe(
        'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
      ),
    }),
  )
  .output(type({ 'data?': DesignSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DesignsId = os
  .route({
    method: 'GET',
    path: '/api/v1/designs/{id}',
    tags: ['designs'],
    summary: 'Shows a design',
    description: 'Displays a design by id',
    successDescription: 'Returns the expense object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': DesignSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DesignsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/designs/{id}',
    tags: ['designs'],
    summary: 'Updates a design',
    description: 'Handles the updating of a design by id',
    successDescription: 'Returns the design object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'name?': type('string').describe('The design name'),
      'design?': type({
        'includes?': type('string').describe(
          'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        ),
        'header?': type('string').describe(
          'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        ),
        'body?': type('string').describe(
          'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        ),
        'product?': type('string').describe(
          'Legacy product table section, kept for older designs. It is not used when the PDF is built',
        ),
        'task?': type('string').describe(
          'Legacy task table section, kept for older designs. It is not used when the PDF is built',
        ),
        'footer?': type('string').describe(
          'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
        ),
      }).describe('The HTML sections of the design'),
      'is_custom?': type('boolean').describe(
        'Flag to determine if the design is a custom user design',
      ),
      'is_active?': type('boolean').describe(
        'Flag to determine if the design is available for use',
      ),
      'is_deleted?': type('boolean').describe('Flag to determine if the design is deleted'),
      'created_at?': type('number.integer').describe('Timestamp'),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'archived_at?': type('number.integer').describe(
        'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'entities?': type('string').describe(
        'A comma separated list of the entities the design can be used for',
      ),
      'is_free?': type('boolean').describe(
        'Whether the design is one of the built-in free designs (ids 1 to 4)',
      ),
      'is_template?': type('boolean').describe(
        'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
      ),
    }),
  )
  .output(type({ 'data?': DesignSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DesignsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/designs/{id}',
    tags: ['designs'],
    summary: 'Deletes a design',
    description: 'Handles the deletion of a design by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': DesignSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DesignsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/designs/{id}/edit',
    tags: ['designs'],
    summary: 'Shows a design for editting',
    description: 'Displays a design by id',
    successDescription: 'Returns the design object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': DesignSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DesignsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/designs/create',
    tags: ['designs'],
    summary: 'Gets a new blank design object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank design object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': DesignSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DesignsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/designs/bulk',
    tags: ['designs'],
    summary: 'Performs bulk actions on an array of designs',
    successDescription: 'The Design User response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(DesignSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Documents = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(DocumentSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Emails = os
  .route({
    method: 'POST',
    path: '/api/v1/emails',
    tags: ['emails'],
    summary: 'Sends an email for an entity',
    description: 'Sends an email for an entity',
    successDescription: 'success',
  })
  .input(
    type({
      'subject?': type('string').describe('The email subject'),
      'body?': type('string').describe('The email body'),
      entity: type('string').describe('The entity name'),
      entity_id: type('string').describe('The entity_id'),
      'cc_email?': type('string').describe("The email address of a user to be CC'd on the email"),
      template: type(
        "'email_template_invoice' | 'email_template_quote' | 'email_template_credit' | 'email_template_payment' | 'email_template_payment_partial' | 'email_template_statement' | 'email_template_reminder1' | 'email_template_reminder2' | 'email_template_reminder3' | 'email_template_reminder_endless' | 'email_template_custom1' | 'email_template_custom2' | 'email_template_custom3' | 'email_template_purchase_order' | 'email_quote_template_reminder1'",
      ).describe('The template required'),
    }),
  )
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ExpenseCategories = os
  .route({
    method: 'GET',
    path: '/api/v1/expense_categories',
    tags: ['expense_categories'],
    summary: 'Gets a list of expense_categories',
    description: 'Lists tax rates',
    successDescription: 'A list of expense_categories',
  })
  .input(
    type({
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(ExpenseCategorySchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExpenseCategories = os
  .route({
    method: 'POST',
    path: '/api/v1/expense_categories',
    tags: ['expense_categories'],
    summary: 'Adds a expense category',
    description: 'Adds an expense category to the system',
    successDescription: 'Returns the saved invoice object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The expense hashed id'),
      'name?': type('string').describe('The expense category name'),
      'user_id?': type('string').describe('The user hashed id'),
      'is_deleted?': type('boolean').describe(
        'Flag determining whether the expense category has been deleted',
      ),
      'updated_at?': type('number.integer').describe('The updated at timestamp'),
      'created_at?': type('number.integer').describe('The created at timestamp'),
      'archived_at?': type('number.integer').describe(
        'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'color?': type('string').describe('The colour of the category as a hex code'),
    }),
  )
  .output(type({ 'data?': ExpenseCategorySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ExpenseCategoriesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/expense_categories/create',
    tags: ['expense_categories'],
    summary: 'Gets a new blank Expens Category object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank Expens Category object',
  })
  .output(type({ 'data?': ExpenseCategorySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ExpenseCategoriesId = os
  .route({
    method: 'GET',
    path: '/api/v1/expense_categories/{id}',
    tags: ['expense_categories'],
    summary: 'Shows a Expens Category',
    description: 'Displays an ExpenseCategory by id',
    successDescription: 'Returns the Expens Category object',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': ExpenseCategorySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ExpenseCategoriesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/expense_categories/{id}',
    tags: ['expense_categories'],
    summary: 'Updates a tax rate',
    description: 'Handles the updating of a tax rate by id',
    successDescription: 'Returns the ExpenseCategory object',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string').describe('The expense category name'),
      'user_id?': type('string').describe('The user hashed id'),
      'is_deleted?': type('boolean').describe(
        'Flag determining whether the expense category has been deleted',
      ),
      'updated_at?': type('number.integer').describe('The updated at timestamp'),
      'created_at?': type('number.integer').describe('The created at timestamp'),
      'archived_at?': type('number.integer').describe(
        'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'color?': type('string').describe('The colour of the category as a hex code'),
    }),
  )
  .output(type({ 'data?': ExpenseCategorySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ExpenseCategoriesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/expense_categories/{id}',
    tags: ['expense_categories'],
    summary: 'Deletes a ExpenseCategory',
    description: 'Handles the deletion of an ExpenseCategory by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': ExpenseCategorySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ExpenseCategoriesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/expense_categories/{id}/edit',
    tags: ['expense_categories'],
    summary: 'Shows a Expens Category for editting',
    description: 'Displays a Expens Category by id',
    successDescription: 'Returns the Expens Category object',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': ExpenseCategorySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExpenseCategoriesBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/expense_categories/bulk',
    tags: ['expense_categories'],
    summary: 'Performs bulk actions on an array of ExpenseCategorys',
    successDescription: 'The ExpenseCategory List response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(ExpenseCategorySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Expenses = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(ExpenseSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Expenses = os
  .route({
    method: 'POST',
    path: '/api/v1/expenses',
    tags: ['expenses'],
    summary: 'Adds an expense',
    description: 'Adds a expense to a company',
    successDescription: 'Returns the saved expense object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': ExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ExpensesId = os
  .route({
    method: 'GET',
    path: '/api/v1/expenses/{id}',
    tags: ['expenses'],
    summary: 'Shows a expense',
    description: 'Displays a expense by id',
    successDescription: 'Returns the expense object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ExpensesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/expenses/{id}',
    tags: ['expenses'],
    summary: 'Updates a expense',
    description: 'Handles the updating of a expense by id',
    successDescription: 'Returns the expense object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ExpensesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/expenses/{id}',
    tags: ['expenses'],
    summary: 'Deletes a expense',
    description: 'Handles the deletion of a expense by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ExpensesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/expenses/{id}/edit',
    tags: ['expenses'],
    summary: 'Shows a expense for editing',
    description: 'Displays a client by id',
    successDescription: 'Returns the expense object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ExpensesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/expenses/create',
    tags: ['expenses'],
    summary: 'Gets a new blank expense object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank expense object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': ExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExpensesBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/expenses/bulk',
    tags: ['expenses'],
    summary: 'Performs bulk actions on an array of expenses',
    successDescription: 'The Expense User response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(ExpenseSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExpensesIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/expenses/{id}/upload',
    tags: ['expense'],
    summary: 'Uploads a document to a expense',
    description: 'Handles the uploading of a document to a expense',
    successDescription: 'Returns the Expense object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Export = os
  .route({
    method: 'POST',
    path: '/api/v1/export',
    tags: ['export'],
    summary: 'Export data from the system',
    description: 'Export data from the system',
    successDescription: 'success',
  })
  .output(type({ 'message?': 'string', 'url?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupSettings = os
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
    type({
      'include?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(GroupSettingSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupSettings = os
  .route({
    method: 'POST',
    path: '/api/v1/group_settings',
    tags: ['group_settings'],
    summary: 'Adds a GroupSetting',
    description: 'Adds an GroupSetting to the system',
    successDescription: 'Returns the saved GroupSetting object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The group setting hashed id'),
      'name?': type('string').describe('The name of the group'),
      'settings?': type({}).describe('The settings object'),
      'archived_at?': type('number.integer').describe(
        'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'created_at?': type('number.integer').describe(
        'When the group setting was created, as a Unix timestamp in seconds',
      ),
      'documents?': type(DocumentSchema)
        .array()
        .describe('The documents attached to the group setting'),
      'is_deleted?': type('boolean').describe('Whether the group setting has been deleted'),
      'updated_at?': type('number.integer').describe(
        'When the group setting was last changed, as a Unix timestamp in seconds',
      ),
    }),
  )
  .output(type({ 'data?': GroupSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupSettingsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/group_settings/create',
    tags: ['group_settings'],
    summary: 'Gets a new blank GroupSetting object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank GroupSetting object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': GroupSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupSettingsId = os
  .route({
    method: 'GET',
    path: '/api/v1/group_settings/{id}',
    tags: ['group_settings'],
    summary: 'Shows an GroupSetting',
    description: 'Displays an GroupSetting by id',
    successDescription: 'Returns the GroupSetting object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': GroupSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1GroupSettingsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/group_settings/{id}',
    tags: ['group_settings'],
    summary: 'Updates an GroupSetting',
    description: 'Handles the updating of an GroupSetting by id',
    successDescription: 'Returns the GroupSetting object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'name?': type('string').describe('The name of the group'),
      'settings?': type({}).describe('The settings object'),
      'archived_at?': type('number.integer').describe(
        'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'created_at?': type('number.integer').describe(
        'When the group setting was created, as a Unix timestamp in seconds',
      ),
      'documents?': type(DocumentSchema)
        .array()
        .describe('The documents attached to the group setting'),
      'is_deleted?': type('boolean').describe('Whether the group setting has been deleted'),
      'updated_at?': type('number.integer').describe(
        'When the group setting was last changed, as a Unix timestamp in seconds',
      ),
    }),
  )
  .output(type({ 'data?': GroupSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1GroupSettingsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/group_settings/{id}',
    tags: ['group_settings'],
    summary: 'Deletes a GroupSetting',
    description: 'Handles the deletion of an GroupSetting by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': GroupSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupSettingsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/group_settings/{id}/edit',
    tags: ['group_settings'],
    summary: 'Shows an GroupSetting for editting',
    description: 'Displays an GroupSetting by id',
    successDescription: 'Returns the GroupSetting object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': GroupSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupSettingsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/group_settings/bulk',
    tags: ['group_settings'],
    summary: 'Performs bulk actions on an array of group_settings',
    successDescription: 'The Bulk Action response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(GroupSettingSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupSettingsIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/group_settings/{id}/upload',
    tags: ['group_settings'],
    summary: 'Uploads a document to a group setting',
    description: 'Handles the uploading of a document to a group setting',
    successDescription: 'Returns the Group Setting object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': GroupSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Preimport = os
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
  .input(type({ 'include?': type('string') }))
  .output(
    type({
      'hash?': type('string').describe(
        'Unique reference to the uploaded file(s), required for the subsequent import call.',
      ),
      'mappings?': type({
        '[string]': type({
          'available?': type('string[]').describe('System fields available for mapping.'),
          'headers?': type('string[][]').describe(
            'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
          ),
          'hints?': type('number.integer | null')
            .array()
            .describe(
              'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
            ),
        }),
      }).describe(
        'An object keyed by entity type containing field mapping data for each uploaded CSV.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Import = os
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
    type({
      'include?': type('string'),
      hash: type('string').describe(
        'The unique file reference returned by the preimport endpoint.',
      ),
      import_type: type('string').describe('The source format of the import.'),
      'skip_header?': type('boolean').describe(
        'When true, the first row of the CSV is treated as a header row and skipped during import.',
      ),
      column_map: type({
        '[string]': type({
          'mapping?': type({ '[string]': 'string' }).describe(
            'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
          ),
        }),
      }).describe(
        'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
      ),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportJson = os
  .route({
    method: 'POST',
    path: '/api/v1/import_json',
    tags: ['import'],
    summary: 'Import data from the system',
    description: 'Import data from the system',
    successDescription: 'success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ConfirmPurchase = os
  .route({
    method: 'POST',
    path: '/api/v1/confirm_purchase',
    tags: ['postmark'],
    summary: 'Processing webhooks from Apple for in app purchases',
    description: 'Adds an credit to the system',
    successDescription: 'Returns the saved credit object',
  })
  .input(type({ 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProcessWebhook = os
  .route({
    method: 'POST',
    path: '/api/v1/process_webhook',
    tags: ['postmark'],
    summary: 'Processing event webhooks from Apple for in purchase / subscription status update',
    description: 'Adds an credit to the system',
    successDescription: 'Returns the saved credit object',
  })
  .input(type({ 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClaimLicense = os
  .route({
    method: 'POST',
    path: '/api/v1/claim_license',
    tags: ['claim_license'],
    summary: 'Attempts to claim a white label license',
    description: 'Attempts to claim a white label license',
    successDescription: 'Success!',
  })
  .input(type({ license_key: type('string'), product_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Logout = os
  .route({
    method: 'POST',
    path: '/api/v1/logout',
    tags: ['logout'],
    summary: 'Logs the user out of their current session',
    description: 'Logs the user out of their current session',
    successDescription: 'Success message',
  })
  .input(type({ 'include?': type('string'), 'index?': type('string') }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompaniesPurgeCompany = os
  .route({
    method: 'POST',
    path: '/api/v1/companies/purge/{company}',
    tags: ['migration'],
    summary: 'Attempts to purge a company record and all its child records',
    description: 'Attempts to purge a company record and all its child records',
    successDescription: 'Success',
  })
  .input(type({ company: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompaniesPurgeSaveSettingsCompany = os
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
  .input(type({ company: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OneTimeToken = os
  .route({
    method: 'POST',
    path: '/api/v1/one_time_token',
    tags: ['one_time_token'],
    summary: 'Attempts to create a one time token',
    description: 'Attempts to create a one time token',
    successDescription: 'The Company User response',
  })
  .input(
    type({
      context: type('string').describe(
        'What the token is for, stored with it and returned when it is redeemed',
      ),
      'platform?': type("'flutter_native' | 'flutter_web' | 'react' | null").describe(
        'The client app requesting the token',
      ),
      'institution_id?': type('string').describe(
        'Bank institution id, for bank integration tokens',
      ),
    }),
  )
  .output(type({ 'hash?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PaymentTerms = os
  .route({
    method: 'GET',
    path: '/api/v1/payment_terms',
    tags: ['payment_terms'],
    summary: 'Gets a list of payment terms',
    description: 'Lists payment terms',
    successDescription: 'A list of payment terms',
  })
  .input(
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(PaymentTermSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PaymentTerms = os
  .route({
    method: 'POST',
    path: '/api/v1/payment_terms',
    tags: ['payment_terms'],
    summary: 'Adds a Payment',
    description: 'Adds a Payment Term to the system',
    successDescription: 'Returns the saved Payment object',
  })
  .input(
    type({
      'include?': type('string'),
      'num_days?': type('number.integer').describe('The payment term length in days'),
      'name?': type('string').describe('The payment term length in string format'),
      'created_at?': type('number.integer').describe('Timestamp'),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'archived_at?': type('number.integer').describe('Timestamp'),
      'id?': type('string').describe('The payment term hashed id'),
      'is_deleted?': type('boolean').describe('Whether the payment term has been deleted'),
    }),
  )
  .output(type({ 'data?': PaymentTermSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PaymentTermsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/payment_terms/create',
    tags: ['payment_terms'],
    summary: 'Gets a new blank PaymentTerm object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank PaymentTerm object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': PaymentTermSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PaymentTermsId = os
  .route({
    method: 'GET',
    path: '/api/v1/payment_terms/{id}',
    tags: ['payment_terms'],
    summary: 'Shows a Payment Term',
    description: 'Displays an Payment Term by id',
    successDescription: 'Returns the Payment Term object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PaymentTermSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PaymentTermsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/payment_terms/{id}',
    tags: ['payment_terms'],
    summary: 'Updates a Payment Term',
    description: 'Handles the updating of an Payment Termby id',
    successDescription: 'Returns the Payment Term object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'num_days?': type('number.integer').describe('The payment term length in days'),
      'name?': type('string').describe('The payment term length in string format'),
      'created_at?': type('number.integer').describe('Timestamp'),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'archived_at?': type('number.integer').describe('Timestamp'),
      'is_deleted?': type('boolean').describe('Whether the payment term has been deleted'),
    }),
  )
  .output(type({ 'data?': PaymentTermSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1PaymentTermsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/payment_terms/{id}',
    tags: ['payment_termss'],
    summary: 'Deletes a Payment Term',
    description: 'Handles the deletion of an PaymentTerm by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PaymentTermSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PaymentTermsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/payment_terms/{id}/edit',
    tags: ['payment_terms'],
    summary: 'Shows an Payment Term for editting',
    description: 'Displays an Payment Term by id',
    successDescription: 'Returns the Payment object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PaymentTermSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PaymentTermsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/payment_terms/bulk',
    tags: ['payment_terms'],
    summary: 'Performs bulk actions on an array of payment terms',
    successDescription: 'The Payment Terms response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(PaymentTermSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Ping = os
  .route({
    method: 'GET',
    path: '/api/v1/ping',
    tags: ['ping'],
    summary: 'Attempts to ping the API',
    description: 'Attempts to ping the API',
    successDescription: 'The company and user name',
  })
  .output(type({ 'company_name?': 'string', 'user_name?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HealthCheck = os
  .route({
    method: 'GET',
    path: '/api/v1/health_check',
    tags: ['health_check'],
    summary: 'Attempts to get a health check from the API',
    description: 'Attempts to get a health check from the API',
    successDescription: 'A key/value map of the system health',
  })
  .output(
    type({
      'system_health?': 'boolean',
      'extensions?': 'unknown[]',
      'php_version?': type({
        'minimum_php_version?': 'string',
        'current_php_version?': 'string',
        'current_php_cli_version?': 'string',
        'is_okay?': 'boolean',
        'memory_limit?': 'string',
      }),
      'env_writable?': 'boolean',
      'simple_db_check?': 'boolean',
      'cache_enabled?': 'boolean',
      'phantom_enabled?': 'boolean',
      'exec?': 'boolean',
      'open_basedir?': 'boolean',
      'mail_mailer?': 'string',
      'flutter_renderer?': 'string',
      'pdf_engine?': 'string',
      'queue?': 'string',
      'queue_data?': type({
        'failed?': 'number.integer',
        'pending?': 'number.integer',
        'last_error?': 'string',
      }),
      'jobs_pending?': 'number.integer',
      'trailing_slash?': 'boolean',
      'file_permissions?': 'string',
      'exchange_rate_api_not_configured?': 'boolean',
      'api_version?': 'string',
      'is_docker?': 'boolean',
      'pending_migrations?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LastError = os
  .route({
    method: 'GET',
    path: '/api/v1/last_error',
    tags: ['ping'],
    summary: 'Returns the last error',
    description: 'Returns the last error from the API',
    successDescription: 'Last error response',
  })
  .output(type({ 'last_error?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PostmarkWebhook = os
  .route({
    method: 'POST',
    path: '/api/v1/postmark_webhook',
    tags: ['postmark'],
    summary: 'Processing webhooks from PostMark',
    description: 'Adds an credit to the system',
    successDescription: 'Returns the saved credit object',
  })
  .input(type({ 'include?': type('string') }))
  .output(CreditSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Preview = os
  .route({
    method: 'POST',
    path: '/api/v1/preview',
    tags: ['preview'],
    summary: 'Returns a pdf preview',
    description: 'Returns a pdf preview.',
    successDescription: 'The pdf response',
  })
  .input(
    type({
      'entity?': type("'invoice' | 'quote' | 'credit' | 'recurring_invoice'").describe(
        'The entity type to render',
      ),
      'entity_id?': type('string').describe(
        'The hashed id of the entity to render; -1 or absent renders a blank entity',
      ),
      'design?': type({}).describe(
        'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PreviewPurchaseOrder = os
  .route({
    method: 'POST',
    path: '/api/v1/preview/purchase_order',
    tags: ['preview'],
    summary: 'Returns a pdf preview for purchase order',
    description: 'Returns a pdf preview for purchase order.',
    successDescription: 'The pdf response',
  })
  .input(
    type({
      'entity?': type("'purchase_order'").describe('The entity type to render'),
      'entity_id?': type('string').describe(
        'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
      ),
      'design?': type({}).describe(
        'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringExpenses = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(RecurringExpenseSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RecurringExpenses = os
  .route({
    method: 'POST',
    path: '/api/v1/recurring_expenses',
    tags: ['recurring_expenses'],
    summary: 'Adds a recurring expense',
    description: 'Adds a recurring expense to a company',
    successDescription: 'Returns the saved recurring expense object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': RecurringExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringExpensesId = os
  .route({
    method: 'GET',
    path: '/api/v1/recurring_expenses/{id}',
    tags: ['recurring_expenses'],
    summary: 'Shows a recurring expense',
    description: 'Displays a recurring expense by id',
    successDescription: 'Returns the recurring_expense object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1RecurringExpensesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/recurring_expenses/{id}',
    tags: ['recurring_expenses'],
    summary: 'Updates a recurring expense',
    description: 'Handles the updating of a recurring expense by id',
    successDescription: 'Returns the recurring expense object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RecurringExpensesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/recurring_expenses/{id}',
    tags: ['recurring_expenses'],
    summary: 'Deletes a recurring expense',
    description: 'Handles the deletion of a recurring expense by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringExpensesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/recurring_expenses/{id}/edit',
    tags: ['recurring_expenses'],
    summary: 'Shows a recurring expense for editting',
    description: 'Displays a recurring expense by id',
    successDescription: 'Returns the recurring expense object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringExpensesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/recurring_expenses/create',
    tags: ['recurring_expenses'],
    summary: 'Gets a new blank recurring expense object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank recurring expense object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': RecurringExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RecurringExpensesBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/recurring_expenses/bulk',
    tags: ['recurring_expenses'],
    summary: 'Performs bulk actions on an array of recurring_expenses',
    successDescription: 'The RecurringExpense User response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(RecurringExpenseSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RecurringExpensesIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/recurring_expenses/{id}/upload',
    tags: ['recurring_expense'],
    summary: 'Uploads a document to a recurring_expense',
    description: 'Handles the uploading of a document to a recurring_expense',
    successDescription: 'Returns the RecurringExpense object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringExpenseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringQuotes = os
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
    type({
      'include?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(RecurringQuoteSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RecurringQuotes = os
  .route({
    method: 'POST',
    path: '/api/v1/recurring_quotes',
    tags: ['recurring_quotes'],
    summary: 'Adds a RecurringQuote',
    description: 'Adds an RecurringQuote to the system',
    successDescription: 'Returns the saved RecurringQuote object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The hashed id of the recurring quote'),
      'user_id?': type('string').describe('The user hashed id'),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      'client_id?': type('string').describe('The client hashed id'),
      'status_id?': type('string').describe('The quote status variable'),
      'frequency_id?': type('string').describe('The recurring quote frequency'),
      'remaining_cycles?': type('number.integer').describe(
        'The number of quotes left to be generated',
      ),
      'number?': type('string').describe(
        'The recurringquote number - is a unique alpha numeric number per quote per company',
      ),
      'po_number?': type('string').describe(
        'The purchase order associated with this recurring quote',
      ),
      'terms?': type('string').describe('The quote terms'),
      'public_notes?': type('string').describe('The public notes of the quote'),
      'private_notes?': type('string').describe('The private notes of the quote'),
      'footer?': type('string').describe('The quote footer notes'),
      'custom_value1?': type('string').describe('A custom field value'),
      'custom_value2?': type('string').describe('A custom field value'),
      'custom_value3?': type('string').describe('A custom field value'),
      'custom_value4?': type('string').describe('A custom field value'),
      'tax_name1?': type('string').describe('The tax name'),
      'tax_name2?': type('string').describe('The tax name'),
      'tax_rate1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_rate2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_name3?': type('string').describe('The tax name'),
      'tax_rate3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'total_taxes?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The total taxes for the quote'),
      'line_items?': type(InvoiceItemSchema)
        .array()
        .describe('An array of objects which define the line items of the quote'),
      'amount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The quote amount'),
      'balance?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The quote balance'),
      'paid_to_date?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The amount paid on the quote to date'),
      'discount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The quote discount, can be an amount or a percentage'),
      'partial?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The deposit/partial amount'),
      'is_amount_discount?': type('boolean').describe(
        'Flag determining if the discount is an amount or a percentage',
      ),
      'is_deleted?': type('boolean').describe('Defines if the quote has been deleted'),
      'uses_inclusive_taxes?': type('boolean').describe(
        'Defines the type of taxes used as either inclusive or exclusive',
      ),
      'date?': type('string').describe(
        'The date of the recurring quote, an empty string when not set',
      ),
      'last_sent_date?': type('string').describe(
        'The date the last quote was generated and sent, an empty string when not set',
      ),
      'next_send_date?': type('string').describe(
        'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      ),
      'partial_due_date?': type('string').describe(
        'The due date for the deposit/partial amount, an empty string when not set',
      ),
      'due_date?': type('string').describe(
        'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
      ),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'archived_at?': type('number.integer').describe('Timestamp'),
      'custom_surcharge1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('First Custom Surcharge'),
      'custom_surcharge2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Second Custom Surcharge'),
      'custom_surcharge3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Third Custom Surcharge'),
      'custom_surcharge4?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Fourth Custom Surcharge'),
      'custom_surcharge_tax1?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax2?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax3?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax4?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'auto_bill?': type('string').describe(
        "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
      ),
      'auto_bill_enabled?': type('boolean').describe('True when auto_bill is always or optout'),
      'created_at?': type('number.integer').describe(
        'When the recurring quote was created, as a Unix timestamp in seconds',
      ),
      'design_id?': type('string').describe(
        'The hashed id of the design used to render the quotes this recurring quote generates',
      ),
      'documents?': type(DocumentSchema)
        .array()
        .describe('The documents attached to the recurring quote'),
      'due_date_days?': type('string').describe(
        "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
      ),
      'entity_type?': type('string').describe('The type of the record, always "recurringQuote"'),
      'exchange_rate?': type('number').describe(
        'The exchange rate between the client currency and the company currency',
      ),
      'has_expenses?': type('boolean').describe(
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
      ),
      'has_tasks?': type('boolean').describe(
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
      ),
      'invitations?': type(type({})).array().describe('The invitations of the recurring quote'),
      'project_id?': type('string').describe(
        'The hashed id of the project the recurring quote belongs to; empty if none',
      ),
      'recurring_dates?': type(type({}))
        .array()
        .describe('The upcoming dates quotes are generated on'),
      'subscription_id?': type('string').describe(
        'The hashed id of the subscription that created the recurring quote',
      ),
      'vendor_id?': type('string').describe(
        'The hashed id of the vendor linked to the recurring quote; empty if none',
      ),
    }),
  )
  .output(type({ 'data?': RecurringQuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringQuotesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/recurring_quotes/create',
    tags: ['recurring_quotes'],
    summary: 'Gets a new blank RecurringQuote object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank RecurringQuote object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': RecurringQuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringQuotesId = os
  .route({
    method: 'GET',
    path: '/api/v1/recurring_quotes/{id}',
    tags: ['recurring_quotes'],
    summary: 'Shows an RecurringQuote',
    description: 'Displays an RecurringQuote by id',
    successDescription: 'Returns the RecurringQuote object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringQuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1RecurringQuotesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/recurring_quotes/{id}',
    tags: ['recurring_quotes'],
    summary: 'Updates an RecurringQuote',
    description: 'Handles the updating of an RecurringQuote by id',
    successDescription: 'Returns the RecurringQuote object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'user_id?': type('string').describe('The user hashed id'),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      'client_id?': type('string').describe('The client hashed id'),
      'status_id?': type('string').describe('The quote status variable'),
      'frequency_id?': type('string').describe('The recurring quote frequency'),
      'remaining_cycles?': type('number.integer').describe(
        'The number of quotes left to be generated',
      ),
      'number?': type('string').describe(
        'The recurringquote number - is a unique alpha numeric number per quote per company',
      ),
      'po_number?': type('string').describe(
        'The purchase order associated with this recurring quote',
      ),
      'terms?': type('string').describe('The quote terms'),
      'public_notes?': type('string').describe('The public notes of the quote'),
      'private_notes?': type('string').describe('The private notes of the quote'),
      'footer?': type('string').describe('The quote footer notes'),
      'custom_value1?': type('string').describe('A custom field value'),
      'custom_value2?': type('string').describe('A custom field value'),
      'custom_value3?': type('string').describe('A custom field value'),
      'custom_value4?': type('string').describe('A custom field value'),
      'tax_name1?': type('string').describe('The tax name'),
      'tax_name2?': type('string').describe('The tax name'),
      'tax_rate1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_rate2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_name3?': type('string').describe('The tax name'),
      'tax_rate3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'total_taxes?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The total taxes for the quote'),
      'line_items?': type(InvoiceItemSchema)
        .array()
        .describe('An array of objects which define the line items of the quote'),
      'amount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The quote amount'),
      'balance?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The quote balance'),
      'paid_to_date?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The amount paid on the quote to date'),
      'discount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The quote discount, can be an amount or a percentage'),
      'partial?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The deposit/partial amount'),
      'is_amount_discount?': type('boolean').describe(
        'Flag determining if the discount is an amount or a percentage',
      ),
      'is_deleted?': type('boolean').describe('Defines if the quote has been deleted'),
      'uses_inclusive_taxes?': type('boolean').describe(
        'Defines the type of taxes used as either inclusive or exclusive',
      ),
      'date?': type('string').describe(
        'The date of the recurring quote, an empty string when not set',
      ),
      'last_sent_date?': type('string').describe(
        'The date the last quote was generated and sent, an empty string when not set',
      ),
      'next_send_date?': type('string').describe(
        'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
      ),
      'partial_due_date?': type('string').describe(
        'The due date for the deposit/partial amount, an empty string when not set',
      ),
      'due_date?': type('string').describe(
        'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
      ),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'archived_at?': type('number.integer').describe('Timestamp'),
      'custom_surcharge1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('First Custom Surcharge'),
      'custom_surcharge2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Second Custom Surcharge'),
      'custom_surcharge3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Third Custom Surcharge'),
      'custom_surcharge4?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Fourth Custom Surcharge'),
      'custom_surcharge_tax1?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax2?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax3?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax4?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'auto_bill?': type('string').describe(
        "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
      ),
      'auto_bill_enabled?': type('boolean').describe('True when auto_bill is always or optout'),
      'created_at?': type('number.integer').describe(
        'When the recurring quote was created, as a Unix timestamp in seconds',
      ),
      'design_id?': type('string').describe(
        'The hashed id of the design used to render the quotes this recurring quote generates',
      ),
      'documents?': type(DocumentSchema)
        .array()
        .describe('The documents attached to the recurring quote'),
      'due_date_days?': type('string').describe(
        "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
      ),
      'entity_type?': type('string').describe('The type of the record, always "recurringQuote"'),
      'exchange_rate?': type('number').describe(
        'The exchange rate between the client currency and the company currency',
      ),
      'has_expenses?': type('boolean').describe(
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
      ),
      'has_tasks?': type('boolean').describe(
        'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
      ),
      'invitations?': type(type({})).array().describe('The invitations of the recurring quote'),
      'project_id?': type('string').describe(
        'The hashed id of the project the recurring quote belongs to; empty if none',
      ),
      'recurring_dates?': type(type({}))
        .array()
        .describe('The upcoming dates quotes are generated on'),
      'subscription_id?': type('string').describe(
        'The hashed id of the subscription that created the recurring quote',
      ),
      'vendor_id?': type('string').describe(
        'The hashed id of the vendor linked to the recurring quote; empty if none',
      ),
    }),
  )
  .output(type({ 'data?': RecurringQuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RecurringQuotesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/recurring_quotes/{id}',
    tags: ['recurring_quotes'],
    summary: 'Deletes a RecurringQuote',
    description: 'Handles the deletion of an RecurringQuote by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringQuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringQuotesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/recurring_quotes/{id}/edit',
    tags: ['recurring_quotes'],
    summary: 'Shows an RecurringQuote for editting',
    description: 'Displays an RecurringQuote by id',
    successDescription: 'Returns the RecurringQuote object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringQuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RecurringQuotesIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/recurring_quotes/{id}/upload',
    tags: ['Recurring Quotes'],
    summary: 'Add recurring quote document',
    description:
      'Uploads one or more documents and attaches them to the recurring quote, then returns the recurring quote',
    successDescription: 'Returns the RecurringQuote object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringQuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RecurringQuotesBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/recurring_quotes/bulk',
    tags: ['recurring_quotes'],
    summary: 'Performs bulk actions on an array of recurring_quotes',
    successDescription: 'The RecurringQuote response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(RecurringQuoteSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsContacts = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/contacts',
    tags: ['reports'],
    summary: 'Contact reports',
    description: 'Export contact reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsClients = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/clients',
    tags: ['reports'],
    summary: 'Client reports',
    description: 'Export client reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsCredits = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/credits',
    tags: ['reports'],
    summary: 'Credit reports',
    description: 'Export credit reports',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsDocuments = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/documents',
    tags: ['reports'],
    summary: 'Document reports',
    description: 'Export document reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsExpenses = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/expenses',
    tags: ['reports'],
    summary: 'Expense reports',
    description: 'Export expense reports',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsInvoiceItems = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/invoice_items',
    tags: ['reports'],
    summary: 'Invoice item reports',
    description: 'Export invoice item reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsInvoices = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/invoices',
    tags: ['reports'],
    summary: 'Invoice reports',
    description: 'Export invoice reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsPayments = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/payments',
    tags: ['reports'],
    summary: 'Payment reports',
    description: 'Export payment reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsProducts = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/products',
    tags: ['reports'],
    summary: 'Product reports',
    description: 'Export product reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsProductSales = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/product_sales',
    tags: ['reports'],
    summary: 'Product Salesreports',
    description: 'Export product sales reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsProfitloss = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/profitloss',
    tags: ['reports'],
    summary: 'Profit loss reports',
    description: 'Profit loss report',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsQuoteItems = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/quote_items',
    tags: ['reports'],
    summary: 'Quote item reports',
    description: 'Export Quote item reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsQuotes = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/quotes',
    tags: ['reports'],
    summary: 'Quote reports',
    description: 'Export quote reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsRecurringInvoices = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/recurring_invoices',
    tags: ['reports'],
    summary: 'Recurring Invoice reports',
    description: 'Export recurring invoice reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsTasks = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/tasks',
    tags: ['reports'],
    summary: 'Task reports',
    description: 'Export task reports',
    successDescription: 'success',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsActivities = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/activities',
    tags: ['reports'],
    summary: 'Activity reports',
    description: 'Export activity reports',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsClientContacts = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/client_contacts',
    tags: ['reports'],
    summary: 'Client contact reports',
    description: 'Export client contact reports',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsArDetailReport = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/ar_detail_report',
    tags: ['reports'],
    summary: 'AR detail report',
    description: 'Export AR detail report',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsArSummaryReport = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/ar_summary_report',
    tags: ['reports'],
    summary: 'AR summary report',
    description: 'Export AR summary report',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsClientBalanceReport = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/client_balance_report',
    tags: ['reports'],
    summary: 'Client balance report',
    description: 'Export client balance report',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsClientSalesReport = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/client_sales_report',
    tags: ['reports'],
    summary: 'Client sales report',
    description: 'Export client sales report',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsTaxSummaryReport = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/tax_summary_report',
    tags: ['reports'],
    summary: 'Tax summary report',
    description: 'Export tax summary report',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsTaxPeriodReport = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/tax_period_report',
    tags: ['reports'],
    summary: 'Tax period report',
    description: 'Export tax period report',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsUserSalesReport = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/user_sales_report',
    tags: ['reports'],
    summary: 'User sales report',
    description: 'Export user sales report',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsProjects = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/projects',
    tags: ['reports'],
    summary: 'Project reports',
    description: 'Export project reports',
    successDescription: 'success',
  })
  .input(GenericReportSchemaSchema)
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsPreviewHash = os
  .route({
    method: 'POST',
    path: '/api/v1/reports/preview/{hash}',
    tags: ['reports'],
    summary: 'Report preview',
    description: 'Preview a report by hash',
    successDescription: 'success',
  })
  .input(type({ hash: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ExportsPreviewHash = os
  .route({
    method: 'POST',
    path: '/api/v1/exports/preview/{hash}',
    tags: ['reports'],
    summary: 'Export preview',
    description: 'Preview an export by hash',
    successDescription: 'success',
  })
  .input(type({ hash: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SelfUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/self-update',
    tags: ['update'],
    summary: 'Performs a system update',
    description: 'Performs a system update',
    successDescription: 'Success/failure response',
  })
  .input(type({ 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SelfUpdateCheckVersion = os
  .route({
    method: 'POST',
    path: '/api/v1/self-update/check_version',
    tags: ['update'],
    summary: 'Check for available update',
    description: 'Checks for an available system update',
    successDescription: 'Version check response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Statics = os
  .route({
    method: 'GET',
    path: '/api/v1/statics',
    tags: ['statics'],
    summary: 'Gets a list of statics',
    description: 'Lists all statics',
    successDescription: 'A list of static data',
  })
  .input(type({ 'include?': type('string') }))
  .output(
    type({
      'industries?': type(TagAssignmentSchema).array(),
      'countries?': type(
        type({
          'id?': 'string',
          'capital?': 'string | null',
          'citizenship?': 'string',
          'country_code?': 'string',
          'currency?': 'string | null',
          'currency_code?': 'string | null',
          'currency_sub_unit?': 'string | null',
          'full_name?': 'string | null',
          'iso_3166_2?': 'string',
          'iso_3166_3?': 'string',
          'name?': 'string',
          'region_code?': 'string',
          'sub_region_code?': 'string',
          'eea?': 'boolean',
          'swap_postal_code?': 'boolean',
          'swap_currency_symbol?': 'boolean',
          'thousand_separator?': 'string',
          'decimal_separator?': 'string',
        }),
      ).array(),
      'payment_types?': type(
        type({ 'id?': 'string', 'name?': 'string', 'gateway_type_id?': 'number.integer | null' }),
      ).array(),
      'languages?': type(type({ 'id?': 'string', 'name?': 'string', 'locale?': 'string' })).array(),
      'currencies?': type(
        type({
          'id?': 'string',
          'name?': 'string',
          'symbol?': 'string',
          'precision?': 'number.integer',
          'thousand_separator?': 'string',
          'decimal_separator?': 'string',
          'code?': 'string',
          'swap_currency_symbol?': 'boolean',
          'exchange_rate?': 'number.integer',
        }),
      ).array(),
      'sizes?': type(TagAssignmentSchema).array(),
      'datetime_formats?': type(
        type({
          'id?': 'string',
          'format?': 'string',
          'format_moment?': 'string',
          'format_dart?': 'string',
        }),
      ).array(),
      'gateways?': type(
        type({
          'id?': 'string',
          'name?': 'string',
          'key?': 'string',
          'provider?': 'string',
          'visible?': 'boolean',
          'sort_order?': 'number.integer',
          'site_url?': 'string | null',
          'is_offsite?': 'boolean',
          'is_secure?': 'boolean',
          'fields?': 'string',
          'default_gateway_type_id?': 'string',
          'created_at?': 'number.integer',
          'updated_at?': 'number.integer',
          'options?': 'unknown',
        }),
      ).array(),
      'timezones?': type(
        type({
          'id?': 'string',
          'name?': 'string',
          'location?': 'string',
          'utc_offset?': 'number.integer',
        }),
      ).array(),
      'date_formats?': type(
        type({
          'id?': 'string',
          'format?': 'string',
          'format_moment?': 'string',
          'format_dart?': 'string',
        }),
      ).array(),
      'templates?': type({
        'invoice?': type({ 'subject?': 'string', 'body?': 'string' }),
        'quote?': type({ 'subject?': 'string', 'body?': 'string' }),
        'payment?': type({ 'subject?': 'string', 'body?': 'string' }),
        'payment_failed?': type({ 'subject?': 'string', 'body?': 'string' }),
        'quote_reminder1?': type({ 'subject?': 'string', 'body?': 'string' }),
        'reminder1?': type({ 'subject?': 'string', 'body?': 'string' }),
        'reminder2?': type({ 'subject?': 'string', 'body?': 'string' }),
        'reminder3?': type({ 'subject?': 'string', 'body?': 'string' }),
        'reminder_endless?': type({ 'subject?': 'string', 'body?': 'string' }),
        'statement?': type({ 'subject?': 'string', 'body?': 'string' }),
        'purchase_order?': type({ 'subject?': 'string', 'body?': 'string' }),
        'partial_payment?': type({ 'subject?': 'string', 'body?': 'string' }),
      }),
      'bulk_updates?': type({
        'client?': 'string[]',
        'expense?': 'string[]',
        'recurring_invoice?': 'string[]',
        'task?': 'string[]',
      }),
      'license_key?': type('string | false').describe(
        'Self-hosted only: the configured license key, or false when none is set',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Subscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/subscriptions',
    tags: ['subscriptions'],
    summary: 'Gets a list of subscriptions',
    description: 'Lists subscriptions.',
    successDescription: 'A list of subscriptions',
  })
  .input(
    type({
      'include?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(SubscriptionSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Subscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions',
    tags: ['subscriptions'],
    summary: 'Adds a subscriptions',
    description: 'Adds an subscriptions to the system',
    successDescription: 'Returns the saved subscriptions object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('Unique identifier for the subscription'),
      'user_id?': type('string').describe(
        'Unique identifier for the user associated with the subscription',
      ),
      'frequency_id?': type('string').describe('integer const representation of the frequency'),
      'auto_bill?': type('string').describe('enum setting'),
      'promo_code?': type('string').describe('Promotional code applied to the subscription'),
      'promo_discount?': type('number').describe(
        'Discount percentage or amount applied to the subscription',
      ),
      'is_amount_discount?': type('boolean').describe(
        'Indicates whether the discount is a fixed amount',
      ),
      'allow_cancellation?': type('boolean').describe(
        'Indicates whether the subscription can be cancelled',
      ),
      'per_seat_enabled?': type('boolean').describe(
        'Indicates whether the subscription pricing is per seat',
      ),
      'currency_id?': type('string').describe(
        'Unique identifier for the currency used in the subscription, an empty string when not set',
      ),
      'max_seats_limit?': type('number.integer').describe(
        'Maximum number of seats allowed for the subscription',
      ),
      'trial_enabled?': type('boolean').describe(
        'Indicates whether the subscription has a trial period',
      ),
      'trial_duration?': type('number.integer').describe('Duration of the trial period in days'),
      'allow_query_overrides?': type('boolean').describe(
        'Indicates whether query overrides are allowed for the subscription',
      ),
      'allow_plan_changes?': type('boolean').describe(
        'Indicates whether plan changes are allowed for the subscription',
      ),
      'refund_period?': type('number.integer').describe(
        'Number of days within which refunds can be requested',
      ),
      'webhook_configuration?': type('unknown').describe(
        'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
      ),
      'is_deleted?': type('boolean').describe(
        'Indicates whether the subscription has been deleted',
      ),
      'archived_at?': type('number.integer').describe('Timestamp'),
      'created_at?': type('number.integer').describe('Timestamp'),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'assigned_user_id?': type('string').describe(
        'The hashed id of the user the subscription is assigned to; empty if none',
      ),
      'company_id?': type('string').describe(
        'The hashed id of the company the subscription belongs to',
      ),
      'group_id?': type('string').describe(
        'The hashed id of the group settings applied to clients who subscribe',
      ),
      'name?': type('string').describe('The name of the subscription, shown in the billing portal'),
      'optional_product_ids?': type('string').describe(
        'A comma separated list of the hashed ids of optional one-off products',
      ),
      'optional_recurring_product_ids?': type('string').describe(
        'A comma separated list of the hashed ids of optional recurring products',
      ),
      'plan_map?': type('string').describe('Deprecated, always an empty string'),
      'price?': type('number').describe(
        'The price charged in the billing portal when no promo code is applied',
      ),
      'product_ids?': type('string').describe(
        'A comma separated list of the hashed ids of one-off products',
      ),
      'promo_price?': type('number').describe(
        'The price charged in the billing portal once the promo_code is entered',
      ),
      'purchase_page?': type('string').describe(
        'The client portal URL to purchase the subscription',
      ),
      'recurring_product_ids?': type('string').describe(
        'A comma separated list of the hashed ids of recurring products',
      ),
      'registration_required?': type('boolean').describe(
        'Whether clients have to register before purchasing',
      ),
      'remaining_cycles?': type('number.integer').describe(
        'The number of billing cycles, -1 for endless',
      ),
      'steps?': type('string').describe(
        'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
      ),
      'use_inventory_management?': type('boolean').describe(
        'Whether the billing portal checks product stock and blocks products that are out of stock',
      ),
    }),
  )
  .output(type({ 'data?': SubscriptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubscriptionsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/subscriptions/create',
    tags: ['subscriptions'],
    summary: 'Gets a new blank subscriptions object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank subscriptions object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': SubscriptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubscriptionsId = os
  .route({
    method: 'GET',
    path: '/api/v1/subscriptions/{id}',
    tags: ['subscriptions'],
    summary: 'Shows an subscriptions',
    description: 'Displays an subscriptions by id',
    successDescription: 'Returns the Subscription object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': SubscriptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SubscriptionsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/subscriptions/{id}',
    tags: ['subscriptions'],
    summary: 'Updates an subscriptions',
    description: 'Handles the updating of an subscriptions by id',
    successDescription: 'Returns the subscriptions object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'user_id?': type('string').describe(
        'Unique identifier for the user associated with the subscription',
      ),
      'frequency_id?': type('string').describe('integer const representation of the frequency'),
      'auto_bill?': type('string').describe('enum setting'),
      'promo_code?': type('string').describe('Promotional code applied to the subscription'),
      'promo_discount?': type('number').describe(
        'Discount percentage or amount applied to the subscription',
      ),
      'is_amount_discount?': type('boolean').describe(
        'Indicates whether the discount is a fixed amount',
      ),
      'allow_cancellation?': type('boolean').describe(
        'Indicates whether the subscription can be cancelled',
      ),
      'per_seat_enabled?': type('boolean').describe(
        'Indicates whether the subscription pricing is per seat',
      ),
      'currency_id?': type('string').describe(
        'Unique identifier for the currency used in the subscription, an empty string when not set',
      ),
      'max_seats_limit?': type('number.integer').describe(
        'Maximum number of seats allowed for the subscription',
      ),
      'trial_enabled?': type('boolean').describe(
        'Indicates whether the subscription has a trial period',
      ),
      'trial_duration?': type('number.integer').describe('Duration of the trial period in days'),
      'allow_query_overrides?': type('boolean').describe(
        'Indicates whether query overrides are allowed for the subscription',
      ),
      'allow_plan_changes?': type('boolean').describe(
        'Indicates whether plan changes are allowed for the subscription',
      ),
      'refund_period?': type('number.integer').describe(
        'Number of days within which refunds can be requested',
      ),
      'webhook_configuration?': type('unknown').describe(
        'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
      ),
      'is_deleted?': type('boolean').describe(
        'Indicates whether the subscription has been deleted',
      ),
      'archived_at?': type('number.integer').describe('Timestamp'),
      'created_at?': type('number.integer').describe('Timestamp'),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'assigned_user_id?': type('string').describe(
        'The hashed id of the user the subscription is assigned to; empty if none',
      ),
      'company_id?': type('string').describe(
        'The hashed id of the company the subscription belongs to',
      ),
      'group_id?': type('string').describe(
        'The hashed id of the group settings applied to clients who subscribe',
      ),
      'name?': type('string').describe('The name of the subscription, shown in the billing portal'),
      'optional_product_ids?': type('string').describe(
        'A comma separated list of the hashed ids of optional one-off products',
      ),
      'optional_recurring_product_ids?': type('string').describe(
        'A comma separated list of the hashed ids of optional recurring products',
      ),
      'plan_map?': type('string').describe('Deprecated, always an empty string'),
      'price?': type('number').describe(
        'The price charged in the billing portal when no promo code is applied',
      ),
      'product_ids?': type('string').describe(
        'A comma separated list of the hashed ids of one-off products',
      ),
      'promo_price?': type('number').describe(
        'The price charged in the billing portal once the promo_code is entered',
      ),
      'purchase_page?': type('string').describe(
        'The client portal URL to purchase the subscription',
      ),
      'recurring_product_ids?': type('string').describe(
        'A comma separated list of the hashed ids of recurring products',
      ),
      'registration_required?': type('boolean').describe(
        'Whether clients have to register before purchasing',
      ),
      'remaining_cycles?': type('number.integer').describe(
        'The number of billing cycles, -1 for endless',
      ),
      'steps?': type('string').describe(
        'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
      ),
      'use_inventory_management?': type('boolean').describe(
        'Whether the billing portal checks product stock and blocks products that are out of stock',
      ),
    }),
  )
  .output(type({ 'data?': SubscriptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/subscriptions/{id}',
    tags: ['subscriptions'],
    summary: 'Deletes a subscriptions',
    description: 'Handles the deletion of an subscriptions by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': SubscriptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubscriptionsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/subscriptions/{id}/edit',
    tags: ['subscriptions'],
    summary: 'Shows an subscriptions for editting',
    description: 'Displays an subscriptions by id',
    successDescription: 'Returns the invoice object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': SubscriptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions/bulk',
    tags: ['subscriptions'],
    summary: 'Performs bulk actions on an array of subscriptions',
    successDescription: 'The Subscription response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(SubscriptionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Scheduler = os
  .route({
    method: 'GET',
    path: '/api/v1/scheduler',
    tags: ['scheduler'],
    summary: 'Get scheduler status',
    description: 'Returns the task scheduler status and job list',
    successDescription: 'Scheduler status response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SupportMessagesSend = os
  .route({
    method: 'POST',
    path: '/api/v1/support/messages/send',
    tags: ['support'],
    summary: 'Sends a support message to Invoice Ninja team',
    description: 'Allows a user to send a support message to the Invoice Ninja Team',
    successDescription: 'Success',
  })
  .input(type({ 'message?': type('string').describe('The support message') }))
  .output(type(type('string').describe('Server response')).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemLogs = os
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
    type({
      'include?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(SystemLogSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SystemLogsId = os
  .route({
    method: 'GET',
    path: '/api/v1/system_logs/{id}',
    tags: ['system_logs'],
    summary: 'Shows a system_logs',
    description: 'Displays a system_logs by id',
    successDescription: 'Returns the system_logs object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(SystemLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaskSchedulers = os
  .route({
    method: 'GET',
    path: '/api/v1/task_schedulers',
    tags: ['task_schedulers'],
    summary: 'Task Scheduler Index',
    description: 'Get all schedulers with associated jobs',
    successDescription: 'success',
  })
  .output(type({ 'data?': type(TaskSchedulerSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TaskSchedulers = os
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
  .output(type({ 'data?': TaskSchedulerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaskSchedulersCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/task_schedulers/create',
    tags: ['task_schedulers'],
    summary: 'Gets a new blank scheduler object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank scheduler object',
  })
  .input(
    type({
      'include?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': TaskSchedulerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaskSchedulersId = os
  .route({
    method: 'GET',
    path: '/api/v1/task_schedulers/{id}',
    tags: ['task_schedulers'],
    summary: 'Show given scheduler',
    description: 'Get scheduler with associated job',
    successDescription: 'success',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TaskSchedulerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TaskSchedulersId = os
  .route({
    method: 'PUT',
    path: '/api/v1/task_schedulers/{id}',
    tags: ['task_schedulers'],
    summary: 'Update task scheduler ',
    description: 'Update task scheduler',
    successDescription: 'success',
  })
  .input(
    type({
      id: type('string'),
      'paused?': type('boolean').describe('The scheduler paused state'),
      'repeat_every?': type('string').describe('Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)'),
      'start_from?': type('number.integer').describe(
        'Timestamp when we should start the scheduler, default is today',
      ),
      'job?': type('string').describe('Job, we can find list of available jobs in Scheduler model'),
      'date_range?': type('string').describe(
        'The string representation of the date range of data to be returned',
      ),
      'date_key?': type('string').describe('The date column to search between.'),
      'start_date?': type('string').describe('The start date to search between'),
      'end_date?': type('string').describe('The end date to search between'),
      'report_keys?': type(type('string').describe('Array of Keys to export')).array(),
    }),
  )
  .output(type({ 'data?': TaskSchedulerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TaskSchedulersId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/task_schedulers/{id}',
    tags: ['task_schedulers'],
    summary: 'Destroy Task Scheduler',
    description: 'Destroy task scheduler and its associated job',
    successDescription: 'success',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TaskSchedulerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaskSchedulersIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/task_schedulers/{id}/edit',
    tags: ['task_schedulers'],
    summary: 'Shows a task scheduler for editing',
    description: 'Get scheduler with associated job',
    successDescription: 'success',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TaskSchedulerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TaskSchedulersBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/task_schedulers/bulk',
    tags: ['task_schedulers'],
    summary: 'Performs bulk actions on an array of task_schedulers',
    successDescription: 'The TaskSchedule response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(TaskSchedulerSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaskStatuses = os
  .route({
    method: 'GET',
    path: '/api/v1/task_statuses',
    tags: ['task_status'],
    summary: 'Gets a list of task statuses',
    description: 'Lists task statuses',
    successDescription: 'A list of task statuses',
  })
  .input(
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(TaskStatusSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TaskStatuses = os
  .route({
    method: 'POST',
    path: '/api/v1/task_statuses',
    tags: ['task_status'],
    summary: 'Adds a TaskStatus',
    description: 'Adds a TaskStatusto the system',
    successDescription: 'Returns the saved TaskStatus object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The task status hashed id'),
      'name?': type('string').describe('The task status name'),
      'color?': type('string').describe('The task status color - hex value'),
      'created_at?': type('number.integer').describe('Timestamp'),
      'is_deleted?': type('boolean').describe(
        'A boolean flag determining if the task status has been deleted',
      ),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'archived_at?': type('number.integer').describe('Timestamp'),
      'status_order?': type('number.integer | null').describe(
        'The sort order of the status, null when the statuses have not been sorted',
      ),
    }),
  )
  .output(type({ 'data?': TaskStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaskStatusesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/task_statuses/create',
    tags: ['task_status'],
    summary: 'Gets a new blank TaskStatus object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank TaskStatus object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': TaskStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaskStatusesId = os
  .route({
    method: 'GET',
    path: '/api/v1/task_statuses/{id}',
    tags: ['task_status'],
    summary: 'Shows a TaskStatus Term',
    description: 'Displays an TaskStatusby id',
    successDescription: 'Returns the TaskStatusobject',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': TaskStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TaskStatusesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/task_statuses/{id}',
    tags: ['task_status'],
    summary: 'Updates a TaskStatus Term',
    description: 'Handles the updating of an TaskStatus Termby id',
    successDescription: 'Returns the TaskStatusobject',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'name?': type('string').describe('The task status name'),
      'color?': type('string').describe('The task status color - hex value'),
      'created_at?': type('number.integer').describe('Timestamp'),
      'is_deleted?': type('boolean').describe(
        'A boolean flag determining if the task status has been deleted',
      ),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'archived_at?': type('number.integer').describe('Timestamp'),
      'status_order?': type('number.integer | null').describe(
        'The sort order of the status, null when the statuses have not been sorted',
      ),
    }),
  )
  .output(type({ 'data?': TaskStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TaskStatusesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/task_statuses/{id}',
    tags: ['task_status'],
    summary: 'Deletes a TaskStatus Term',
    description: 'Handles the deletion of an TaskStatus by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': TaskStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaskStatusesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/task_statuses/{id}/edit',
    tags: ['task_status'],
    summary: 'Shows an TaskStatusfor editting',
    description: 'Displays an TaskStatusby id',
    successDescription: 'Returns the TaskStatus object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': TaskStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TaskStatusesBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/task_statuses/bulk',
    tags: ['task_status'],
    summary: 'Performs bulk actions on an array of task statuses',
    successDescription: 'The TaskStatus Terms response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(TaskStatusSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaxRates = os
  .route({
    method: 'GET',
    path: '/api/v1/tax_rates',
    tags: ['tax_rates'],
    summary: 'Gets a list of tax_rates',
    description: 'Lists tax rates',
    successDescription: 'A list of tax_rates',
  })
  .input(
    type({
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(TaxRateSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TaxRates = os
  .route({
    method: 'POST',
    path: '/api/v1/tax_rates',
    tags: ['tax_rates'],
    summary: 'Adds a tax rate',
    description: 'Adds a tax rate to the company. Administrator only.',
    successDescription: 'Returns the TaxRate object',
  })
  .input(TaxRateRequestSchema)
  .output(type({ 'data?': TaxRateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaxRatesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/tax_rates/create',
    tags: ['tax_rates'],
    summary: 'Gets a new blank Tax Rate object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank Tax Rate object',
  })
  .output(type({ 'data?': TaxRateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaxRatesId = os
  .route({
    method: 'GET',
    path: '/api/v1/tax_rates/{id}',
    tags: ['tax_rates'],
    summary: 'Shows a Tax Rate',
    description: 'Displays an TaxRate by id',
    successDescription: 'Returns the Tax Rate object',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TaxRateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TaxRatesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/tax_rates/{id}',
    tags: ['tax_rates'],
    summary: 'Updates a tax rate',
    description: 'Handles the updating of a tax rate by id',
    successDescription: 'Returns the TaxRate object',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string').describe('The tax name'),
      'rate?': type('number').describe('The tax rate'),
      'is_deleted?': type('boolean').describe(
        'Boolean flag determining if the tax has been deleted',
      ),
      'archived_at?': type('number.integer').describe(
        'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'created_at?': type('number.integer').describe(
        'When the tax rate was created, as a Unix timestamp in seconds',
      ),
      'updated_at?': type('number.integer').describe(
        'When the tax rate was last changed, as a Unix timestamp in seconds',
      ),
    }),
  )
  .output(type({ 'data?': TaxRateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TaxRatesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tax_rates/{id}',
    tags: ['tax_rates'],
    summary: 'Deletes a TaxRate',
    description: 'Handles the deletion of an TaxRate by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TaxRateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TaxRatesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/tax_rates/{id}/edit',
    tags: ['tax_rates'],
    summary: 'Shows a Tax Rate for editting',
    description: 'Displays a Tax Rate by id',
    successDescription: 'Returns the Tax Rate object',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TaxRateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TaxRatesBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/tax_rates/bulk',
    tags: ['tax_rates'],
    summary: 'Performs bulk actions on an array of TaxRates',
    successDescription: 'The TaxRate List response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(TaxRateSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Templates = os
  .route({
    method: 'POST',
    path: '/api/v1/templates',
    tags: ['templates'],
    summary: 'Returns a entity template with the template variables replaced with the Entities',
    description: 'Returns a entity template with the template variables replaced with the Entities',
    successDescription: 'The template response',
  })
  .input(
    type({
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subject?': type('string').describe('The email template subject'),
      'body?': type('string').describe('The email template body'),
    }),
  )
  .output(
    type({
      'subject?': 'string',
      'body?': 'string',
      'wrapper?': 'string',
      'raw_body?': 'string',
      'raw_subject?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TemplatesPreviewHash = os
  .route({
    method: 'POST',
    path: '/api/v1/templates/preview/{hash}',
    tags: ['templates'],
    summary: 'Preview template by hash',
    description: 'Returns a template preview for the given hash',
    successDescription: 'Template preview response',
  })
  .input(type({ hash: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Search = os
  .route({
    method: 'POST',
    path: '/api/v1/search',
    tags: ['search'],
    summary: 'Search',
    description: 'Performs a search across entities',
    successDescription: 'Search results',
  })
  .input(type({}))
  .output(
    type({
      'clients?': type(
        type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
      ).array(),
      'client_contacts?': type(
        type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
      ).array(),
      'invoices?': type(
        type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
      ).array(),
      'projects?': type(
        type({ 'name?': 'string', 'type?': 'string', 'id?': 'string', 'path?': 'string' }),
      ).array(),
      'settings?': type(
        type({
          'name?': 'string',
          'heading?': 'string',
          'type?': 'string',
          'id?': 'string',
          'path?': 'string',
          'keywords?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Tokens = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(CompanyTokenSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Tokens = os
  .route({
    method: 'POST',
    path: '/api/v1/tokens',
    tags: ['tokens'],
    summary: 'Adds a token',
    description: 'Adds an token to a company',
    successDescription: 'Returns the saved token object',
  })
  .input(
    type({
      'include?': type('string'),
      'name?': type('string').describe('The token name'),
      'token?': type('string').describe('The token value'),
      'is_system?': type('boolean').describe(
        'Determines whether the token is created by the system rather than a user',
      ),
      'archived_at?': type('number.integer').describe(
        'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'created_at?': type('number.integer').describe(
        'When the API token was created, as a Unix timestamp in seconds',
      ),
      'id?': type('string').describe('The company token hashed id'),
      'is_deleted?': type('boolean').describe('Whether the company token has been deleted'),
      'updated_at?': type('number.integer').describe(
        'When the API token was last changed, as a Unix timestamp in seconds',
      ),
      'user_id?': type('string').describe('The hashed id of the user the token belongs to'),
    }),
  )
  .output(type({ 'data?': CompanyTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TokensId = os
  .route({
    method: 'GET',
    path: '/api/v1/tokens/{id}',
    tags: ['tokens'],
    summary: 'Shows a token',
    description: 'Displays a token by id',
    successDescription: 'Returns the token object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanyTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TokensId = os
  .route({
    method: 'PUT',
    path: '/api/v1/tokens/{id}',
    tags: ['tokens'],
    summary: 'Updates a token',
    description: 'Handles the updating of a token by id',
    successDescription: 'Returns the token object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'name?': type('string').describe('The token name'),
      'token?': type('string').describe('The token value'),
      'is_system?': type('boolean').describe(
        'Determines whether the token is created by the system rather than a user',
      ),
      'archived_at?': type('number.integer').describe(
        'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'created_at?': type('number.integer').describe(
        'When the API token was created, as a Unix timestamp in seconds',
      ),
      'is_deleted?': type('boolean').describe('Whether the company token has been deleted'),
      'updated_at?': type('number.integer').describe(
        'When the API token was last changed, as a Unix timestamp in seconds',
      ),
      'user_id?': type('string').describe('The hashed id of the user the token belongs to'),
    }),
  )
  .output(type({ 'data?': CompanyTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TokensId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tokens/{id}',
    tags: ['tokens'],
    summary: 'Deletes a token',
    description: 'Handles the deletion of a token by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanyTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TokensIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/tokens/{id}/edit',
    tags: ['tokens'],
    summary: 'Shows a token for editting',
    description: 'Displays a token by id',
    successDescription: 'Returns the token object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CompanyTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TokensCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/tokens/create',
    tags: ['tokens'],
    summary: 'Gets a new blank token object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank token object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': CompanyTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TokensBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/tokens/bulk',
    tags: ['tokens'],
    summary: 'Performs bulk actions on an array of tokens',
    successDescription: 'The Token response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(CompanyTokenSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Users = os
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
    type({
      'include?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(UserSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Users = os
  .route({
    method: 'POST',
    path: '/api/v1/users',
    tags: ['users'],
    summary: 'Adds a User',
    description: 'Adds an User to the system',
    successDescription: 'Returns the saved User object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/users/create',
    tags: ['users'],
    summary: 'Gets a new blank User object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank User object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersId = os
  .route({
    method: 'GET',
    path: '/api/v1/users/{id}',
    tags: ['users'],
    summary: 'Shows an User',
    description: 'Displays an User by id',
    successDescription: 'Returns the User object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1UsersId = os
  .route({
    method: 'PUT',
    path: '/api/v1/users/{id}',
    tags: ['users'],
    summary: 'Updates an User',
    description: 'Handles the updating of an User by id',
    successDescription: 'Returns the User object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/users/bulk',
    tags: ['users'],
    summary: 'Performs bulk actions on an array of users',
    successDescription: 'The User response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(UserSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersUserDetachFromCompany = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/{user}/detach_from_company',
    tags: ['users'],
    summary: 'Detach an existing user to a company',
    description: 'Detach an existing user from a company',
    successDescription: 'Success response',
  })
  .input(type({ user: type('string'), 'include?': type('string') }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserInvite = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{user}/invite',
    tags: ['users'],
    summary: 'Reconfirm an existing user to a company',
    description: 'Reconfirm an existing user from a company',
    successDescription: 'Success response',
  })
  .input(type({ user: type('string'), 'include?': type('string') }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UserUserReconfirm = os
  .route({
    method: 'POST',
    path: '/api/v1/user/{user}/reconfirm',
    tags: ['users'],
    summary: 'Reconfirm an existing user to a company',
    description: 'Reconfirm an existing user from a company',
    successDescription: 'Success response',
  })
  .input(type({ user: type('string'), 'include?': type('string') }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Webhooks = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(WebhookSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Webhooks = os
  .route({
    method: 'POST',
    path: '/api/v1/webhooks',
    tags: ['webhooks'],
    summary: 'Adds a Webhook',
    description: 'Adds an Webhook to a company',
    successDescription: 'Returns the saved Webhook object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The subscription hashed id'),
      'event_id?': type('string').describe('The subscription event id'),
      'target_url?': type('string').describe('The api endpoint'),
      'format?': type('string').describe('JSON or UBL'),
      'archived_at?': type('number.integer').describe(
        'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'company_id?': type('string').describe('The hashed id of the company the webhook belongs to'),
      'created_at?': type('number.integer').describe(
        'When the webhook was created, as a Unix timestamp in seconds',
      ),
      'headers?': type(type({ '[string]': 'string' }))
        .or(type('unknown[]').and(type('unknown[] <= 0')))
        .describe(
          'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
        ),
      'is_deleted?': type('boolean').describe('Whether the webhook has been deleted'),
      'rest_method?': type('string').describe(
        'The HTTP method used to call the target URL, post or put',
      ),
      'updated_at?': type('number.integer').describe(
        'When the webhook was last changed, as a Unix timestamp in seconds',
      ),
      'user_id?': type('string').describe('The hashed id of the user who created the webhook'),
    }),
  )
  .output(type({ 'data?': WebhookSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WebhooksId = os
  .route({
    method: 'GET',
    path: '/api/v1/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Shows a Webhook',
    description: 'Displays a Webhook by id',
    successDescription: 'Returns the Webhook object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': WebhookSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1WebhooksId = os
  .route({
    method: 'PUT',
    path: '/api/v1/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Updates a Webhook',
    description: 'Handles the updating of a Webhook by id',
    successDescription: 'Returns the Webhook object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'event_id?': type('string').describe('The subscription event id'),
      'target_url?': type('string').describe('The api endpoint'),
      'format?': type('string').describe('JSON or UBL'),
      'archived_at?': type('number.integer').describe(
        'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
      ),
      'company_id?': type('string').describe('The hashed id of the company the webhook belongs to'),
      'created_at?': type('number.integer').describe(
        'When the webhook was created, as a Unix timestamp in seconds',
      ),
      'headers?': type(type({ '[string]': 'string' }))
        .or(type('unknown[]').and(type('unknown[] <= 0')))
        .describe(
          'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
        ),
      'is_deleted?': type('boolean').describe('Whether the webhook has been deleted'),
      'rest_method?': type('string').describe(
        'The HTTP method used to call the target URL, post or put',
      ),
      'updated_at?': type('number.integer').describe(
        'When the webhook was last changed, as a Unix timestamp in seconds',
      ),
      'user_id?': type('string').describe('The hashed id of the user who created the webhook'),
    }),
  )
  .output(type({ 'data?': WebhookSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1WebhooksId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Deletes a Webhook',
    description: 'Handles the deletion of a Webhook by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': WebhookSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WebhooksIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/webhooks/{id}/edit',
    tags: ['webhooks'],
    summary: 'Shows a Webhook for editting',
    description: 'Displays a Webhook by id',
    successDescription: 'Returns the Webhook object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': WebhookSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WebhooksCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/webhooks/create',
    tags: ['webhooks'],
    summary: 'Gets a new blank Webhook object',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank Webhook object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': WebhookSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WebhooksBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/webhooks/bulk',
    tags: ['webhooks'],
    summary: 'Performs bulk actions on an array of Webhooks',
    successDescription: 'The Webhook User response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(WebhookSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsVendors = os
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
    type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsPurchaseOrders = os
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
    type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsPurchaseOrderItems = os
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
    type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsRecurringInvoiceItems = os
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
    type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsLocations = os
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
    type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReportsClientLocations = os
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
    type({
      'date_range?': 'string',
      'report_keys?': type(type({})).array(),
      'send_email?': 'boolean',
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubscriptionsSteps = os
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
    type({
      'App\\Livewire\\BillingPortal\\Authentication\\Login?': type({
        'id?': 'string',
        'dependencies?': type(type({})).array(),
      }),
      'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin?': type({
        'id?': 'string',
        'dependencies?': type(type({})).array(),
      }),
      'App\\Livewire\\BillingPortal\\Authentication\\Register?': type({
        'id?': 'string',
        'dependencies?': type(type({})).array(),
      }),
      'App\\Livewire\\BillingPortal\\Cart\\Cart?': type({
        'id?': 'string',
        'dependencies?': type(type({})).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RefreshReact = os
  .route({
    method: 'POST',
    path: '/api/v1/refresh_react',
    tags: ['refresh_react'],
    summary: 'Refresh the session for the web app',
    description:
      'Returns the same payload as /api/v1/refresh for the web app, creating a system token for each company where one is missing. Pass current_company=true to return only the current company.',
    successDescription: 'Refresh react',
  })
  .input(type({ 'created_at?': 'number.integer', 'updated_at?': 'number.integer' }))
  .output(type({ 'data?': type(CompanyUserSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LoginPrecheck = os
  .route({
    method: 'POST',
    path: '/api/v1/login/precheck',
    tags: ['login'],
    summary: 'Check the login methods for an email',
    description:
      'Returns the login methods available for an email address (password, and totp when two factor authentication is enabled), and whether an API secret is required. Responses are padded to a minimum duration, so known and unknown email addresses take the same time.',
    successDescription: 'Login precheck',
  })
  .input(type({ 'email?': 'string' }))
  .output(type({ 'methods?': 'string[]', 'secret_required?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CompanyGatewaysCompanyGatewayClone = os
  .route({
    method: 'POST',
    path: '/api/v1/company_gateways/{company_gateway}/clone',
    tags: ['company_gateways'],
    summary: 'Clone a company gateway',
    description:
      'Creates a copy of the company gateway with "(Clone)" and a timestamp appended to its label, and returns the copy.',
    successDescription: 'Clone company gateway',
  })
  .input(type({ company_gateway: type('string') }))
  .output(type({ 'data?': CompanyGatewaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WebhooksWebhookRetry = os
  .route({
    method: 'POST',
    path: '/api/v1/webhooks/{webhook}/retry',
    tags: ['webhooks'],
    summary: 'Resend a webhook',
    description: 'Sends the webhook again for the record given by entity and entity_id.',
    successDescription: 'Retry webhook',
  })
  .input(type({ webhook: type('string'), 'entity?': type('string'), 'entity_id?': type('string') }))
  .output(type({ 'data?': WebhookSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1FiltersEntity = os
  .route({
    method: 'POST',
    path: '/api/v1/filters/{entity}',
    tags: ['filters'],
    summary: 'List bulk actions for an entity',
    description:
      'Returns the bulk actions available for an entity type, such as mark_paid or email for invoices.',
    successDescription: 'Filters',
  })
  .input(type({ entity: type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LivePreview = os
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
    type({
      'entity?': 'string',
      'entity_id?': 'string',
      'client_id?': 'string',
      'line_items?': type(
        type({
          'product_key?': 'string',
          'notes?': 'string',
          'cost?': 'number.integer',
          'quantity?': 'number.integer',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CompaniesCompanyLogo = os
  .route({
    method: 'GET',
    path: '/api/v1/companies/{company}/logo',
    tags: ['companies'],
    summary: 'Company logo',
    description:
      'Returns the logo image of the current company, or the Invoice Ninja logo when none is set.',
    successDescription: 'Company logo',
  })
  .input(type({ company: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsDocumentDownload = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{document}/download',
    tags: ['documents'],
    summary: 'Download a document',
    description: 'Returns the file of the document.',
    successDescription: 'Download document',
  })
  .input(type({ document: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CompanyUsersUser = os
  .route({
    method: 'PUT',
    path: '/api/v1/company_users/{user}',
    tags: ['company_users'],
    summary: 'Update a company user',
    description: 'Updates the company user of a user in the current company and returns it.',
    successDescription: 'Update company user',
  })
  .input(
    type({
      user: type('string'),
      'company_user?': type({ 'notifications?': type({ 'email?': 'string[]' }) }),
    }),
  )
  .output(type({ 'data?': CompanyUserRefSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CompanyUsersUserFlutterSettings = os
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
    type({ user: type('string'), 'include?': type('string'), flutter_settings: type('unknown') }),
  )
  .output(type({ 'data?': UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Credits = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(CreditSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Credits = os
  .route({
    method: 'POST',
    path: '/api/v1/credits',
    tags: ['credits'],
    summary: 'Create credit',
    description: 'Adds an credit to the system',
    successDescription: 'Returns the saved credit object',
  })
  .input(
    type({
      'include?': type('string'),
      'user_id?': type('string').describe('The user hashed id'),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      client_id: type('string').describe('The client hashed id'),
      'number?': type('string').describe(
        'The credit number - is a unique alpha numeric number per credit per company',
      ),
      'po_number?': type('string').describe('The purchase order associated with this credit'),
      'terms?': type('string').describe('The credit terms'),
      'public_notes?': type('string').describe('The public notes of the credit'),
      'private_notes?': type('string').describe('The private notes of the credit'),
      'footer?': type('string').describe('The credit footer notes'),
      'custom_value1?': type('string').describe('A custom field value'),
      'custom_value2?': type('string').describe('A custom field value'),
      'custom_value3?': type('string').describe('A custom field value'),
      'custom_value4?': type('string').describe('A custom field value'),
      'tax_name1?': type('string').describe('The tax name'),
      'tax_name2?': type('string').describe('The tax name'),
      'tax_rate1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_rate2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_name3?': type('string').describe('The tax name'),
      'tax_rate3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'line_items?': type(InvoiceItemSchema)
        .array()
        .describe('An array of objects which define the line items of the credit'),
      'invitations?': type(CreditInvitationRequestSchema)
        .array()
        .describe('An array of objects which define the invitations of the credit'),
      'discount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The credit discount, can be an amount or a percentage'),
      'partial?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The deposit/partial amount'),
      'is_amount_discount?': type('boolean').describe(
        'Flag determining if the discount is an amount or a percentage',
      ),
      'uses_inclusive_taxes?': type('boolean').describe(
        'Defines the type of taxes used as either inclusive or exclusive',
      ),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The credit Date'),
      'partial_due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The due date for the deposit/partial amount'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The due date of the credit'),
      'custom_surcharge1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('First Custom Surcharge'),
      'custom_surcharge2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Second Custom Surcharge'),
      'custom_surcharge3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Third Custom Surcharge'),
      'custom_surcharge4?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Fourth Custom Surcharge'),
      'custom_surcharge_tax1?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax2?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax3?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax4?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'project_id?': type('string').describe('The project associated with this credit'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': CreditSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CreditsId = os
  .route({
    method: 'GET',
    path: '/api/v1/credits/{id}',
    tags: ['credits'],
    summary: 'Show credit',
    description: 'Displays an credit by id',
    successDescription: 'Returns the credit object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CreditSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CreditsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/credits/{id}',
    tags: ['Credits'],
    summary: 'Update credit',
    description: 'Handles the updating of an Credit by id',
    successDescription: 'Returns the Credit object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'user_id?': type('string').describe('The user hashed id'),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      client_id: type('string').describe('The client hashed id'),
      'number?': type('string').describe(
        'The credit number - is a unique alpha numeric number per credit per company',
      ),
      'po_number?': type('string').describe('The purchase order associated with this credit'),
      'terms?': type('string').describe('The credit terms'),
      'public_notes?': type('string').describe('The public notes of the credit'),
      'private_notes?': type('string').describe('The private notes of the credit'),
      'footer?': type('string').describe('The credit footer notes'),
      'custom_value1?': type('string').describe('A custom field value'),
      'custom_value2?': type('string').describe('A custom field value'),
      'custom_value3?': type('string').describe('A custom field value'),
      'custom_value4?': type('string').describe('A custom field value'),
      'tax_name1?': type('string').describe('The tax name'),
      'tax_name2?': type('string').describe('The tax name'),
      'tax_rate1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_rate2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_name3?': type('string').describe('The tax name'),
      'tax_rate3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'line_items?': type(InvoiceItemSchema)
        .array()
        .describe('An array of objects which define the line items of the credit'),
      'invitations?': type(CreditInvitationRequestSchema)
        .array()
        .describe('An array of objects which define the invitations of the credit'),
      'discount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The credit discount, can be an amount or a percentage'),
      'partial?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The deposit/partial amount'),
      'is_amount_discount?': type('boolean').describe(
        'Flag determining if the discount is an amount or a percentage',
      ),
      'uses_inclusive_taxes?': type('boolean').describe(
        'Defines the type of taxes used as either inclusive or exclusive',
      ),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The credit Date'),
      'partial_due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The due date for the deposit/partial amount'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The due date of the credit'),
      'custom_surcharge1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('First Custom Surcharge'),
      'custom_surcharge2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Second Custom Surcharge'),
      'custom_surcharge3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Third Custom Surcharge'),
      'custom_surcharge4?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Fourth Custom Surcharge'),
      'custom_surcharge_tax1?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax2?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax3?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax4?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'project_id?': type('string').describe('The project associated with this credit'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': CreditSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CreditsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/credits/{id}',
    tags: ['credits'],
    summary: 'Delete credit',
    description: 'Handles the deletion of an credit by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CreditSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CreditsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/credits/{id}/edit',
    tags: ['credits'],
    summary: 'Edit credit',
    description: 'Displays an credit by id',
    successDescription: 'Returns the credit object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CreditSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CreditsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/credits/create',
    tags: ['credits'],
    summary: 'Blank credit',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank credit object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': CreditSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CreditsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/credits/bulk',
    tags: ['credits'],
    summary: 'Bulk credit actions',
    successDescription: 'The Bulk Action response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(CreditSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CreditInvitationKeyDownload = os
  .route({
    method: 'GET',
    path: '/api/v1/credit/{invitation_key}/download',
    tags: ['quotes'],
    summary: 'Download quote PDF',
    description: 'Downloads a specific quote',
    successDescription: 'Returns the credit pdf',
  })
  .input(type({ invitation_key: type('string'), 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CreditsIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/credits/{id}/upload',
    tags: ['credits'],
    summary: 'Upload a credit document',
    description: 'Handles the uploading of a document to a credit',
    successDescription: 'Returns the Credit object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': CreditSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CreditsCreditAction = os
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
    type({
      credit: type('string'),
      action: type(
        "'mark_paid' | 'clone_to_credit' | 'mark_sent' | 'archive' | 'restore' | 'delete' | 'email' | 'send_email' | 'download'",
      ),
    }),
  )
  .output(type({ 'data?': CreditSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsDocument = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{document}',
    tags: ['documents'],
    summary: 'Show document metadata',
    description:
      'Returns a document. Requires view access to the document through its related entity.',
    successDescription: 'Show document',
  })
  .input(type({ document: type('string') }))
  .output(type({ 'data?': DocumentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DocumentsDocument = os
  .route({
    method: 'PUT',
    path: '/api/v1/documents/{document}',
    tags: ['documents'],
    summary: 'Update document metadata',
    description:
      'Updates a document and returns it. Requires edit access to the document. Updates metadata and touches its related entity.',
    successDescription: 'Update document',
  })
  .input(type({ document: type('string'), 'name?': type('string'), 'is_public?': type('boolean') }))
  .output(type({ 'data?': DocumentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DocumentsDocument = os
  .route({
    method: 'DELETE',
    path: '/api/v1/documents/{document}',
    tags: ['documents'],
    summary: 'Delete a document',
    description: 'Deletes a document.',
    successDescription: 'Delete document',
  })
  .input(type({ document: type('string') }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsDocumentEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{document}/edit',
    tags: ['documents'],
    summary: 'Get document metadata for editing',
    description: 'Requires edit access to the document.',
    successDescription: 'Successful response.',
  })
  .input(type({ document: type('string') }))
  .output(type({ 'data?': DocumentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DocumentsBulk = os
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
    type(type({ data: type(DocumentSchema).array(), 'meta?': MetaSchema })).or(
      type({ message: 'string' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Tags = os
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
    type({
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      entity_type: type("'task' | 'project'"),
      'filter?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(type({ 'data?': type(TagSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Tags = os
  .route({
    method: 'POST',
    path: '/api/v1/tags',
    tags: ['tags'],
    summary: 'Create tag',
    description: 'Creates a tag catalog entry for a supported entity type.',
    successDescription: 'Returns the saved tag object',
  })
  .input(TagRequestSchema)
  .output(type({ 'data?': TagSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/tags/create',
    tags: ['tags'],
    summary: 'Blank tag',
    description: 'Returns a blank tag object with default values.',
    successDescription: 'A blank tag object',
  })
  .output(type({ 'data?': TagSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagsId = os
  .route({
    method: 'GET',
    path: '/api/v1/tags/{id}',
    tags: ['tags'],
    summary: 'Show tag',
    description: 'Displays a tag by id.',
    successDescription: 'Returns the tag object',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TagSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TagsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/tags/{id}',
    tags: ['tags'],
    summary: 'Update tag',
    description: 'Updates a tag name or color. `entity_type` is immutable and should not be sent.',
    successDescription: 'Returns the updated tag object',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
      ),
      'color?': type(type('string').and(/^#(?:[0-9a-fA-F]{3}){1,2}$/)).or('null'),
    }),
  )
  .output(type({ 'data?': TagSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TagsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tags/{id}',
    tags: ['tags'],
    summary: 'Delete tag',
    description: 'Soft-deletes a tag catalog entry and cascades its pivot assignments.',
    successDescription: 'Returns the deleted tag object',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TagSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TagsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/tags/{id}/edit',
    tags: ['tags'],
    summary: 'Edit tag',
    description: 'Displays a tag by id for editing.',
    successDescription: 'Returns the tag object',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TagSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TagsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/tags/bulk',
    tags: ['tags'],
    summary: 'Bulk tag actions',
    description: 'Archives, restores, or deletes multiple tags.',
    successDescription: 'Returns the affected tag objects',
  })
  .input(
    type({
      action: type("'archive' | 'restore' | 'delete'"),
      ids: type('string[]').describe('Array of hashed tag IDs to action'),
    }),
  )
  .output(type({ 'data?': type(TagSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Locations = os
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
    type({
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': type('string'),
    }),
  )
  .output(type({ 'data?': type(LocationSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Locations = os
  .route({
    method: 'POST',
    path: '/api/v1/locations',
    tags: ['locations'],
    summary: 'Create location',
    description: '##  POST /api/v1/locations\n\nAdds a location to a company\n',
    successDescription: 'Returns the saved location object',
  })
  .input(
    type({
      'index?': type('string'),
      'name?': type('string').describe('The location name'),
      'address1?': type('string').describe('The first line of the address'),
      'address2?': type('string').describe('The second line of the address'),
      'city?': type('string').describe('The city name'),
      'state?': type('string').describe('The state or region'),
      'postal_code?': type('string').describe('The postal or zip code'),
      'country_id?': type('string').describe('The ID of the associated country'),
      'custom_value1?': type('string | null').describe('Custom field value 1'),
      'custom_value2?': type('string | null').describe('Custom field value 2'),
      'custom_value3?': type('string | null').describe('Custom field value 3'),
      'custom_value4?': type('string | null').describe('Custom field value 4'),
      'is_shipping_location?': type('boolean').describe('Indicates if this is a shipping location'),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      'client_id?': type('string').describe('The client hashed id'),
      'vendor_id?': type('string').describe('The vendor hashed id'),
    }),
  )
  .output(type({ 'data?': LocationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LocationsId = os
  .route({
    method: 'GET',
    path: '/api/v1/locations/{id}',
    tags: ['locations'],
    summary: 'Show location',
    description: '##  GET /api/v1/locations/{id}\n\nDisplays a location by id\n',
    successDescription: 'Returns the location object',
  })
  .input(type({ id: type('string'), 'index?': type('string') }))
  .output(type({ 'data?': LocationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1LocationsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/locations/{id}',
    tags: ['locations'],
    summary: 'Update location',
    description: '##  PUT /api/v1/locations/{id}\n\nHandles the updating of a location by id\n',
    successDescription: 'Returns the location object',
  })
  .input(
    type({
      id: type('string'),
      'index?': type('string'),
      'name?': type('string').describe('The location name'),
      'address1?': type('string').describe('The first line of the address'),
      'address2?': type('string').describe('The second line of the address'),
      'city?': type('string').describe('The city name'),
      'state?': type('string').describe('The state or region'),
      'postal_code?': type('string').describe('The postal or zip code'),
      'country_id?': type('string').describe('The ID of the associated country'),
      'custom_value1?': type('string | null').describe('Custom field value 1'),
      'custom_value2?': type('string | null').describe('Custom field value 2'),
      'custom_value3?': type('string | null').describe('Custom field value 3'),
      'custom_value4?': type('string | null').describe('Custom field value 4'),
      'is_shipping_location?': type('boolean').describe('Indicates if this is a shipping location'),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      'client_id?': type('string').describe('The client hashed id'),
      'vendor_id?': type('string').describe('The vendor hashed id'),
    }),
  )
  .output(type({ 'data?': LocationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1LocationsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/locations/{id}',
    tags: ['locations'],
    summary: 'Delete location',
    description: '##  DELETE /api/v1/locations/{id}\n\nHandles the deletion of a location by id\n',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': LocationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LocationsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/locations/{id}/edit',
    tags: ['locations'],
    summary: 'Edit location',
    description:
      '##  GET /api/v1/locations/{id}/edit\n\nDisplays a location by id for editing. Requires edit access to the location.\n',
    successDescription: 'Returns the location object',
  })
  .input(type({ id: type('string'), 'index?': type('string') }))
  .output(type({ 'data?': LocationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1LocationsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/locations/create',
    tags: ['locations'],
    summary: 'Blank Location',
    description: '##  GET /api/v1/locations/create\n\nReturns a blank object with default values\n',
    successDescription: 'A blank location object',
  })
  .input(type({ 'index?': type('string') }))
  .output(type({ 'data?': LocationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1LocationsBulk = os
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
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(LocationSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringInvoices = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'client_id?': type('string'),
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': type('string'),
      'vendor_id?': type('string'),
      'filter?': type('string'),
      'client_status?': type('string'),
      'number?': type('string'),
      'product_key?': type('string'),
      'next_send_between?': type('string'),
      'frequency_id?': type('string'),
    }),
  )
  .output(type({ 'data?': type(RecurringInvoiceSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RecurringInvoices = os
  .route({
    method: 'POST',
    path: '/api/v1/recurring_invoices',
    tags: ['Recurring Invoices'],
    summary: 'Create recurring invoice',
    description: '## POST /api/v1/recurring_invoices\n\nAdds a Recurring Invoice to the system\n',
    successDescription: 'Returns the saved RecurringInvoice object',
  })
  .input(
    type({
      'include?': type('string'),
      client_id: type('string').describe('The hashed ID of the client'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Recurring invoice date'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Due date for the recurring invoice'),
      frequency_id: type('string').describe('Frequency ID for recurring invoice'),
      'remaining_cycles?': type('string').describe('Number of remaining cycles'),
      'private_notes?': type('string').describe('Private notes for the recurring invoice'),
      'public_notes?': type('string').describe('Public notes for the recurring invoice'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'line_items?': type(InvoiceItemSchema)
        .array()
        .describe('An array of objects which define the line items of the invoice'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': RecurringInvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringInvoicesId = os
  .route({
    method: 'GET',
    path: '/api/v1/recurring_invoices/{id}',
    tags: ['Recurring Invoices'],
    summary: 'Show recurring invoice',
    description: 'Displays an RecurringInvoice by id',
    successDescription: 'Returns the RecurringInvoice object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringInvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1RecurringInvoicesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/recurring_invoices/{id}',
    tags: ['Recurring Invoices'],
    summary: 'Update recurring invoice',
    description: 'Handles the updating of an RecurringInvoice by id',
    successDescription: 'Returns the RecurringInvoice object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      client_id: type('string').describe('The hashed ID of the client'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Recurring invoice date'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Due date for the recurring invoice'),
      frequency_id: type('string').describe('Frequency ID for recurring invoice'),
      'remaining_cycles?': type('string').describe('Number of remaining cycles'),
      'private_notes?': type('string').describe('Private notes for the recurring invoice'),
      'public_notes?': type('string').describe('Public notes for the recurring invoice'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'line_items?': type(InvoiceItemSchema)
        .array()
        .describe('An array of objects which define the line items of the invoice'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': RecurringInvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RecurringInvoicesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/recurring_invoices/{id}',
    tags: ['Recurring Invoices'],
    summary: 'Delete recurring invoice',
    description: 'Handles the deletion of an RecurringInvoice by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringInvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringInvoicesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/recurring_invoices/{id}/edit',
    tags: ['Recurring Invoices'],
    summary: 'Edit recurring invoice',
    description: 'Displays an RecurringInvoice by id',
    successDescription: 'Returns the RecurringInvoice object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringInvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RecurringInvoicesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/recurring_invoices/create',
    tags: ['Recurring Invoices'],
    summary: 'Blank recurring invoice',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank RecurringInvoice object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': RecurringInvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RecurringInvoicesBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/recurring_invoices/bulk',
    tags: ['Recurring Invoices'],
    summary: 'Bulk recurring invoice actions',
    description: 'There are multiple actions that are available including:\n',
    successDescription: 'The RecurringInvoice response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe(
        'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
      ),
      'ids?': type(
        type('string').describe(
          "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
        ),
      ).array(),
    }),
  )
  .output(type({ 'data?': type(RecurringInvoiceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RecurringInvoicesIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/recurring_invoices/{id}/upload',
    tags: ['Recurring Invoices'],
    summary: 'Add recurring invoice document',
    description: 'Handles the uploading of a document to a recurring_invoice',
    successDescription: 'Returns the RecurringInvoice object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': RecurringInvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Tasks = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(TaskSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Tasks = os
  .route({
    method: 'POST',
    path: '/api/v1/tasks',
    tags: ['tasks'],
    summary: 'Create task',
    description: 'Adds an task to a company',
    successDescription: 'Returns the saved task object',
  })
  .input(
    type({
      'include?': type('string'),
      description: type('string').describe('Task description'),
      'client_id?': type('string').describe('The hashed ID of the client'),
      'project_id?': type('string').describe('The hashed ID of the project'),
      'time_log?': type('string').describe('Time logged for the task'),
      'status_id?': type('number.integer').describe('Status ID of the task'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'is_deleted?': type('boolean').describe('Whether the task is deleted'),
      'archived_at?': type('number.integer').describe('Timestamp when task was archived'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Due date for the task'),
      'estimated_duration?': type('number.integer').describe(
        'Estimated duration for the task in seconds',
      ),
      'priority?': type('number.integer').describe('Priority level of the task'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': TaskSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TasksId = os
  .route({
    method: 'GET',
    path: '/api/v1/tasks/{id}',
    tags: ['tasks'],
    summary: 'Show task',
    description: 'Displays a task by id',
    successDescription: 'Returns the task object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': TaskSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TasksId = os
  .route({
    method: 'PUT',
    path: '/api/v1/tasks/{id}',
    tags: ['tasks'],
    summary: 'Update task',
    description: 'Handles the updating of a task by id',
    successDescription: 'Returns the task object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      description: type('string').describe('Task description'),
      'client_id?': type('string').describe('The hashed ID of the client'),
      'project_id?': type('string').describe('The hashed ID of the project'),
      'time_log?': type('string').describe('Time logged for the task'),
      'status_id?': type('number.integer').describe('Status ID of the task'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'is_deleted?': type('boolean').describe('Whether the task is deleted'),
      'archived_at?': type('number.integer').describe('Timestamp when task was archived'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Due date for the task'),
      'estimated_duration?': type('number.integer').describe(
        'Estimated duration for the task in seconds',
      ),
      'priority?': type('number.integer').describe('Priority level of the task'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': TaskSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1TasksId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/tasks/{id}',
    tags: ['tasks'],
    summary: 'Delete task',
    description: 'Handles the deletion of a task by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': TaskSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TasksIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/tasks/{id}/edit',
    tags: ['tasks'],
    summary: 'Edit task',
    description: 'Displays a task by id',
    successDescription: 'Returns the client object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': TaskSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TasksCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/tasks/create',
    tags: ['tasks'],
    summary: 'Blank task',
    description: 'Returns a blank task with default values',
    successDescription: 'A blank task object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': TaskSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TasksBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/tasks/bulk',
    tags: ['tasks'],
    summary: 'Bulk task actions',
    successDescription: 'The Task User response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(TaskSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TasksIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/tasks/{id}/upload',
    tags: ['tasks'],
    summary: 'Uploads a task document',
    description: 'Handles the uploading of a document to a task',
    successDescription: 'Returns the Task object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': TaskSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TasksSort = os
  .route({
    method: 'POST',
    path: '/api/v1/tasks/sort',
    tags: ['tasks'],
    summary: 'Sort tasks on KanBan',
    description: 'Sorts tasks after drag and drop on the KanBan.',
    successDescription: 'Returns an Ok, 200 HTTP status',
  })
  .input(
    type({
      'include?': type('string'),
      'status_ids?': type('string[]').describe(
        'Hashed task status ids in their new order; each status gets its position as status_order',
      ),
      task_ids: type({ '[string]': 'string[]' }).describe(
        'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
      ),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DesignsSetDefault = os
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
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Quotes = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('string'),
      'client_id?': type('string'),
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': type('string'),
      'vendor_id?': type('string'),
      'filter?': type('string'),
      'client_status?': type('string'),
      'number?': type('string'),
    }),
  )
  .output(type({ 'data?': type(QuoteSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Quotes = os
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
    type({
      'include?': type('string'),
      client_id: type('string').describe('The hashed ID of the client'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Quote date'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Due date for the quote'),
      'private_notes?': type('string').describe('Private notes for the quote'),
      'public_notes?': type('string').describe('Public notes for the quote'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'line_items?': type(InvoiceItemSchema)
        .array()
        .describe('An array of objects which define the line items of the quote'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': QuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QuotesId = os
  .route({
    method: 'GET',
    path: '/api/v1/quotes/{id}',
    tags: ['quotes'],
    summary: 'Show quote',
    description: '## GET /api/v1/quotes/{id}\n\nDisplays an Quote by id\n',
    successDescription: 'Returns the Quote object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': QuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1QuotesId = os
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
    type({
      id: type('string'),
      'include?': type('string'),
      client_id: type('string').describe('The hashed ID of the client'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Quote date'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Due date for the quote'),
      'private_notes?': type('string').describe('Private notes for the quote'),
      'public_notes?': type('string').describe('Public notes for the quote'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'line_items?': type(InvoiceItemSchema)
        .array()
        .describe('An array of objects which define the line items of the quote'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': QuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1QuotesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/quotes/{id}',
    tags: ['quotes'],
    summary: 'Delete quote',
    description: '## DELETE /api/v1/quotes/{id}\n\nHandles the deletion of an Quote by id.\n',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': QuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QuotesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/quotes/{id}/edit',
    tags: ['quotes'],
    summary: 'Edit quote',
    description: '## GET /api/v1/quotes/{id}/edit\n\nDisplays an Quote by id for editting\n',
    successDescription: 'Returns the Quote object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': QuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QuotesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/quotes/create',
    tags: ['quotes'],
    summary: 'Blank quote',
    description: '## GET /api/v1/quotes/create\n\nReturns a blank object with default values\n',
    successDescription: 'A blank Quote object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': QuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1QuotesBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/quotes/bulk',
    tags: ['quotes'],
    summary: 'Bulk quote actions',
    description: '## POST /api/v1/quotes/bulk\n\nPerforms bulk actions on an array of quotes\n',
    successDescription: 'The Quote response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe(
        'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
      ),
      'ids?': type(
        type('string').describe(
          "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
        ),
      ).array(),
    }),
  )
  .output(type({ 'data?': type(QuoteSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QuotesIdAction = os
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
  .input(type({ id: type('string'), action: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': QuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1QuoteInvitationKeyDownload = os
  .route({
    method: 'GET',
    path: '/api/v1/quote/{invitation_key}/download',
    tags: ['quotes'],
    summary: 'Download quote PDF',
    description: 'Downloads a specific quote',
    successDescription: 'Returns the quote pdf',
  })
  .input(type({ invitation_key: type('string'), 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1QuotesIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/quotes/{id}/upload',
    tags: ['quotes'],
    summary: 'Upload a quote document',
    description: 'Handles the uploading of a document to a quote',
    successDescription: 'Returns the Quote object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': QuoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Invoices = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('string'),
      'client_id?': type('string'),
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': type('string'),
      'vendor_id?': type('string'),
      'client_status?': type('string'),
      'number?': type('string'),
      'filter?': type('string'),
      'without_deleted_clients?': type('string'),
      'overdue?': type('string'),
      'payable?': type('string'),
      'private_notes?': type('string'),
      'date?': type('string'),
      'date_range?': type('string'),
      'status_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(InvoiceSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Invoices = os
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
    type({
      'include?': type('string'),
      'user_id?': type('string').describe('The user hashed id'),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      client_id: type('string').describe('The client hashed id'),
      'location_id?': type('string').describe(
        'The location id of the client this request related to',
      ),
      'number?': type('string').describe(
        'The invoice number - is a unique alpha numeric number per invoice per company',
      ),
      'po_number?': type('string').describe('The purchase order associated with this invoice'),
      'terms?': type('string').describe('The invoice terms'),
      'public_notes?': type('string').describe('The public notes of the invoice'),
      'private_notes?': type('string').describe('The private notes of the invoice'),
      'footer?': type('string').describe('The invoice footer notes'),
      'custom_value1?': type('string').describe('A custom field value'),
      'custom_value2?': type('string').describe('A custom field value'),
      'custom_value3?': type('string').describe('A custom field value'),
      'custom_value4?': type('string').describe('A custom field value'),
      'tax_name1?': type('string').describe('The tax name'),
      'tax_name2?': type('string').describe('The tax name'),
      'tax_rate1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_rate2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_name3?': type('string').describe('The tax name'),
      'tax_rate3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'line_items?': type(InvoiceItemSchema)
        .array()
        .describe('An array of objects which define the line items of the invoice'),
      'invitations?': type(InvoiceInvitationRequestSchema)
        .array()
        .describe('An array of objects which define the invitations of the invoice'),
      'discount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The invoice discount, can be an amount or a percentage'),
      'partial?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The deposit/partial amount'),
      'is_amount_discount?': type('boolean').describe(
        'Flag determining if the discount is an amount or a percentage',
      ),
      'uses_inclusive_taxes?': type('boolean').describe(
        'Defines the type of taxes used as either inclusive or exclusive',
      ),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The Invoice Date'),
      'partial_due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The due date for the deposit/partial amount'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The due date of the invoice'),
      'custom_surcharge1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('First Custom Surcharge'),
      'custom_surcharge2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Second Custom Surcharge'),
      'custom_surcharge3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Third Custom Surcharge'),
      'custom_surcharge4?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Fourth Custom Surcharge'),
      'custom_surcharge_tax1?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax2?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax3?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax4?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'project_id?': type('string').describe('The project associated with this invoice'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InvoicesId = os
  .route({
    method: 'GET',
    path: '/api/v1/invoices/{id}',
    tags: ['invoices'],
    summary: 'Show invoice',
    description: '## GET /api/v1/invoices/{id}\n\nDisplays an invoice by id\n',
    successDescription: 'Returns the invoice object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1InvoicesId = os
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
    type({
      id: type('string'),
      'include?': type('string'),
      'user_id?': type('string').describe('The user hashed id'),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      client_id: type('string').describe('The client hashed id'),
      'location_id?': type('string').describe(
        'The location id of the client this request related to',
      ),
      'number?': type('string').describe(
        'The invoice number - is a unique alpha numeric number per invoice per company',
      ),
      'po_number?': type('string').describe('The purchase order associated with this invoice'),
      'terms?': type('string').describe('The invoice terms'),
      'public_notes?': type('string').describe('The public notes of the invoice'),
      'private_notes?': type('string').describe('The private notes of the invoice'),
      'footer?': type('string').describe('The invoice footer notes'),
      'custom_value1?': type('string').describe('A custom field value'),
      'custom_value2?': type('string').describe('A custom field value'),
      'custom_value3?': type('string').describe('A custom field value'),
      'custom_value4?': type('string').describe('A custom field value'),
      'tax_name1?': type('string').describe('The tax name'),
      'tax_name2?': type('string').describe('The tax name'),
      'tax_rate1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_rate2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'tax_name3?': type('string').describe('The tax name'),
      'tax_rate3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The tax rate'),
      'line_items?': type(InvoiceItemSchema)
        .array()
        .describe('An array of objects which define the line items of the invoice'),
      'invitations?': type(InvoiceInvitationRequestSchema)
        .array()
        .describe('An array of objects which define the invitations of the invoice'),
      'discount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The invoice discount, can be an amount or a percentage'),
      'partial?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The deposit/partial amount'),
      'is_amount_discount?': type('boolean').describe(
        'Flag determining if the discount is an amount or a percentage',
      ),
      'uses_inclusive_taxes?': type('boolean').describe(
        'Defines the type of taxes used as either inclusive or exclusive',
      ),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The Invoice Date'),
      'partial_due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The due date for the deposit/partial amount'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The due date of the invoice'),
      'custom_surcharge1?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('First Custom Surcharge'),
      'custom_surcharge2?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Second Custom Surcharge'),
      'custom_surcharge3?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Third Custom Surcharge'),
      'custom_surcharge4?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Fourth Custom Surcharge'),
      'custom_surcharge_tax1?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax2?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax3?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'custom_surcharge_tax4?': type('boolean').describe(
        'Toggles charging taxes on custom surcharge amounts',
      ),
      'project_id?': type('string').describe('The project associated with this invoice'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1InvoicesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/invoices/{id}',
    tags: ['invoices'],
    summary: 'Delete invoice',
    description: '## DELETE /api/v1/invoices/{id}\n\nHandles the deletion of an invoice by id.\n',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InvoicesIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/invoices/{id}/edit',
    tags: ['invoices'],
    summary: 'Edit invoice',
    description: '## GET /api/v1/invoices/{id}/edit\n\nDisplays an invoice by id for editting\n',
    successDescription: 'Returns the invoice object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InvoicesCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/invoices/create',
    tags: ['invoices'],
    summary: 'Blank invoice',
    description: '## GET /api/v1/invoices/create\n\nReturns a blank object with default values\n',
    successDescription: 'A blank invoice object',
  })
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InvoicesBulk = os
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
    type({
      'index?': type('string'),
      'email_type?': type('string').describe(
        'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
      ),
      'action?': type('string').describe(
        'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
      ),
      'ids?': type(
        type('string').describe(
          "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
        ),
      ).array(),
    }),
  )
  .output(type({ 'data?': type(InvoiceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InvoicesIdAction = os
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
  .input(type({ id: type('string'), action: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InvoiceInvitationKeyDownload = os
  .route({
    method: 'GET',
    path: '/api/v1/invoice/{invitation_key}/download',
    tags: ['invoices'],
    summary: 'Download invoice PDF',
    description:
      "## GET /api/v1/invoice/{invitation_key}/download\n\nDownloads the invoice PDF by an invitation key: the key in the link a client contact receives.\nTo download by the invoice's hashed id, use /api/v1/invoices/{id}/download.\n",
    successDescription: 'Returns the invoice pdf',
  })
  .input(type({ invitation_key: type('string'), 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InvoicesIdDownload = os
  .route({
    method: 'GET',
    path: '/api/v1/invoices/{id}/download',
    tags: ['invoices'],
    summary: 'Download invoice PDF by id',
    description:
      "## GET /api/v1/invoices/{id}/download\n\nDownloads the invoice PDF by the invoice's hashed id.\nTo download with the invitation key from a client contact's link instead, use /api/v1/invoice/{invitation_key}/download.\n",
    successDescription: 'Returns the invoice pdf',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InvoicesIdDeliveryNote = os
  .route({
    method: 'GET',
    path: '/api/v1/invoices/{id}/delivery_note',
    tags: ['invoices'],
    summary: 'Download delivery note',
    description:
      '## GET /api/v1/invoices/{id}/delivery_note\n\nDownloads a specific invoice delivery notes\n',
    successDescription: 'Returns the invoice delivery note pdf',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InvoicesIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/invoices/{id}/upload',
    tags: ['invoices'],
    summary: 'Add invoice document',
    description:
      '## POST /api/v1/invoices/{id}/upload\n\nHandles the uploading of a document to a invoice\n',
    successDescription: 'Returns the Invoice object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InvoicesInvoicePaymentSchedule = os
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
    type({
      invoice: type('string'),
      next_run: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'frequency_id?': type('number.integer').describe(
        'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
      ),
      'remaining_cycles?': type('number.integer').describe('Required with frequency_id.'),
      'parameters?': type({
        'auto_bill?': 'boolean',
        'schedule?': type(
          type({
            id: 'number.integer',
            date: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            amount: 'number',
            is_amount: 'boolean',
          }),
        ).array(),
      }),
      'schedule?': type(
        type({
          date: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          amount: 'number',
          is_amount: 'boolean',
        }),
      )
        .array()
        .describe(
          'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
        ),
    }),
  )
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1InvoicesInvoicePaymentSchedule = os
  .route({
    method: 'DELETE',
    path: '/api/v1/invoices/{invoice}/payment_schedule',
    tags: ['invoices'],
    summary: 'Delete an invoice payment schedule',
    description:
      'Requires edit access to the invoice. Deletes its payment scheduler and resets partial payment fields.',
    successDescription: 'Successful response.',
  })
  .input(type({ invoice: type('string') }))
  .output(type({ 'data?': InvoiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1InvoicesUpdateReminders = os
  .route({
    method: 'POST',
    path: '/api/v1/invoices/update_reminders',
    tags: ['invoices'],
    summary: 'Recalculate company invoice reminders',
    description:
      'Queues a job that recalculates the next reminder date of every open invoice of the company. Administrator only. Dispatches the existing reminder update job for the authenticated company.',
    successDescription: 'Update reminders',
  })
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Projects = os
  .route({
    method: 'GET',
    path: '/api/v1/projects',
    tags: ['projects'],
    summary: 'List projects',
    description: 'Lists projects',
    successDescription: 'A list of projects',
  })
  .input(
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(ProjectSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Projects = os
  .route({
    method: 'POST',
    path: '/api/v1/projects',
    tags: ['projects'],
    summary: 'Create project',
    description: 'Adds an project to a company',
    successDescription: 'Returns the saved project object',
  })
  .input(
    type({
      'include?': type('string'),
      name: type('string').describe('Project name'),
      client_id: type('string').describe('The hashed ID of the client'),
      'description?': type('string').describe('Project description'),
      'budgeted_hours?': type('number').describe('Budgeted hours for the project'),
      'task_rate?': type('number').describe('Hourly rate for tasks in this project'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Due date for the project'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'is_deleted?': type('boolean').describe('Whether the project is deleted'),
      'archived_at?': type('number.integer').describe('Timestamp when project was archived'),
      'color?': type('string').describe('Project color for UI display'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': ProjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProjectsId = os
  .route({
    method: 'GET',
    path: '/api/v1/projects/{id}',
    tags: ['projects'],
    summary: 'Show project',
    description: 'Displays a project by id',
    successDescription: 'Returns the expense object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ProjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ProjectsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/projects/{id}',
    tags: ['projects'],
    summary: 'Update project',
    description: 'Handles the updating of a project by id',
    successDescription: 'Returns the project object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      name: type('string').describe('Project name'),
      client_id: type('string').describe('The hashed ID of the client'),
      'description?': type('string').describe('Project description'),
      'budgeted_hours?': type('number').describe('Budgeted hours for the project'),
      'task_rate?': type('number').describe('Hourly rate for tasks in this project'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Due date for the project'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'is_deleted?': type('boolean').describe('Whether the project is deleted'),
      'archived_at?': type('number.integer').describe('Timestamp when project was archived'),
      'color?': type('string').describe('Project color for UI display'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': ProjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ProjectsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/projects/{id}',
    tags: ['projects'],
    summary: 'Delete project',
    description: 'Handles the deletion of a project by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ProjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProjectsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/projects/{id}/edit',
    tags: ['projects'],
    summary: 'Edit project',
    description: 'Displays a project by id',
    successDescription: 'Returns the project object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ProjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProjectsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/projects/create',
    tags: ['projects'],
    summary: 'Blank project',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank project object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': ProjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProjectsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/projects/bulk',
    tags: ['projects'],
    summary: 'Bulk project actions',
    successDescription: 'The Project User response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(ProjectSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProjectsIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/projects/{id}/upload',
    tags: ['projects'],
    summary: 'Uploads a project document',
    description: 'Handles the uploading of a document to a project',
    successDescription: 'Returns the Project object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ProjectSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Vendors = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(VendorSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Vendors = os
  .route({
    method: 'POST',
    path: '/api/v1/vendors',
    tags: ['vendors'],
    summary: 'Create vendor',
    description: 'Adds a vendor to a company',
    successDescription: 'Returns the saved vendor object',
  })
  .input(
    type({
      'include?': type('string'),
      name: type('string').describe('Vendor name'),
      'address1?': type('string').describe('Primary address line'),
      'address2?': type('string').describe('Secondary address line'),
      'city?': type('string').describe('City'),
      'state?': type('string').describe('State or province'),
      'postal_code?': type('string').describe('Postal code'),
      'country_id?': type('string').describe('Country ID'),
      'phone?': type('string').describe('Phone number'),
      'email?': type('string.email').describe('Email address'),
      'website?': type('string.url').describe('Website URL'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'is_deleted?': type('boolean').describe('Whether the vendor is deleted'),
      'archived_at?': type('number.integer').describe('Timestamp when vendor was archived'),
      'contacts?': type(
        type({
          'first_name?': 'string',
          'last_name?': 'string',
          'email?': 'string.email',
          'phone?': 'string',
          'send_email?': 'boolean',
        }),
      )
        .array()
        .describe('Array of vendor contacts'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': VendorSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VendorsId = os
  .route({
    method: 'GET',
    path: '/api/v1/vendors/{id}',
    tags: ['vendors'],
    summary: 'Show vendor',
    description: 'Displays a vendor by id',
    successDescription: 'Returns the vendor object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': VendorSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1VendorsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/vendors/{id}',
    tags: ['vendors'],
    summary: 'Update vendor',
    description: 'Handles the updating of a vendor by id',
    successDescription: 'Returns the vendor object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      name: type('string').describe('Vendor name'),
      'address1?': type('string').describe('Primary address line'),
      'address2?': type('string').describe('Secondary address line'),
      'city?': type('string').describe('City'),
      'state?': type('string').describe('State or province'),
      'postal_code?': type('string').describe('Postal code'),
      'country_id?': type('string').describe('Country ID'),
      'phone?': type('string').describe('Phone number'),
      'email?': type('string.email').describe('Email address'),
      'website?': type('string.url').describe('Website URL'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'is_deleted?': type('boolean').describe('Whether the vendor is deleted'),
      'archived_at?': type('number.integer').describe('Timestamp when vendor was archived'),
      'contacts?': type(
        type({
          'first_name?': 'string',
          'last_name?': 'string',
          'email?': 'string.email',
          'phone?': 'string',
          'send_email?': 'boolean',
        }),
      )
        .array()
        .describe('Array of vendor contacts'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': VendorSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1VendorsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/vendors/{id}',
    tags: ['vendors'],
    summary: 'Delete vendor',
    description: 'Handles the deletion of a vendor by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': VendorSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VendorsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/vendors/{id}/edit',
    tags: ['vendors'],
    summary: 'Edit vendor',
    description: 'Displays a vendor by id',
    successDescription: 'Returns the vendor object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': VendorSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VendorsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/vendors/create',
    tags: ['vendors'],
    summary: 'Blank vendor',
    description: 'Returns a blank vendor with default values',
    successDescription: 'A blank vendor object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': VendorSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VendorsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/vendors/bulk',
    tags: ['vendors'],
    summary: 'Bulk vendor actions',
    successDescription: 'The Vendor User response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(VendorSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1VendorsIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/vendors/{id}/upload',
    tags: ['vendors'],
    summary: 'Uploads a vendor document',
    description: 'Handles the uploading of a document to a vendor',
    successDescription: 'Returns the Vendor object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': VendorSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Payments = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('string'),
      'client_id?': type('string'),
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': type('string'),
      'vendor_id?': type('string'),
      'filter?': type('string'),
      'number?': type('string'),
    }),
  )
  .output(type({ 'data?': type(PaymentSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Payments = os
  .route({
    method: 'POST',
    path: '/api/v1/payments',
    tags: ['payments'],
    summary: 'Create payment',
    description: 'Adds an Payment to the system',
    successDescription: 'Returns the saved Payment object',
  })
  .input(
    type({
      'include?': type('string'),
      'email_receipt?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'category_id?': type('string').describe('The unique identifier of the payment category'),
      'idempotency_key?': type('string').describe(
        'Unique key to ensure idempotent payment processing',
      ),
      'client_id?': type('string').describe('The client hashed id'),
      'client_contact_id?': type('string').describe('The client contact hashed id'),
      'user_id?': type('string').describe('The user hashed id'),
      'type_id?': PaymentTypeSchema,
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The Payment date'),
      'transaction_reference?': type('string').describe(
        'The transaction reference as defined by the payment gateway',
      ),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      'private_notes?': type('string').describe('The private notes of the payment'),
      'amount?': type('number').describe('The amount of this payment'),
      'invoices?': type(InvoicePaymentableSchema).array().describe(''),
      'credits?': type(CreditPaymentableSchema).array().describe(''),
      'number?': type('string').describe(
        'The payment number - is a unique alpha numeric number per payment per company',
      ),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': PaymentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PaymentsId = os
  .route({
    method: 'GET',
    path: '/api/v1/payments/{id}',
    tags: ['payments'],
    summary: 'Show payment',
    description: 'Displays an Payment by id',
    successDescription: 'Returns the Payment object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PaymentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PaymentsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/payments/{id}',
    tags: ['payments'],
    summary: 'Update payment',
    description: 'Handles the updating of an Payment by id',
    successDescription: 'Returns the Payment object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'category_id?': type('string').describe('The unique identifier of the payment category'),
      'idempotency_key?': type('string').describe(
        'Unique key to ensure idempotent payment processing',
      ),
      'client_id?': type('string').describe('The client hashed id'),
      'client_contact_id?': type('string').describe('The client contact hashed id'),
      'user_id?': type('string').describe('The user hashed id'),
      'type_id?': PaymentTypeSchema,
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The Payment date'),
      'transaction_reference?': type('string').describe(
        'The transaction reference as defined by the payment gateway',
      ),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      'private_notes?': type('string').describe('The private notes of the payment'),
      'amount?': type('number').describe('The amount of this payment'),
      'invoices?': type(InvoicePaymentableSchema).array().describe(''),
      'credits?': type(CreditPaymentableSchema).array().describe(''),
      'number?': type('string').describe(
        'The payment number - is a unique alpha numeric number per payment per company',
      ),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': PaymentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1PaymentsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/payments/{id}',
    tags: ['payments'],
    summary: 'Delete payment',
    description: 'Handles the deletion of an Payment by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PaymentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PaymentsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/payments/{id}/edit',
    tags: ['payments'],
    summary: 'Edit payment',
    description: 'Displays an Payment by id',
    successDescription: 'Returns the Payment object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PaymentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PaymentsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/payments/create',
    tags: ['payments'],
    summary: 'Blank payment',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank Payment object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': PaymentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PaymentsRefund = os
  .route({
    method: 'POST',
    path: '/api/v1/payments/refund',
    tags: ['payments'],
    summary: 'Refund payment',
    description: 'Adds an Refund to the system',
    successDescription: 'Returns the saved Payment object',
  })
  .input(
    type({
      'include?': type('string'),
      'id?': type('string').describe('The payment hashed id'),
      'client_id?': type('string').describe('The client hashed id'),
      'invitation_id?': type('string').describe('The invitation hashed id'),
      'client_contact_id?': type('string').describe('The client contact hashed id'),
      'user_id?': type('string').describe('The user hashed id'),
      'type_id?': type('string').describe(
        'The payment type id (see PaymentType for the values), an empty string when not set',
      ),
      'date?': type('string').describe('The Payment date'),
      'transaction_reference?': type('string').describe(
        'The transaction reference as defined by the payment gateway',
      ),
      'assigned_user_id?': type('string').describe('The assigned user hashed id'),
      'private_notes?': type('string').describe('The private notes of the payment'),
      'is_manual?': type('boolean').describe(
        'Flags whether the payment was made manually or processed via a gateway',
      ),
      'is_deleted?': type('boolean').describe('Defines if the payment has been deleted'),
      'amount?': type('number').describe('The amount of this payment'),
      'refunded?': type('number').describe('The refunded amount of this payment'),
      'updated_at?': type('number.integer').describe('Timestamp'),
      'archived_at?': type('number.integer').describe('Timestamp'),
      'company_gateway_id?': type('string').describe('The company gateway id'),
      'paymentables?': type(PaymentableSchema)
        .array()
        .describe('The invoices and credits this payment is applied to'),
      'invoices?': type(InvoicePaymentableSchema).array().describe(''),
      'credits?': type(CreditPaymentableSchema).array().describe(''),
      'number?': type('string').describe(
        'The payment number - is a unique alpha numeric number per payment per company',
      ),
      'custom_value1?': type('string').describe('Custom field for storing additional information'),
      'custom_value2?': type('string').describe('Custom field for storing additional information'),
      'custom_value3?': type('string').describe('Custom field for storing additional information'),
      'custom_value4?': type('string').describe('Custom field for storing additional information'),
      'exchange_currency_id?': type('string').describe(
        'The unique identifier of the exchange currency',
      ),
      'exchange_rate?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The exchange rate used for currency conversion'),
      'tags?': type(TagAssignmentSchema).array().describe('Tags assigned to this entity'),
      'applied?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('The amount of this payment already applied to invoices or credits'),
      'transaction_id?': type('string').describe('The hashed id of the related bank transaction'),
      'created_at?': type('number.integer').describe(
        'When the payment was created, as a Unix timestamp in seconds',
      ),
      'gateway_type_id?': type('string').describe('The payment gateway type id'),
      'status_id?': type('string').describe('The payment status id'),
      'project_id?': type('string').describe('The project associated with this payment'),
      'vendor_id?': type('string').describe('The vendor associated with this payment'),
      'currency_id?': type('string').describe('The currency id of the payment'),
      'documents?': type(DocumentSchema).array().describe('The documents attached to the payment'),
    }),
  )
  .output(type({ 'data?': PaymentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PaymentsBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/payments/bulk',
    tags: ['payments'],
    summary: 'Bulk payment actions',
    successDescription: 'The Payment response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(PaymentSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PaymentsIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/payments/{id}/upload',
    tags: ['payments'],
    summary: 'Upload a payment document',
    description: 'Handles the uploading of a document to a payment',
    successDescription: 'Returns the Payment object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PaymentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EmailsClientHistoryClient = os
  .route({
    method: 'POST',
    path: '/api/v1/emails/clientHistory/{client}',
    tags: ['emails'],
    summary: 'Get client email history',
    description: 'Read-only POST. Requires view access to the client.',
    successDescription: 'Successful response.',
  })
  .input(type({ client: type('string') }))
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EmailsEntityHistory = os
  .route({
    method: 'POST',
    path: '/api/v1/emails/entityHistory',
    tags: ['emails'],
    summary: 'Get entity email history',
    description: 'Read-only POST. The entity must belong to the authenticated company.',
    successDescription: 'Successful response.',
  })
  .input(EntityEmailHistoryRequestSchema)
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Clients = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('string'),
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': type('string'),
      'name?': type('string'),
      'balance?': type('string'),
      'between_balance?': type('string'),
      'email?': type('string'),
      'id_number?': type('string'),
      'number?': type('string'),
      'filter?': type('string'),
      'group?': type('string'),
      'client_id?': type('string'),
    }),
  )
  .output(type({ 'data?': type(ClientSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Clients = os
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
    type({
      'index?': type('string'),
      'include?': type('string'),
      'id?': type('string').describe('The unique identifier of the client'),
      'contacts?': type(ClientContactRequestSchema)
        .array()
        .describe('A list of contacts associated with the client'),
      'name?': type('string').describe('The name of the client company or organization'),
      'website?': type('string').describe('The website URL of the client company or organization'),
      'private_notes?': type('string').describe(
        'Notes that are only visible to the user who created the client',
      ),
      'industry_id?': type('number').describe(
        'The unique identifier of the industry the client operates in',
      ),
      'size_id?': type('number').describe(
        'The unique identifier for the size category of the client company or organization',
      ),
      'address1?': type('string').describe("First line of the client's address"),
      'address2?': type('string').describe("Second line of the client's address, if needed"),
      'city?': type('string').describe('The city the client is located in'),
      'state?': type('string').describe(
        'The state, province, or locality the client is located in',
      ),
      'postal_code?': type('string').describe('The postal code or ZIP code of the client'),
      'phone?': type('string').describe("The client's phone number"),
      'country_id?': CountryTypeSchema,
      'custom_value1?': type('string').describe(
        'A custom field for storing additional information',
      ),
      'custom_value2?': type('string').describe(
        'A custom field for storing additional information',
      ),
      'custom_value3?': type('string').describe(
        'A custom field for storing additional information',
      ),
      'custom_value4?': type('string').describe(
        'A custom field for storing additional information',
      ),
      'vat_number?': type('string').describe(
        "The client's VAT (Value Added Tax) number, if applicable",
      ),
      'id_number?': type('string').describe(
        'A unique identification number for the client, such as a tax ID or business registration number',
      ),
      'number?': type('string').describe(
        'A system-assigned unique number for the client, typically used for invoicing purposes',
      ),
      'shipping_address1?': type('string').describe("First line of the client's shipping address"),
      'shipping_address2?': type('string').describe(
        "Second line of the client's shipping address, if needed",
      ),
      'shipping_city?': type('string').describe("The city of the client's shipping address"),
      'shipping_state?': type('string').describe(
        "The state, province, or locality of the client's shipping address",
      ),
      'shipping_postal_code?': type('string').describe(
        "The postal code or ZIP code of the client's shipping address",
      ),
      'shipping_country_id?': type('number.integer').describe(
        "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
      ),
      'is_deleted?': type('boolean').describe(
        'A boolean value indicating whether the client has been deleted or not',
      ),
      'group_settings_id?': type('string').describe('The group settings assigned to the client'),
      'routing_id?': type('string').describe(
        'The routing address id for e-invoicing for this client',
      ),
      'is_tax_exempt?': type('boolean').describe(
        'Flag which defines if the client is exempt from taxes',
      ),
      'has_valid_vat_number?': type('boolean').describe(
        'Flag which defines if the client has a valid VAT number',
      ),
      'classification?': type('string').describe('The classification of the client'),
      'settings?': ClientSettingsSchema,
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': ClientSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientsId = os
  .route({
    method: 'GET',
    path: '/api/v1/clients/{id}',
    tags: ['clients'],
    summary: 'Show client',
    description: '##  GET /api/v1/clients/{id}\n\nDisplays a client by id\n',
    successDescription: 'Returns the client object',
  })
  .input(type({ id: type('string'), 'index?': type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ClientSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ClientsId = os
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
    type({
      id: type('string'),
      'index?': type('string'),
      'include?': type('string'),
      'contacts?': type(ClientContactRequestSchema)
        .array()
        .describe('A list of contacts associated with the client'),
      'name?': type('string').describe('The name of the client company or organization'),
      'website?': type('string').describe('The website URL of the client company or organization'),
      'private_notes?': type('string').describe(
        'Notes that are only visible to the user who created the client',
      ),
      'industry_id?': type('number').describe(
        'The unique identifier of the industry the client operates in',
      ),
      'size_id?': type('number').describe(
        'The unique identifier for the size category of the client company or organization',
      ),
      'address1?': type('string').describe("First line of the client's address"),
      'address2?': type('string').describe("Second line of the client's address, if needed"),
      'city?': type('string').describe('The city the client is located in'),
      'state?': type('string').describe(
        'The state, province, or locality the client is located in',
      ),
      'postal_code?': type('string').describe('The postal code or ZIP code of the client'),
      'phone?': type('string').describe("The client's phone number"),
      'country_id?': CountryTypeSchema,
      'custom_value1?': type('string').describe(
        'A custom field for storing additional information',
      ),
      'custom_value2?': type('string').describe(
        'A custom field for storing additional information',
      ),
      'custom_value3?': type('string').describe(
        'A custom field for storing additional information',
      ),
      'custom_value4?': type('string').describe(
        'A custom field for storing additional information',
      ),
      'vat_number?': type('string').describe(
        "The client's VAT (Value Added Tax) number, if applicable",
      ),
      'id_number?': type('string').describe(
        'A unique identification number for the client, such as a tax ID or business registration number',
      ),
      'number?': type('string').describe(
        'A system-assigned unique number for the client, typically used for invoicing purposes',
      ),
      'shipping_address1?': type('string').describe("First line of the client's shipping address"),
      'shipping_address2?': type('string').describe(
        "Second line of the client's shipping address, if needed",
      ),
      'shipping_city?': type('string').describe("The city of the client's shipping address"),
      'shipping_state?': type('string').describe(
        "The state, province, or locality of the client's shipping address",
      ),
      'shipping_postal_code?': type('string').describe(
        "The postal code or ZIP code of the client's shipping address",
      ),
      'shipping_country_id?': type('number.integer').describe(
        "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
      ),
      'is_deleted?': type('boolean').describe(
        'A boolean value indicating whether the client has been deleted or not',
      ),
      'group_settings_id?': type('string').describe('The group settings assigned to the client'),
      'routing_id?': type('string').describe(
        'The routing address id for e-invoicing for this client',
      ),
      'is_tax_exempt?': type('boolean').describe(
        'Flag which defines if the client is exempt from taxes',
      ),
      'has_valid_vat_number?': type('boolean').describe(
        'Flag which defines if the client has a valid VAT number',
      ),
      'classification?': type('string').describe('The classification of the client'),
      'settings?': ClientSettingsSchema,
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': ClientSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ClientsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/clients/{id}',
    tags: ['clients'],
    summary: 'Delete client',
    description:
      '##  DELETE /api/v1/clients/{id}\n\nHandles the deletion of a client by id\n\n> ❗ Note\nDeleting a client does not purge the client from the system. The delete action will remove the clients data from all \nviews in the application but keep it on file in case it needs to be restored.\n\nA Client can be later restored reversing this action.  \n\nTo permanently wipe a client and all of their records from the system, use the [/purge route](/#tag/clients/POST/api/v1/clients/{id}/purge)\n',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'index?': type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ClientSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/clients/{id}/edit',
    tags: ['clients'],
    summary: 'Edit Client',
    description:
      '##  GET /api/v1/clients/{id}/edit\nDisplays a client by id, essentially an alias of the show route\n',
    successDescription: 'Returns the client object',
  })
  .input(type({ id: type('string'), 'index?': type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ClientSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/clients/create',
    tags: ['clients'],
    summary: 'Blank Client',
    description: '##  GET /api/v1/clients/create  \n\nReturns a blank object with default values\n',
    successDescription: 'A blank client object',
  })
  .input(type({ 'index?': type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ClientSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientsBulk = os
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
    type({
      'index?': type('string'),
      'include?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(ClientSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientsIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/clients/{id}/upload',
    tags: ['clients'],
    summary: 'Add client document',
    description:
      '##  POST /api/v1/clients/{id}/upload\n\nHandles the uploading of a document to a client, please note due to a quirk in REST you will need to use a _method parameter with value of POST\n',
    successDescription: 'Returns the client object',
  })
  .input(type({ id: type('string'), 'index?': type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ClientSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientsIdPurge = os
  .route({
    method: 'POST',
    path: '/api/v1/clients/{id}/purge',
    tags: ['clients'],
    summary: 'Purge client',
    description:
      '##  POST /api/v1/clients/{id}/purge\n\nHandles purging a client.\n\n> ❗ Note\nThis is a destructive action.\nThis action will remove all data associated with the client and cannot be undone.\n',
    successDescription: 'Returns the client object',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientsIdMergeableClientHashedIdMerge = os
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
    type({
      id: type('string'),
      mergeable_client_hashed_id: type('string'),
      'index?': type('string'),
      'include?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientStatement = os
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
    type({
      'index?': type('string'),
      'include?': type('string'),
      'send_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start_date?': type('string').describe(
        'The start date of the statement period - format Y-m-d',
      ),
      'end_date?': type('string').describe('The start date of the statement period - format Y-m-d'),
      'client_id?': type('string').describe('The hashed ID of the client'),
      'show_payments_table?': type('boolean').describe(
        'Flag which determines if the payments table is shown',
      ),
      'show_credits_table?': type('boolean').describe(
        'Flag which determines if the credits table is shown',
      ),
      'show_aging_table?': type('boolean').describe(
        'Flag which determines if the aging table is shown',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ReactivateEmailBounceId = os
  .route({
    method: 'POST',
    path: '/api/v1/reactivate_email/{bounce_id}',
    tags: ['clients'],
    summary: 'Removes email suppression of a user in the system',
    description:
      '##  POST /api/v1/reactivate_email/{bounce_id}\n\nEmails are suppressed by PostMark, when they receive a Hard bounce / Spam Complaint. This endpoint allows you to remove the suppression and send emails to the user again.\n',
    successDescription: 'Success',
  })
  .input(type({ bounce_id: type('string'), 'index?': type('string'), 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientsClientUpdateTaxData = os
  .route({
    method: 'POST',
    path: '/api/v1/clients/{client}/updateTaxData',
    tags: ['clients'],
    summary: 'Update tax data',
    description:
      '##  POST /api/v1/clients/{client}/updateTaxData\n\nUpdates the clients tax data - if their address has changed\n',
    successDescription: 'Success',
  })
  .input(type({ client: type('string'), 'index?': type('string'), 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientsClientDocuments = os
  .route({
    method: 'POST',
    path: '/api/v1/clients/{client}/documents',
    tags: ['clients'],
    summary: 'List client documents',
    description: 'Read-only POST. Requires view access to the client.',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      client: type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(type({ 'data?': type(DocumentSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ClientsClientShowSettings = os
  .route({
    method: 'POST',
    path: '/api/v1/clients/{client}/show_settings',
    tags: ['clients'],
    summary: 'Get resolved client settings map',
    description:
      'Returns the settings set on the client itself and the settings inherited only from its group, with their labels and values. Read-only POST. Requires view access to the client. Returns the effective settings map and its sources.',
    successDescription: 'Client settings',
  })
  .input(type({ client: type('string') }))
  .output(
    type({ 'group_settings?': type(type({})).array(), 'client_settings?': type(type({})).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClientsClientVatStatus = os
  .route({
    method: 'GET',
    path: '/api/v1/clients/{client}/vat_status',
    tags: ['clients'],
    summary: 'Get cached client VAT status',
    description:
      'Requires view access to the client. A completed cached status is consumed by this request.',
    successDescription: 'Successful response.',
  })
  .input(type({ client: type('string') }))
  .output(type({ 'message?': 'string | null' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PurchaseOrders = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ 'data?': type(PurchaseOrderSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PurchaseOrders = os
  .route({
    method: 'POST',
    path: '/api/v1/purchase_orders',
    tags: ['Purchase Orders'],
    summary: 'Create purchase order',
    description: 'Adds a purchase order to the system',
    successDescription: 'Returns the saved purchase order object',
  })
  .input(
    type({
      'include?': type('string'),
      vendor_id: type('string').describe('The hashed ID of the vendor'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Purchase order date'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Due date for the purchase order'),
      'private_notes?': type('string').describe('Private notes for the purchase order'),
      'public_notes?': type('string').describe('Public notes for the purchase order'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'line_items?': type(
        type({
          'quantity?': 'number',
          'cost?': 'number',
          'product_key?': 'string',
          'notes?': 'string',
          'discount?': 'number',
          'is_amount_discount?': 'boolean',
          'tax_name1?': 'string',
          'tax_rate1?': 'number',
          'tax_name2?': 'string',
          'tax_rate2?': 'number',
          'tax_name3?': 'string',
          'tax_rate3?': 'number',
          'sort_id?': 'string',
          'custom_value1?': 'string',
          'custom_value2?': 'string',
          'custom_value3?': 'string',
          'custom_value4?': 'string',
          'type_id?': 'string',
          'tax_id?': 'string',
        }),
      )
        .array()
        .describe('Array of line items for the purchase order'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': PurchaseOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PurchaseOrdersId = os
  .route({
    method: 'GET',
    path: '/api/v1/purchase_orders/{id}',
    tags: ['Purchase Orders'],
    summary: 'Show purchase order',
    description: 'Displays an purchase order by id',
    successDescription: 'Returns the purchase order object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PurchaseOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PurchaseOrdersId = os
  .route({
    method: 'PUT',
    path: '/api/v1/purchase_orders/{id}',
    tags: ['Purchase Orders'],
    summary: 'Update purchase order',
    description: 'Handles the updating of a purchase order by id',
    successDescription: 'Returns the purchase order object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      vendor_id: type('string').describe('The hashed ID of the vendor'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Purchase order date'),
      'due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Due date for the purchase order'),
      'private_notes?': type('string').describe('Private notes for the purchase order'),
      'public_notes?': type('string').describe('Public notes for the purchase order'),
      'custom_value1?': type('string').describe('Custom field value 1'),
      'custom_value2?': type('string').describe('Custom field value 2'),
      'custom_value3?': type('string').describe('Custom field value 3'),
      'custom_value4?': type('string').describe('Custom field value 4'),
      'line_items?': type(
        type({
          'quantity?': 'number',
          'cost?': 'number',
          'product_key?': 'string',
          'notes?': 'string',
          'discount?': 'number',
          'is_amount_discount?': 'boolean',
          'tax_name1?': 'string',
          'tax_rate1?': 'number',
          'tax_name2?': 'string',
          'tax_rate2?': 'number',
          'tax_name3?': 'string',
          'tax_rate3?': 'number',
          'sort_id?': 'string',
          'custom_value1?': 'string',
          'custom_value2?': 'string',
          'custom_value3?': 'string',
          'custom_value4?': 'string',
          'type_id?': 'string',
          'tax_id?': 'string',
        }),
      )
        .array()
        .describe('Array of line items for the purchase order'),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': PurchaseOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1PurchaseOrdersId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/purchase_orders/{id}',
    tags: ['Purchase Orders'],
    summary: 'Delete purchase order',
    description: 'Handles the deletion of an purchase orders by id',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PurchaseOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PurchaseOrdersIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/purchase_orders/{id}/edit',
    tags: ['Purchase Orders'],
    summary: 'Edit purchase order',
    description: 'Displays an purchase order by id',
    successDescription: 'Returns the purchase order object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PurchaseOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PurchaseOrdersCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/purchase_orders/create',
    tags: ['Purchase Orders'],
    summary: 'Blank purchase order',
    description: 'Returns a blank object with default values',
    successDescription: 'A blank purchase order object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': PurchaseOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PurchaseOrdersBulk = os
  .route({
    method: 'POST',
    path: '/api/v1/purchase_orders/bulk',
    tags: ['Purchase Orders'],
    summary: 'Bulk purchase order action',
    successDescription: 'The Bulk Action response',
  })
  .input(
    type({
      'index?': type('string'),
      'action?': type('string').describe('The action to perform ie. archive / restore / delete'),
      'ids?': type(type('string').describe('string array of client hashed ids')).array(),
    }),
  )
  .output(type({ 'data?': type(PurchaseOrderSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PurchaseOrdersIdAction = os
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
  .input(type({ id: type('string'), action: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PurchaseOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PurchaseOrdersIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/purchase_orders/{id}/upload',
    tags: ['Purchase Orders'],
    summary: 'Uploads a purchase order document',
    description: 'Handles the uploading of a document to a purchase_order',
    successDescription: 'Returns the Purchase Order object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': PurchaseOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PurchaseOrderInvitationKeyDownload = os
  .route({
    method: 'GET',
    path: '/api/v1/purchase_order/{invitation_key}/download',
    tags: ['Purchase Orders'],
    summary: 'Download a purchase order PDF',
    description: 'Downloads a specific purchase order',
    successDescription: 'Returns the Purchase Order pdf',
  })
  .input(type({ invitation_key: type('string'), 'include?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsChartSummary = os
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
    type({ 'start_date?': 'string', 'end_date?': 'string' }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsEntityTotals = os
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
    type({
      entity: type(
        "'clients' | 'invoices' | 'quotes' | 'credits' | 'payments' | 'recurring_invoices' | 'purchase_orders' | 'expenses' | 'recurring_expenses'",
      ).describe(
        'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
      ),
    }),
  )
  .output(
    type({
      'data?': type({ '[string]': type({ 'amount?': 'string', 'count?': 'number.integer' }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsAnalyticsSummary = os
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
    type({ 'start_date?': 'string', 'end_date?': 'string' }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) => ['start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsAnalyticsTotals = os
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
    type({
      'currencies?': type({ '[string]': 'string' }),
      'start_date?': 'string',
      'end_date?': 'string',
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['currencies', 'start_date', 'end_date'].includes(key) || type({}).allows(value),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsCashflowForecast = os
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
    type({
      'start_date?': 'string',
      'end_date?': 'string',
      'bucket_type?': 'string',
      'buckets?': type(
        type({
          'period?': 'string',
          'period_start?': 'string',
          'period_end?': 'string',
          'inflows?': 'unknown',
          'outflows?': 'unknown',
          'net?': 'number',
          'weighted_net?': 'number',
          'confidence?': 'number',
        }),
      ).array(),
      'totals?': type({
        'total_inflows?': 'number',
        'weighted_inflows?': 'number',
        'total_outflows?': 'number',
        'net?': 'number',
        'weighted_net?': 'number',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsClientPaymentAnalytics = os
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
    type({
      'company_summary?': type({
        'avg_payment_days?': 'number',
        'stddev_payment_days?': 'number',
        'total_invoices?': 'number',
        'late_payment_ratio?': 'number',
      }),
      'thresholds?': type({
        'avg_days?': type({ 'green?': 'number', 'yellow?': 'number' }),
        'stddev?': type({ 'green?': 'number', 'yellow?': 'number' }),
        'late_rate?': type({ 'green?': 'number', 'yellow?': 'number' }),
        'data_points?': type({ 'green?': 'number', 'yellow?': 'number' }),
      }),
      'clients?': type(type({})).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsProjectAnalyticsProject = os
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
    type({
      project: type('string'),
      'date_range?': type(
        "'last7_days' | 'last30_days' | 'last365_days' | 'this_month' | 'last_month' | 'this_quarter' | 'last_quarter' | 'this_year' | 'last_year' | 'all_time' | 'custom'",
      ),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'include_drafts?': type('boolean'),
    }),
  )
  .output(
    type({
      'budget_summary?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'client_id?': 'string',
          'budgeted_hours?': 'number',
          'current_hours?': 'number',
          'task_rate?': 'number',
          'due_date?': 'unknown | null',
          'total_tasks?': 'number',
          'invoiced_tasks?': 'number',
          'uninvoiced_tasks?': 'number',
          'running_tasks?': 'number',
          'utilization?': 'number',
          'hours_remaining?': 'number',
          'budgeted_amount?': 'number',
          'actual_amount?': 'number',
          'remaining_budget?': 'number',
          'budget_utilization?': 'number',
          'currency_id?': 'string',
        }),
      ).array(),
      'budget_vs_actual?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'budgeted_amount?': 'number',
          'actual_amount?': 'number',
          'labor_value?': 'number',
          'expense_amount?': 'number',
          'remaining_budget?': 'number',
          'budget_utilization?': 'number',
          'currency_id?': 'string',
        }),
      ).array(),
      'estimated_vs_logged_hours?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'estimated_hours?': 'number',
          'logged_hours?': 'number',
          'billable_hours?': 'number',
          'remaining_hours?': 'number',
          'task_estimated_hours?': 'number',
          'remaining_estimated_hours?': 'number',
          'unestimated_active_task_count?': 'number',
          'active_tasks_over_estimate_count?': 'number',
          'utilization?': 'number',
        }),
      ).array(),
      'invoice_progress?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'completion_percentage?': 'number',
          'work_value?': 'number',
          'invoiced_amount?': 'number',
          'paid_amount?': 'number',
          'outstanding_amount?': 'number',
          'unbilled_amount?': 'number',
          'invoice_progress?': 'number',
          'paid_progress?': 'number',
          'currency_id?': 'string',
        }),
      ).array(),
      'forecast_completion?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'average_daily_velocity?': 'number',
          'remaining_hours?': 'number',
          'forecast_finish_date?': 'string',
          'due_date?': 'unknown | null',
          'schedule_variance_days?': 'unknown | null',
        }),
      ).array(),
      'project_health?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'health_score?': 'number',
          'health_status?': 'string',
          'indicators?': 'unknown',
        }),
      ).array(),
      'team_contribution?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'team_contribution?': type(type({})).array(),
        }),
      ).array(),
      'time_distribution?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'time_distribution?': type(type({})).array(),
        }),
      ).array(),
      'unbilled_hours?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'unbilled_hours?': 'number',
          'unbilled_amount?': 'number',
          'uninvoiced_tasks?': 'number',
          'currency_id?': 'string',
        }),
      ).array(),
      'velocity_trend?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'velocity_trend?': type(type({})).array(),
        }),
      ).array(),
      'timeline_variance?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'due_date?': 'unknown | null',
          'forecast_finish_date?': 'string',
          'completion_percentage?': 'number',
          'ideal_progress_percentage?': 'unknown | null',
          'schedule_variance_days?': 'unknown | null',
        }),
      ).array(),
      'expense_breakdown?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'expense_breakdown?': type(type({})).array(),
        }),
      ).array(),
      'cumulative_spend?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'cumulative_spend?': type(type({})).array(),
        }),
      ).array(),
      'profitability?': type(
        type({
          'project_id?': 'string',
          'project_name?': 'string',
          'client_id?': 'string',
          'invoiced_amount?': 'number',
          'expense_amount?': 'number',
          'net_margin?': 'number',
          'margin_ratio?': 'number',
          'currency_id?': 'string',
        }),
      ).array(),
      'metadata?': type({
        'project_count?': 'number',
        'include_drafts?': 'boolean',
        'generated_at?': 'string',
        'can_view_financials?': 'boolean',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChartsProjectBurnupProject = os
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
    type({
      project: type('string'),
      'date_range?': ChartDateRequestPropertiesDateRangeSchema,
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'include_drafts?': type('boolean'),
      'bucket_type?': type("'daily' | 'weekly' | 'monthly'"),
    }),
  )
  .output(
    type({
      'start_date?': 'string',
      'end_date?': 'string',
      'bucket_type?': 'string',
      'project?': type({
        'id?': 'string',
        'name?': 'string',
        'client_id?': 'string',
        'start_date?': 'string',
        'due_date?': 'unknown | null',
        'budgeted_hours?': 'number',
        'task_estimated_hours?': 'number',
        'task_rate?': 'number',
        'budgeted_amount?': 'number',
        'currency_id?': 'string',
      }),
      'markers?': type({
        'due_date?': 'unknown | null',
        'budgeted_hours?': 'number',
        'task_estimated_hours?': 'number',
        'budgeted_amount?': 'number',
      }),
      'series?': type(
        type({
          'period?': 'string',
          'date?': 'string',
          'period_start?': 'string',
          'period_end?': 'string',
          'logged_hours?': 'number',
          'billable_hours?': 'number',
          'task_value?': 'number',
          'invoiced_amount?': 'number',
          'paid_to_date?': 'number',
          'outstanding_amount?': 'number',
          'expense_amount?': 'number',
          'net_invoiced_amount?': 'number',
          'net_paid_amount?': 'number',
          'task_log_count?': 'number',
          'invoice_count?': 'number',
          'expense_count?': 'number',
          'cumulative_logged_hours?': 'number',
          'cumulative_billable_hours?': 'number',
          'cumulative_task_value?': 'number',
          'cumulative_invoiced_amount?': 'number',
          'cumulative_paid_to_date?': 'number',
          'cumulative_outstanding_amount?': 'number',
          'cumulative_expense_amount?': 'number',
          'cumulative_net_invoiced_amount?': 'number',
          'cumulative_net_paid_amount?': 'number',
          'budgeted_hours?': 'number',
          'task_estimated_hours?': 'number',
          'budgeted_amount?': 'number',
          'ideal_hours?': 'number',
          'ideal_amount?': 'number',
        }),
      ).array(),
      'totals?': type({
        'logged_hours?': 'number',
        'billable_hours?': 'number',
        'task_value?': 'number',
        'invoiced_amount?': 'number',
        'paid_to_date?': 'number',
        'outstanding_amount?': 'number',
        'expense_amount?': 'number',
        'net_invoiced_amount?': 'number',
        'net_paid_amount?': 'number',
      }),
      'metadata?': type({ 'can_view_financials?': 'boolean', 'unestimated_task_count?': 'number' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Products = os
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
    type({
      'include?': type('string'),
      'index?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('string'),
      'client_id?': type('string'),
      'created_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_deleted_clients?': type('string'),
      'vendor_id?': type('string'),
      'filter?': type('string'),
      'product_key?': type('string'),
    }),
  )
  .output(type({ 'data?': type(ProductSchema).array(), 'meta?': MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Products = os
  .route({
    method: 'POST',
    path: '/api/v1/products',
    tags: ['products'],
    summary: 'Create Product',
    description: '##  POST /api/v1/products\nAdds a product to a company\n',
    successDescription: 'Returns the saved product object',
  })
  .input(
    type({
      'include?': type('string'),
      'assigned_user_id?': type('string').describe(
        'The hashed ID of the user assigned to this product.',
      ),
      'project_id?': type('string').describe(
        'The hashed ID of the project that this product is associated with.',
      ),
      'vendor_id?': type('string').describe(
        'The hashed ID of the vendor that this product is associated with.',
      ),
      'custom_value1?': type('string').describe('Custom value field 1.'),
      'custom_value2?': type('string').describe('Custom value field 2.'),
      'custom_value3?': type('string').describe('Custom value field 3.'),
      'custom_value4?': type('string').describe('Custom value field 4.'),
      'product_key?': type('string').describe('The product key.'),
      'notes?': type('string').describe('Notes about the product.'),
      'cost?': type('number').describe('The cost of the product.'),
      'price?': type('number').describe('The price of the product.'),
      'quantity?': type('number').describe('The quantity of the product.'),
      'tax_name1?': type('string').describe('The default tax name associated with this product'),
      'tax_rate1?': type('number').describe('The default tax rate for this product'),
      'tax_name2?': type('string').describe('The default tax name associated with this product'),
      'tax_rate2?': type('number').describe('The default tax rate for this product'),
      'tax_name3?': type('string').describe('The default tax name associated with this product'),
      'tax_rate3?': type('number').describe('The default tax rate for this product'),
      'in_stock_quantity?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
      ),
      'stock_notification?': type('boolean').describe(
        'Indicates whether stock notifications are enabled for this product',
      ),
      'stock_notification_threshold?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The minimum quantity threshold for which stock notifications will be triggered'),
      'max_quantity?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The maximum quantity that can be ordered for this product'),
      'product_image?': type('string').describe('The URL of the product image'),
      'tax_id?': type('string').describe(
        "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
      ),
      'income_account_id?': type('string').describe(
        'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
      ),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': ProductSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProductsId = os
  .route({
    method: 'GET',
    path: '/api/v1/products/{id}',
    tags: ['products'],
    summary: 'Show product',
    description: '##  GET /api/v1/products/{id}\nDisplays a product by id\n',
    successDescription: 'Returns the product object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ProductSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ProductsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/products/{id}',
    tags: ['products'],
    summary: 'Update product',
    description: '##  PUT /api/v1/products/{id}\nHandles the updating of a product by id\n',
    successDescription: 'Returns the Product object',
  })
  .input(
    type({
      id: type('string'),
      'include?': type('string'),
      'assigned_user_id?': type('string').describe(
        'The hashed ID of the user assigned to this product.',
      ),
      'project_id?': type('string').describe(
        'The hashed ID of the project that this product is associated with.',
      ),
      'vendor_id?': type('string').describe(
        'The hashed ID of the vendor that this product is associated with.',
      ),
      'custom_value1?': type('string').describe('Custom value field 1.'),
      'custom_value2?': type('string').describe('Custom value field 2.'),
      'custom_value3?': type('string').describe('Custom value field 3.'),
      'custom_value4?': type('string').describe('Custom value field 4.'),
      'product_key?': type('string').describe('The product key.'),
      'notes?': type('string').describe('Notes about the product.'),
      'cost?': type('number').describe('The cost of the product.'),
      'price?': type('number').describe('The price of the product.'),
      'quantity?': type('number').describe('The quantity of the product.'),
      'tax_name1?': type('string').describe('The default tax name associated with this product'),
      'tax_rate1?': type('number').describe('The default tax rate for this product'),
      'tax_name2?': type('string').describe('The default tax name associated with this product'),
      'tax_rate2?': type('number').describe('The default tax rate for this product'),
      'tax_name3?': type('string').describe('The default tax name associated with this product'),
      'tax_rate3?': type('number').describe('The default tax rate for this product'),
      'in_stock_quantity?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
      ),
      'stock_notification?': type('boolean').describe(
        'Indicates whether stock notifications are enabled for this product',
      ),
      'stock_notification_threshold?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The minimum quantity threshold for which stock notifications will be triggered'),
      'max_quantity?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The maximum quantity that can be ordered for this product'),
      'product_image?': type('string').describe('The URL of the product image'),
      'tax_id?': type('string').describe(
        "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
      ),
      'income_account_id?': type('string').describe(
        'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
      ),
      'tags?': type('string[]').describe(
        'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
      ),
    }),
  )
  .output(type({ 'data?': ProductSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ProductsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/products/{id}',
    tags: ['products'],
    summary: 'Delete product',
    description: '##  DELETE /api/v1/products/{id}\nHandles the deletion of a product by id\n',
    successDescription: 'Returns a HTTP status',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ProductSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProductsIdEdit = os
  .route({
    method: 'GET',
    path: '/api/v1/products/{id}/edit',
    tags: ['products'],
    summary: 'Edit product',
    description: '##  GET /api/v1/products/{id}/edit\nDisplays an Product by id\n',
    successDescription: 'Returns the Product object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ProductSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProductsCreate = os
  .route({
    method: 'GET',
    path: '/api/v1/products/create',
    tags: ['products'],
    summary: 'Blank product',
    description:
      '##  GET /api/v1/products/create\nReturns a blank product object with default values\n',
    successDescription: 'A blank Product object',
  })
  .input(type({ 'include?': type('string') }))
  .output(type({ 'data?': ProductSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProductsBulk = os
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
    type({
      'index?': type('string'),
      action: type('string').describe(
        'The action to perform ie. archive / restore / delete / set_tax_id',
      ),
      ids: type(type('string').describe('string array of client hashed ids')).array(),
      'tax_id?': type('string').describe(
        "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
      ),
    }),
  )
  .output(type({ 'data?': type(ProductSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ProductsIdUpload = os
  .route({
    method: 'POST',
    path: '/api/v1/products/{id}/upload',
    tags: ['products'],
    summary: 'Add product document',
    description:
      '##  POST /api/v1/products/{id}/upload\nHandles the uploading of a document to a product"\n',
    successDescription: 'Returns the Product object',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(type({ 'data?': ProductSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
