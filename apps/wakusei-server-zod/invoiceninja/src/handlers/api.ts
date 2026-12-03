import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      include: z.string().exactOptional(),
      include_static: z
        .string()
        .meta({ examples: ['include_static=true'] })
        .exactOptional(),
      clear_cache: z
        .string()
        .meta({ examples: ['clear_cache=true'] })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: 'The users email address.', examples: ['demo@invoiceninja.com'] }),
      password: z
        .string()
        .meta({
          description: 'The user password. Optional when performing passkey passwordless login.',
          examples: ['Password0'],
        })
        .exactOptional(),
      one_time_password: z
        .string()
        .meta({ description: 'The one time password if 2FA is enabled', examples: ['123456'] })
        .exactOptional(),
      passkey_challenge_token: z
        .string()
        .meta({
          description:
            'Challenge token returned by passkey login options or second-factor challenge.',
          examples: ['f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a'],
        })
        .exactOptional(),
      passkey_authentication: z
        .any()
        .meta({ description: 'WebAuthn assertion payload.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(CompanyUserSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z.string().exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(ActivitySchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
  .input(z.object({ activity_id: z.string(), include: z.string().exactOptional() }))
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
  .input(z.object({}))
  .output(
    z.object({
      data: z
        .array(
          z.object({
            user: z.any().exactOptional(),
            invoice: z.any().exactOptional(),
            client: z.any().exactOptional(),
            activity_type_id: z.int().exactOptional(),
            id: z.string().exactOptional(),
            hashed_id: z.string().exactOptional(),
            notes: z.string().exactOptional(),
            created_at: z.int().exactOptional(),
            ip: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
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
  .input(z.object({}))
  .output(z.object({ data: ActivitySchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PasskeysLoginOptions = os
  .route({
    method: 'POST',
    path: '/api/v1/passkeys/login/options',
    tags: ['auth'],
    summary: 'Passkey login options',
    successDescription: 'Returns passkey authentication options and challenge token',
  })
  .input(z.object({ email: z.string().meta({ examples: ['demo@invoiceninja.com'] }) }))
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
  .input(
    z.object({
      challenge_token: z.string(),
      credential: z.any(),
      name: z.string().exactOptional(),
    }),
  )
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
  .input(z.object({ passkey: z.string() }))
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
    z.object({
      updated_at: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      include_static: z
        .string()
        .meta({ examples: ['include_static=true'] })
        .exactOptional(),
      clear_cache: z
        .string()
        .meta({ examples: ['clear_cache=true'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(CompanyUserSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z.string().exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      rows: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['id|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(BankIntegrationSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'The bank integration hashed id',
          examples: ['AS3df3A'],
          readOnly: true,
        })
        .exactOptional(),
      bank_account_id: z
        .int()
        .meta({ description: 'The bank account id', examples: [1233434] })
        .exactOptional(),
      bank_account_name: z
        .string()
        .meta({ description: 'The name of the account', examples: ['My Checking Acc'] })
        .exactOptional(),
      bank_account_number: z
        .string()
        .meta({ description: 'The account number', examples: ['111 234 2332'] })
        .exactOptional(),
      bank_account_status: z
        .string()
        .meta({ description: 'The status of the bank account', examples: ['ACTIVE'] })
        .exactOptional(),
      bank_account_type: z
        .string()
        .meta({ description: 'The type of account', examples: ['CREDITCARD'] })
        .exactOptional(),
      balance: z
        .number()
        .meta({ description: 'The current bank balance if available', examples: [1000000] })
        .exactOptional(),
      currency: z
        .string()
        .meta({ description: 'iso_3166_3 code', examples: ['USD'] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      auto_sync: z
        .boolean()
        .meta({
          description:
            'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({
          description: 'When the bank integration was created, as a Unix timestamp in seconds',
        })
        .exactOptional(),
      disabled_upstream: z
        .boolean()
        .meta({
          description:
            'Whether the bank connection was disabled by the provider and needs to be reconnected',
        })
        .exactOptional(),
      from_date: z
        .string()
        .meta({
          description:
            'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
        })
        .exactOptional(),
      integration_type: z
        .string()
        .meta({ description: 'The integration provider, YODLEE or NORDIGEN' })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the bank integration has been deleted' })
        .exactOptional(),
      nickname: z
        .string()
        .meta({
          description:
            'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
        })
        .exactOptional(),
      nordigen_institution_id: z
        .string()
        .meta({
          description:
            'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
        })
        .exactOptional(),
      provider_id: z
        .int()
        .meta({
          description:
            'The Yodlee provider account id the integration was created from, 0 when not set',
        })
        .exactOptional(),
      provider_name: z
        .string()
        .meta({
          description:
            'The name of the bank as reported by the bank data provider, an empty string when not set',
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({
          description: 'When the bank integration was last changed, as a Unix timestamp in seconds',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      bank_account_id: z
        .int()
        .meta({ description: 'The bank account id', examples: [1233434] })
        .exactOptional(),
      bank_account_name: z
        .string()
        .meta({ description: 'The name of the account', examples: ['My Checking Acc'] })
        .exactOptional(),
      bank_account_number: z
        .string()
        .meta({ description: 'The account number', examples: ['111 234 2332'] })
        .exactOptional(),
      bank_account_status: z
        .string()
        .meta({ description: 'The status of the bank account', examples: ['ACTIVE'] })
        .exactOptional(),
      bank_account_type: z
        .string()
        .meta({ description: 'The type of account', examples: ['CREDITCARD'] })
        .exactOptional(),
      balance: z
        .number()
        .meta({ description: 'The current bank balance if available', examples: [1000000] })
        .exactOptional(),
      currency: z
        .string()
        .meta({ description: 'iso_3166_3 code', examples: ['USD'] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      auto_sync: z
        .boolean()
        .meta({
          description:
            'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({
          description: 'When the bank integration was created, as a Unix timestamp in seconds',
        })
        .exactOptional(),
      disabled_upstream: z
        .boolean()
        .meta({
          description:
            'Whether the bank connection was disabled by the provider and needs to be reconnected',
        })
        .exactOptional(),
      from_date: z
        .string()
        .meta({
          description:
            'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
        })
        .exactOptional(),
      integration_type: z
        .string()
        .meta({ description: 'The integration provider, YODLEE or NORDIGEN' })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the bank integration has been deleted' })
        .exactOptional(),
      nickname: z
        .string()
        .meta({
          description:
            'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
        })
        .exactOptional(),
      nordigen_institution_id: z
        .string()
        .meta({
          description:
            'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
        })
        .exactOptional(),
      provider_id: z
        .int()
        .meta({
          description:
            'The Yodlee provider account id the integration was created from, 0 when not set',
        })
        .exactOptional(),
      provider_name: z
        .string()
        .meta({
          description:
            'The name of the bank as reported by the bank data provider, an empty string when not set',
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({
          description: 'When the bank integration was last changed, as a Unix timestamp in seconds',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(BankIntegrationSchema).exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      acc_id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      acc_id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      rows: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['date|desc', 'amount|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(BankTransactionSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'The bank integration hashed id',
          examples: ['AS3df3A'],
          readOnly: true,
        })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['AS3df3A'] })
        .exactOptional(),
      transaction_id: z
        .int()
        .meta({ description: 'The id of the transaction rule', examples: [343434] })
        .exactOptional(),
      amount: z
        .number()
        .meta({ description: 'The transaction amount', examples: [10] })
        .exactOptional(),
      currency_id: z
        .string()
        .meta({ description: 'The currency ID of the currency', examples: ['1'] })
        .exactOptional(),
      account_type: z
        .string()
        .meta({ description: 'The account type', examples: ['creditCard'] })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the transaction',
          examples: ['Potato purchases for kevin'],
        })
        .exactOptional(),
      category_id: z
        .int()
        .meta({ description: 'The category id', examples: [1] })
        .exactOptional(),
      category_type: z
        .string()
        .meta({ description: 'The category description', examples: ['Expenses'] })
        .exactOptional(),
      base_type: z
        .string()
        .meta({ description: 'Either CREDIT or DEBIT', examples: ['CREDIT'] })
        .exactOptional(),
      date: z
        .string()
        .meta({ description: 'The date of the transaction', examples: ['2022-09-01'] })
        .exactOptional(),
      bank_account_id: z
        .int()
        .meta({ description: 'The ID number of the bank account', examples: [1] })
        .exactOptional(),
      tags: z
        .array(TagAssignmentSchema)
        .meta({ description: 'Tags assigned to this entity' })
        .exactOptional(),
      bank_integration_id: z
        .string()
        .meta({
          description:
            'The hashed id of the bank account (bank integration) the transaction was imported from',
          examples: ['AS3df3A'],
        })
        .exactOptional(),
      ninja_category_id: z
        .string()
        .meta({
          description: 'The hashed id of the mapped Invoice Ninja expense category',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      status_id: z
        .string()
        .meta({ description: 'The bank transaction status id', examples: ['1'] })
        .exactOptional(),
      participant: z
        .string()
        .meta({
          description: 'The counterparty account identifier from the bank feed',
          examples: ['DE89370400440532013000'],
        })
        .exactOptional(),
      participant_name: z
        .string()
        .meta({
          description: 'The counterparty name from the bank feed',
          examples: ['ACME Supplies'],
        })
        .exactOptional(),
      invoice_ids: z
        .string()
        .meta({
          description: 'Comma-separated hashed invoice ids matched to this transaction',
          examples: ['JxboYBLegw,JxboYBLeXX'],
        })
        .exactOptional(),
      expense_id: z
        .string()
        .meta({
          description: 'The hashed expense id created from this transaction',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      payment_id: z
        .string()
        .meta({
          description: 'The hashed payment id matched to this transaction',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({
          description: 'The hashed vendor id matched to this transaction',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      bank_transaction_rule_id: z
        .string()
        .meta({
          description: 'The hashed id of the rule that matched this transaction',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the bank transaction is deleted', examples: [false] })
        .exactOptional(),
      nordigen_transaction_id: z
        .string()
        .meta({
          description: 'The upstream Nordigen/GoCardless transaction id',
          examples: ['20220101-abc123'],
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({
          description: 'When the bank transaction was created, as a Unix timestamp in seconds',
          examples: [1434342123],
          readOnly: true,
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({
          description: 'When the bank transaction was last changed, as a Unix timestamp in seconds',
          examples: [1434342123],
          readOnly: true,
        })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
          examples: [1434342123],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['AS3df3A'] })
        .exactOptional(),
      transaction_id: z
        .int()
        .meta({ description: 'The id of the transaction rule', examples: [343434] })
        .exactOptional(),
      amount: z
        .number()
        .meta({ description: 'The transaction amount', examples: [10] })
        .exactOptional(),
      currency_id: z
        .string()
        .meta({ description: 'The currency ID of the currency', examples: ['1'] })
        .exactOptional(),
      account_type: z
        .string()
        .meta({ description: 'The account type', examples: ['creditCard'] })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the transaction',
          examples: ['Potato purchases for kevin'],
        })
        .exactOptional(),
      category_id: z
        .int()
        .meta({ description: 'The category id', examples: [1] })
        .exactOptional(),
      category_type: z
        .string()
        .meta({ description: 'The category description', examples: ['Expenses'] })
        .exactOptional(),
      base_type: z
        .string()
        .meta({ description: 'Either CREDIT or DEBIT', examples: ['CREDIT'] })
        .exactOptional(),
      date: z
        .string()
        .meta({ description: 'The date of the transaction', examples: ['2022-09-01'] })
        .exactOptional(),
      bank_account_id: z
        .int()
        .meta({ description: 'The ID number of the bank account', examples: [1] })
        .exactOptional(),
      tags: z
        .array(TagAssignmentSchema)
        .meta({ description: 'Tags assigned to this entity' })
        .exactOptional(),
      bank_integration_id: z
        .string()
        .meta({
          description:
            'The hashed id of the bank account (bank integration) the transaction was imported from',
          examples: ['AS3df3A'],
        })
        .exactOptional(),
      ninja_category_id: z
        .string()
        .meta({
          description: 'The hashed id of the mapped Invoice Ninja expense category',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      status_id: z
        .string()
        .meta({ description: 'The bank transaction status id', examples: ['1'] })
        .exactOptional(),
      participant: z
        .string()
        .meta({
          description: 'The counterparty account identifier from the bank feed',
          examples: ['DE89370400440532013000'],
        })
        .exactOptional(),
      participant_name: z
        .string()
        .meta({
          description: 'The counterparty name from the bank feed',
          examples: ['ACME Supplies'],
        })
        .exactOptional(),
      invoice_ids: z
        .string()
        .meta({
          description: 'Comma-separated hashed invoice ids matched to this transaction',
          examples: ['JxboYBLegw,JxboYBLeXX'],
        })
        .exactOptional(),
      expense_id: z
        .string()
        .meta({
          description: 'The hashed expense id created from this transaction',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      payment_id: z
        .string()
        .meta({
          description: 'The hashed payment id matched to this transaction',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({
          description: 'The hashed vendor id matched to this transaction',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      bank_transaction_rule_id: z
        .string()
        .meta({
          description: 'The hashed id of the rule that matched this transaction',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the bank transaction is deleted', examples: [false] })
        .exactOptional(),
      nordigen_transaction_id: z
        .string()
        .meta({
          description: 'The upstream Nordigen/GoCardless transaction id',
          examples: ['20220101-abc123'],
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({
          description: 'When the bank transaction was created, as a Unix timestamp in seconds',
          examples: [1434342123],
          readOnly: true,
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({
          description: 'When the bank transaction was last changed, as a Unix timestamp in seconds',
          examples: [1434342123],
          readOnly: true,
        })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
          examples: [1434342123],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(BankTransactionSchema).exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      transactions: z.array(
        z.object({
          id: z.string().meta({ description: 'The hashed id of the bank transaction' }),
          invoice_ids: z
            .string()
            .nullable()
            .meta({
              description: 'Comma separated hashed invoice ids to pay with a credit transaction',
            })
            .exactOptional(),
          payment_id: z
            .string()
            .nullable()
            .meta({ description: 'The hashed id of an existing payment to link' })
            .exactOptional(),
          expense_id: z
            .string()
            .nullable()
            .meta({
              description:
                'Comma separated hashed ids of existing expenses to link to a debit transaction',
            })
            .exactOptional(),
          vendor_id: z
            .string()
            .nullable()
            .meta({
              description: 'The hashed vendor id for the expense created from a debit transaction',
            })
            .exactOptional(),
          ninja_category_id: z
            .string()
            .nullable()
            .meta({ description: 'The hashed expense category id for the created expense' })
            .exactOptional(),
          client_id: z
            .string()
            .nullable()
            .meta({ description: 'The hashed client id for the created expense' })
            .exactOptional(),
          project_id: z
            .string()
            .nullable()
            .meta({ description: 'The hashed project id for the created expense' })
            .exactOptional(),
          should_be_invoiced: z
            .boolean()
            .meta({ description: 'Whether the created expense should be invoiced' })
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(
    z.object({
      data: z.array(BankTransactionSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      rows: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['id|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(BankTransactionRuleSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'The bank transaction rules hashed id',
          examples: ['AS3df3A'],
          readOnly: true,
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the transaction', examples: ['Rule 1'] })
        .exactOptional(),
      rules: z
        .array(BTRulesSchema)
        .meta({ description: 'A mapped collection of the sub rules for the BankTransactionRule' })
        .exactOptional(),
      auto_convert: z
        .boolean()
        .meta({
          description: 'Flags whether the rule converts the transaction automatically',
          examples: [true],
        })
        .exactOptional(),
      matches_on_all: z
        .boolean()
        .meta({
          description: 'Flags whether all subrules are required for the match',
          examples: [true],
        })
        .exactOptional(),
      applies_to: z
        .string()
        .meta({
          description: 'Flags whether the rule applies to a CREDIT or DEBIT',
          examples: ['CREDIT'],
        })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The client hashed id', examples: ['AS3df3A'] })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({ description: 'The vendor hashed id', examples: ['AS3df3A'] })
        .exactOptional(),
      category_id: z
        .string()
        .meta({ description: 'The category hashed id', examples: ['AS3df3A'] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({
          description: 'When the bank transaction rule was created, as a Unix timestamp in seconds',
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the bank transaction rule has been deleted' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({
          description:
            'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionRuleSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionRuleSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the transaction', examples: ['Rule 1'] })
        .exactOptional(),
      rules: z
        .array(BTRulesSchema)
        .meta({ description: 'A mapped collection of the sub rules for the BankTransactionRule' })
        .exactOptional(),
      auto_convert: z
        .boolean()
        .meta({
          description: 'Flags whether the rule converts the transaction automatically',
          examples: [true],
        })
        .exactOptional(),
      matches_on_all: z
        .boolean()
        .meta({
          description: 'Flags whether all subrules are required for the match',
          examples: [true],
        })
        .exactOptional(),
      applies_to: z
        .string()
        .meta({
          description: 'Flags whether the rule applies to a CREDIT or DEBIT',
          examples: ['CREDIT'],
        })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The client hashed id', examples: ['AS3df3A'] })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({ description: 'The vendor hashed id', examples: ['AS3df3A'] })
        .exactOptional(),
      category_id: z
        .string()
        .meta({ description: 'The category hashed id', examples: ['AS3df3A'] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({
          description: 'When the bank transaction rule was created, as a Unix timestamp in seconds',
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the bank transaction rule has been deleted' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({
          description:
            'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionRuleSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionRuleSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionRuleSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: BankTransactionRuleSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(BankTransactionRuleSchema).exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      rows: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      date_range: z
        .enum([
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
        ])
        .meta({
          description:
            'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
        })
        .exactOptional(),
      start_date: z.iso
        .date()
        .meta({ examples: ['2026-01-01'] })
        .exactOptional(),
      end_date: z.iso
        .date()
        .meta({ examples: ['2026-12-31'] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({
        currencies: z.record(z.string(), z.string()).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['currencies', 'start_date', 'end_date'].includes(key) ||
            z.object({}).safeParse(value).success,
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
  .input(z.object({}))
  .output(
    z
      .looseObject({
        currencies: z.record(z.string(), z.string()).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['currencies', 'start_date', 'end_date'].includes(key) ||
            z.object({}).safeParse(value).success,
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
  .input(z.object({}))
  .output(
    z
      .looseObject({ start_date: z.string().exactOptional(), end_date: z.string().exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['start_date', 'end_date'].includes(key) || z.object({}).safeParse(value).success,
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
  .input(z.object({}))
  .output(z.number())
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(ClientGatewayTokenSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(CompanySchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(CompanyUserSchema).exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanySchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanySchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanySchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanySchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanySchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanySchema.exactOptional() }))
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
  .input(
    z.object({
      company: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanySchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanySchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['label|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(CompanyGatewaySchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'The hashed id of the company gateway',
          examples: ['Opnel5aKBz'],
          readOnly: true,
        })
        .exactOptional(),
      gateway_key: z
        .string()
        .meta({ description: 'The gateway key (hash)', examples: ['2'] })
        .exactOptional(),
      gateway: GatewaySchema.exactOptional(),
      accepted_credit_cards: z
        .int()
        .meta({ description: 'Bitmask representation of cards', examples: [32] })
        .exactOptional(),
      require_billing_address: z
        .boolean()
        .meta({
          description: 'Determines if the the billing address is required prior to payment.',
          examples: [true],
        })
        .exactOptional(),
      require_shipping_address: z
        .boolean()
        .meta({
          description: 'Determines if the the billing address is required prior to payment.',
          examples: [true],
        })
        .exactOptional(),
      config: z
        .string()
        .meta({
          description: 'The configuration map for the gateway',
          examples: ['dfadsfdsafsafd'],
        })
        .exactOptional(),
      update_details: z
        .boolean()
        .meta({
          description: 'Determines if the client details should be updated.',
          examples: [true],
        })
        .exactOptional(),
      fees_and_limits: z
        .record(z.string(), FeesAndLimitsSchema)
        .meta({
          description: 'The fees and limits for the configured gateway, keyed by gateway type id',
        })
        .exactOptional(),
      always_show_required_fields: z
        .boolean()
        .meta({
          description:
            "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
        })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'When the gateway was created, as a Unix timestamp in seconds' })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({
          description:
            'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({
          description:
            'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({
          description:
            'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({
          description:
            'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the company gateway has been deleted' })
        .exactOptional(),
      label: z
        .string()
        .meta({
          description: "The name of this gateway configuration, defaults to the gateway's name",
        })
        .exactOptional(),
      require_client_name: z
        .boolean()
        .meta({
          description:
            'Whether the client must enter the client name before paying with this gateway',
        })
        .exactOptional(),
      require_client_phone: z
        .boolean()
        .meta({
          description:
            'Whether the client must enter the client phone number before paying with this gateway',
        })
        .exactOptional(),
      require_contact_email: z
        .boolean()
        .meta({
          description:
            'Whether the client must enter the contact email before paying with this gateway',
        })
        .exactOptional(),
      require_contact_name: z
        .boolean()
        .meta({
          description:
            'Whether the client must enter the contact name before paying with this gateway',
        })
        .exactOptional(),
      require_custom_value1: z
        .boolean()
        .meta({
          description:
            'Whether the client must fill in client custom field 1 before paying with this gateway',
        })
        .exactOptional(),
      require_custom_value2: z
        .boolean()
        .meta({
          description:
            'Whether the client must fill in client custom field 2 before paying with this gateway',
        })
        .exactOptional(),
      require_custom_value3: z
        .boolean()
        .meta({
          description:
            'Whether the client must fill in client custom field 3 before paying with this gateway',
        })
        .exactOptional(),
      require_custom_value4: z
        .boolean()
        .meta({
          description:
            'Whether the client must fill in client custom field 4 before paying with this gateway',
        })
        .exactOptional(),
      require_cvv: z
        .boolean()
        .meta({ description: "Whether the Authorize.net card form asks for the card's CVV" })
        .exactOptional(),
      require_postal_code: z
        .boolean()
        .meta({
          description:
            'Whether the client must enter a postal code before paying with this gateway',
        })
        .exactOptional(),
      require_zip: z
        .boolean()
        .meta({
          description:
            'Legacy flag, not used by the payment flow. require_postal_code is used instead',
        })
        .exactOptional(),
      settings: z
        .any()
        .meta({ description: 'Gateway settings that override the company settings' })
        .exactOptional(),
      show_billing_address: z
        .boolean()
        .meta({ description: 'Deprecated and not used. require_billing_address is used instead' })
        .exactOptional(),
      show_shipping_address: z
        .boolean()
        .meta({ description: 'Deprecated and not used. require_shipping_address is used instead' })
        .exactOptional(),
      test_mode: z
        .boolean()
        .meta({ description: 'Whether the gateway runs in test mode' })
        .exactOptional(),
      token_billing: z
        .string()
        .meta({ description: 'When card details are saved: always, optin, optout or off' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'When the gateway was last changed, as a Unix timestamp in seconds' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      gateway_key: z
        .string()
        .meta({ description: 'The gateway key (hash)', examples: ['2'] })
        .exactOptional(),
      gateway: GatewaySchema.exactOptional(),
      accepted_credit_cards: z
        .int()
        .meta({ description: 'Bitmask representation of cards', examples: [32] })
        .exactOptional(),
      require_billing_address: z
        .boolean()
        .meta({
          description: 'Determines if the the billing address is required prior to payment.',
          examples: [true],
        })
        .exactOptional(),
      require_shipping_address: z
        .boolean()
        .meta({
          description: 'Determines if the the billing address is required prior to payment.',
          examples: [true],
        })
        .exactOptional(),
      config: z
        .string()
        .meta({
          description: 'The configuration map for the gateway',
          examples: ['dfadsfdsafsafd'],
        })
        .exactOptional(),
      update_details: z
        .boolean()
        .meta({
          description: 'Determines if the client details should be updated.',
          examples: [true],
        })
        .exactOptional(),
      fees_and_limits: z
        .record(z.string(), FeesAndLimitsSchema)
        .meta({
          description: 'The fees and limits for the configured gateway, keyed by gateway type id',
        })
        .exactOptional(),
      always_show_required_fields: z
        .boolean()
        .meta({
          description:
            "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
        })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'When the gateway was created, as a Unix timestamp in seconds' })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({
          description:
            'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({
          description:
            'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({
          description:
            'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({
          description:
            'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the company gateway has been deleted' })
        .exactOptional(),
      label: z
        .string()
        .meta({
          description: "The name of this gateway configuration, defaults to the gateway's name",
        })
        .exactOptional(),
      require_client_name: z
        .boolean()
        .meta({
          description:
            'Whether the client must enter the client name before paying with this gateway',
        })
        .exactOptional(),
      require_client_phone: z
        .boolean()
        .meta({
          description:
            'Whether the client must enter the client phone number before paying with this gateway',
        })
        .exactOptional(),
      require_contact_email: z
        .boolean()
        .meta({
          description:
            'Whether the client must enter the contact email before paying with this gateway',
        })
        .exactOptional(),
      require_contact_name: z
        .boolean()
        .meta({
          description:
            'Whether the client must enter the contact name before paying with this gateway',
        })
        .exactOptional(),
      require_custom_value1: z
        .boolean()
        .meta({
          description:
            'Whether the client must fill in client custom field 1 before paying with this gateway',
        })
        .exactOptional(),
      require_custom_value2: z
        .boolean()
        .meta({
          description:
            'Whether the client must fill in client custom field 2 before paying with this gateway',
        })
        .exactOptional(),
      require_custom_value3: z
        .boolean()
        .meta({
          description:
            'Whether the client must fill in client custom field 3 before paying with this gateway',
        })
        .exactOptional(),
      require_custom_value4: z
        .boolean()
        .meta({
          description:
            'Whether the client must fill in client custom field 4 before paying with this gateway',
        })
        .exactOptional(),
      require_cvv: z
        .boolean()
        .meta({ description: "Whether the Authorize.net card form asks for the card's CVV" })
        .exactOptional(),
      require_postal_code: z
        .boolean()
        .meta({
          description:
            'Whether the client must enter a postal code before paying with this gateway',
        })
        .exactOptional(),
      require_zip: z
        .boolean()
        .meta({
          description:
            'Legacy flag, not used by the payment flow. require_postal_code is used instead',
        })
        .exactOptional(),
      settings: z
        .any()
        .meta({ description: 'Gateway settings that override the company settings' })
        .exactOptional(),
      show_billing_address: z
        .boolean()
        .meta({ description: 'Deprecated and not used. require_billing_address is used instead' })
        .exactOptional(),
      show_shipping_address: z
        .boolean()
        .meta({ description: 'Deprecated and not used. require_shipping_address is used instead' })
        .exactOptional(),
      test_mode: z
        .boolean()
        .meta({ description: 'Whether the gateway runs in test mode' })
        .exactOptional(),
      token_billing: z
        .string()
        .meta({ description: 'When card details are saved: always, optin, optout or off' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'When the gateway was last changed, as a Unix timestamp in seconds' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(CompanyGatewaySchema).exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(CompanyLedgerSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      include_static: z
        .string()
        .meta({ examples: ['include_static=true'] })
        .exactOptional(),
      clear_cache: z
        .string()
        .meta({ examples: ['clear_cache=true'] })
        .exactOptional(),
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['name|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(DesignSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The design hashed id', examples: ['AS3df3A'], readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The design name', examples: ['Beauty'] })
        .exactOptional(),
      design: z
        .object({
          includes: z
            .string()
            .meta({
              description:
                'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            })
            .exactOptional(),
          header: z
            .string()
            .meta({
              description:
                'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            })
            .exactOptional(),
          body: z
            .string()
            .meta({
              description:
                'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            })
            .exactOptional(),
          product: z
            .string()
            .meta({
              description:
                'Legacy product table section, kept for older designs. It is not used when the PDF is built',
            })
            .exactOptional(),
          task: z
            .string()
            .meta({
              description:
                'Legacy task table section, kept for older designs. It is not used when the PDF is built',
            })
            .exactOptional(),
          footer: z
            .string()
            .meta({
              description:
                'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            })
            .exactOptional(),
        })
        .meta({ description: 'The HTML sections of the design' })
        .exactOptional(),
      is_custom: z
        .boolean()
        .meta({
          description: 'Flag to determine if the design is a custom user design',
          examples: [true],
        })
        .exactOptional(),
      is_active: z
        .boolean()
        .meta({
          description: 'Flag to determine if the design is available for use',
          examples: [true],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Flag to determine if the design is deleted', examples: [true] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      entities: z
        .string()
        .meta({ description: 'A comma separated list of the entities the design can be used for' })
        .exactOptional(),
      is_free: z
        .boolean()
        .meta({
          description: 'Whether the design is one of the built-in free designs (ids 1 to 4)',
        })
        .exactOptional(),
      is_template: z
        .boolean()
        .meta({
          description:
            'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: DesignSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: DesignSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The design name', examples: ['Beauty'] })
        .exactOptional(),
      design: z
        .object({
          includes: z
            .string()
            .meta({
              description:
                'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            })
            .exactOptional(),
          header: z
            .string()
            .meta({
              description:
                'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            })
            .exactOptional(),
          body: z
            .string()
            .meta({
              description:
                'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            })
            .exactOptional(),
          product: z
            .string()
            .meta({
              description:
                'Legacy product table section, kept for older designs. It is not used when the PDF is built',
            })
            .exactOptional(),
          task: z
            .string()
            .meta({
              description:
                'Legacy task table section, kept for older designs. It is not used when the PDF is built',
            })
            .exactOptional(),
          footer: z
            .string()
            .meta({
              description:
                'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
            })
            .exactOptional(),
        })
        .meta({ description: 'The HTML sections of the design' })
        .exactOptional(),
      is_custom: z
        .boolean()
        .meta({
          description: 'Flag to determine if the design is a custom user design',
          examples: [true],
        })
        .exactOptional(),
      is_active: z
        .boolean()
        .meta({
          description: 'Flag to determine if the design is available for use',
          examples: [true],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Flag to determine if the design is deleted', examples: [true] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      entities: z
        .string()
        .meta({ description: 'A comma separated list of the entities the design can be used for' })
        .exactOptional(),
      is_free: z
        .boolean()
        .meta({
          description: 'Whether the design is one of the built-in free designs (ids 1 to 4)',
        })
        .exactOptional(),
      is_template: z
        .boolean()
        .meta({
          description:
            'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: DesignSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: DesignSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: DesignSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: DesignSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(DesignSchema).exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['created_at|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(DocumentSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      subject: z.string().meta({ description: 'The email subject' }).exactOptional(),
      body: z.string().meta({ description: 'The email body' }).exactOptional(),
      entity: z.string().meta({ description: 'The entity name' }),
      entity_id: z.string().meta({ description: 'The entity_id' }),
      cc_email: z
        .string()
        .meta({ description: "The email address of a user to be CC'd on the email" })
        .exactOptional(),
      template: z
        .enum([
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
        ])
        .meta({ description: 'The template required', examples: ['email_template_invoice'] }),
    }),
  )
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['name|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(ExpenseCategorySchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The expense hashed id', examples: ['Opnel5aKBz'], readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The expense category name', examples: ['Accounting'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['XS987sD'] })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({
          description: 'Flag determining whether the expense category has been deleted',
          examples: [true],
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'The updated at timestamp', examples: [2] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'The created at timestamp', examples: [2] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      color: z
        .string()
        .meta({ description: 'The colour of the category as a hex code' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExpenseCategorySchema.exactOptional() }))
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
  .output(z.object({ data: ExpenseCategorySchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: ExpenseCategorySchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      name: z
        .string()
        .meta({ description: 'The expense category name', examples: ['Accounting'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['XS987sD'] })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({
          description: 'Flag determining whether the expense category has been deleted',
          examples: [true],
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'The updated at timestamp', examples: [2] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'The created at timestamp', examples: [2] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      color: z
        .string()
        .meta({ description: 'The colour of the category as a hex code' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExpenseCategorySchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: ExpenseCategorySchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: ExpenseCategorySchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(ExpenseCategorySchema).exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['date|desc', 'amount|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(ExpenseSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExpenseSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExpenseSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExpenseSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExpenseSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExpenseSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExpenseSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(ExpenseSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExpenseSchema.exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional(), url: z.string().exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['id|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(GroupSettingSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The group setting hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the group', examples: ['A groupies group'] })
        .exactOptional(),
      settings: z
        .object({})
        .meta({ description: 'The settings object', examples: [{}] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'When the group setting was created, as a Unix timestamp in seconds' })
        .exactOptional(),
      documents: z
        .array(DocumentSchema)
        .meta({ description: 'The documents attached to the group setting' })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the group setting has been deleted' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({
          description: 'When the group setting was last changed, as a Unix timestamp in seconds',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: GroupSettingSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: GroupSettingSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: GroupSettingSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the group', examples: ['A groupies group'] })
        .exactOptional(),
      settings: z
        .object({})
        .meta({ description: 'The settings object', examples: [{}] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'When the group setting was created, as a Unix timestamp in seconds' })
        .exactOptional(),
      documents: z
        .array(DocumentSchema)
        .meta({ description: 'The documents attached to the group setting' })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the group setting has been deleted' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({
          description: 'When the group setting was last changed, as a Unix timestamp in seconds',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: GroupSettingSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: GroupSettingSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: GroupSettingSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(GroupSettingSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: GroupSettingSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      hash: z
        .string()
        .meta({
          description:
            'Unique reference to the uploaded file(s), required for the subsequent import call.',
          examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
        })
        .exactOptional(),
      mappings: z
        .record(
          z.string(),
          z.object({
            available: z
              .array(z.string())
              .meta({
                description: 'System fields available for mapping.',
                examples: [
                  ['invoice.number', 'invoice.amount', 'client.name', 'item.quantity', 'item.cost'],
                ],
              })
              .exactOptional(),
            headers: z
              .array(z.array(z.string()))
              .meta({
                description:
                  'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
                examples: [
                  [
                    ['Client Name', 'Invoice Number', 'Amount'],
                    ['Acme Corp', 'INV-001', '1500.00'],
                  ],
                ],
              })
              .exactOptional(),
            hints: z
              .array(z.int().nullable())
              .meta({
                description:
                  'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
                examples: [[4, 0, 2]],
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'An object keyed by entity type containing field mapping data for each uploaded CSV.',
        })
        .exactOptional(),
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      hash: z
        .string()
        .meta({
          description: 'The unique file reference returned by the preimport endpoint.',
          examples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
        }),
      import_type: z
        .string()
        .meta({ description: 'The source format of the import.', examples: ['csv'] }),
      skip_header: z
        .boolean()
        .default(true)
        .meta({
          description:
            'When true, the first row of the CSV is treated as a header row and skipped during import.',
          examples: [true],
        })
        .exactOptional(),
      column_map: z
        .record(
          z.string(),
          z.object({
            mapping: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
                examples: [
                  {
                    '0': 'client.name',
                    '1': 'client.email',
                    '2': '',
                    '3': 'invoice.number',
                    '4': 'invoice.amount',
                  },
                ],
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
        }),
    }),
  )
  .output(
    z.object({
      message: z
        .string()
        .meta({ examples: ["Your import has started, we'll send you an email once it completes."] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ license_key: z.string(), product_id: z.string() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
  .input(z.object({ company: z.string() }))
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
  .input(z.object({ company: z.string() }))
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
    z.object({
      context: z
        .string()
        .meta({
          description: 'What the token is for, stored with it and returned when it is redeemed',
        }),
      platform: z
        .enum(['flutter_native', 'flutter_web', 'react'])
        .nullable()
        .meta({ description: 'The client app requesting the token' })
        .exactOptional(),
      institution_id: z
        .string()
        .meta({ description: 'Bank institution id, for bank integration tokens' })
        .exactOptional(),
    }),
  )
  .output(z.object({ hash: z.string().exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['number_of_days|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PaymentTermSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      num_days: z
        .int()
        .meta({ description: 'The payment term length in days', examples: [1] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The payment term length in string format', examples: ['NET 1'] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      id: z.string().meta({ description: 'The payment term hashed id' }).exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the payment term has been deleted' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentTermSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentTermSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentTermSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      num_days: z
        .int()
        .meta({ description: 'The payment term length in days', examples: [1] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The payment term length in string format', examples: ['NET 1'] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the payment term has been deleted' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentTermSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentTermSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentTermSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(PaymentTermSchema).exactOptional() }))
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
  .output(
    z.object({ company_name: z.string().exactOptional(), user_name: z.string().exactOptional() }),
  )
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
    z.object({
      system_health: z.boolean().exactOptional(),
      extensions: z.array(z.any()).exactOptional(),
      php_version: z
        .object({
          minimum_php_version: z.string().exactOptional(),
          current_php_version: z.string().exactOptional(),
          current_php_cli_version: z.string().exactOptional(),
          is_okay: z.boolean().exactOptional(),
          memory_limit: z.string().exactOptional(),
        })
        .exactOptional(),
      env_writable: z.boolean().exactOptional(),
      simple_db_check: z.boolean().exactOptional(),
      cache_enabled: z.boolean().exactOptional(),
      phantom_enabled: z.boolean().exactOptional(),
      exec: z.boolean().exactOptional(),
      open_basedir: z.boolean().exactOptional(),
      mail_mailer: z.string().exactOptional(),
      flutter_renderer: z.string().exactOptional(),
      pdf_engine: z.string().exactOptional(),
      queue: z.string().exactOptional(),
      queue_data: z
        .object({
          failed: z.int().exactOptional(),
          pending: z.int().exactOptional(),
          last_error: z.string().exactOptional(),
        })
        .exactOptional(),
      jobs_pending: z.int().exactOptional(),
      trailing_slash: z.boolean().exactOptional(),
      file_permissions: z.string().exactOptional(),
      exchange_rate_api_not_configured: z.boolean().exactOptional(),
      api_version: z.string().exactOptional(),
      is_docker: z.boolean().exactOptional(),
      pending_migrations: z.boolean().exactOptional(),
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
  .output(z.object({ last_error: z.string().exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      entity: z
        .enum(['invoice', 'quote', 'credit', 'recurring_invoice'])
        .meta({ description: 'The entity type to render' })
        .exactOptional(),
      entity_id: z
        .string()
        .meta({
          description: 'The hashed id of the entity to render; -1 or absent renders a blank entity',
        })
        .exactOptional(),
      design: z
        .object({})
        .meta({
          description:
            'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        })
        .exactOptional(),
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
    z.object({
      entity: z
        .literal('purchase_order')
        .meta({ description: 'The entity type to render' })
        .exactOptional(),
      entity_id: z
        .string()
        .meta({
          description:
            'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
        })
        .exactOptional(),
      design: z
        .object({})
        .meta({
          description:
            'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
        })
        .exactOptional(),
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['next_send_date|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(RecurringExpenseSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(RecurringExpenseSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['number|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(RecurringQuoteSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'The hashed id of the recurring quote',
          examples: ['Opnel5aKBz'],
          readOnly: true,
        })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      status_id: z
        .string()
        .meta({ description: 'The quote status variable', examples: ['4'] })
        .exactOptional(),
      frequency_id: z
        .string()
        .meta({ description: 'The recurring quote frequency', examples: ['4'] })
        .exactOptional(),
      remaining_cycles: z
        .int()
        .meta({ description: 'The number of quotes left to be generated', examples: [4] })
        .exactOptional(),
      number: z
        .string()
        .meta({
          description:
            'The recurringquote number - is a unique alpha numeric number per quote per company',
          examples: ['INV_101'],
        })
        .exactOptional(),
      po_number: z
        .string()
        .meta({
          description: 'The purchase order associated with this recurring quote',
          examples: ['PO-1234'],
        })
        .exactOptional(),
      terms: z
        .string()
        .meta({ description: 'The quote terms', examples: ['These are quote terms'] })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'The public notes of the quote',
          examples: ['These are some public notes'],
        })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'The private notes of the quote',
          examples: ['These are some private notes'],
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({ description: 'The quote footer notes', examples: [''] })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'A custom field value', examples: ['2022-10-01'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Something custom'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'A custom field value', examples: [''] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'A custom field value', examples: [''] })
        .exactOptional(),
      tax_name1: z
        .string()
        .meta({ description: 'The tax name', examples: [''] })
        .exactOptional(),
      tax_name2: z
        .string()
        .meta({ description: 'The tax name', examples: [''] })
        .exactOptional(),
      tax_rate1: z
        .float32()
        .meta({ description: 'The tax rate', examples: [10] })
        .exactOptional(),
      tax_rate2: z
        .float32()
        .meta({ description: 'The tax rate', examples: [10] })
        .exactOptional(),
      tax_name3: z
        .string()
        .meta({ description: 'The tax name', examples: [''] })
        .exactOptional(),
      tax_rate3: z
        .float32()
        .meta({ description: 'The tax rate', examples: [10] })
        .exactOptional(),
      total_taxes: z
        .float32()
        .meta({ description: 'The total taxes for the quote', examples: [10] })
        .exactOptional(),
      line_items: z
        .array(InvoiceItemSchema)
        .meta({ description: 'An array of objects which define the line items of the quote' })
        .exactOptional(),
      amount: z
        .float32()
        .meta({ description: 'The quote amount', examples: [10] })
        .exactOptional(),
      balance: z
        .float32()
        .meta({ description: 'The quote balance', examples: [10] })
        .exactOptional(),
      paid_to_date: z
        .float32()
        .meta({ description: 'The amount paid on the quote to date', examples: [10] })
        .exactOptional(),
      discount: z
        .float32()
        .meta({
          description: 'The quote discount, can be an amount or a percentage',
          examples: [10],
        })
        .exactOptional(),
      partial: z
        .float32()
        .meta({ description: 'The deposit/partial amount', examples: [10] })
        .exactOptional(),
      is_amount_discount: z
        .boolean()
        .meta({
          description: 'Flag determining if the discount is an amount or a percentage',
          examples: [true],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Defines if the quote has been deleted', examples: [true] })
        .exactOptional(),
      uses_inclusive_taxes: z
        .boolean()
        .meta({
          description: 'Defines the type of taxes used as either inclusive or exclusive',
          examples: [true],
        })
        .exactOptional(),
      date: z
        .string()
        .meta({
          description: 'The date of the recurring quote, an empty string when not set',
          examples: ['1994-07-30'],
        })
        .exactOptional(),
      last_sent_date: z
        .string()
        .meta({
          description:
            'The date the last quote was generated and sent, an empty string when not set',
          examples: ['1994-07-30'],
        })
        .exactOptional(),
      next_send_date: z
        .string()
        .meta({
          description:
            'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
          examples: ['1994-07-30'],
        })
        .exactOptional(),
      partial_due_date: z
        .string()
        .meta({
          description: 'The due date for the deposit/partial amount, an empty string when not set',
          examples: ['1994-07-30'],
        })
        .exactOptional(),
      due_date: z
        .string()
        .meta({
          description:
            'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
          examples: ['1994-07-30'],
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [1434342123] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [1434342123] })
        .exactOptional(),
      custom_surcharge1: z
        .float32()
        .meta({ description: 'First Custom Surcharge', examples: [10] })
        .exactOptional(),
      custom_surcharge2: z
        .float32()
        .meta({ description: 'Second Custom Surcharge', examples: [10] })
        .exactOptional(),
      custom_surcharge3: z
        .float32()
        .meta({ description: 'Third Custom Surcharge', examples: [10] })
        .exactOptional(),
      custom_surcharge4: z
        .float32()
        .meta({ description: 'Fourth Custom Surcharge', examples: [10] })
        .exactOptional(),
      custom_surcharge_tax1: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax2: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax3: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax4: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      auto_bill: z
        .string()
        .meta({
          description:
            "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
        })
        .exactOptional(),
      auto_bill_enabled: z
        .boolean()
        .meta({ description: 'True when auto_bill is always or optout' })
        .exactOptional(),
      created_at: z
        .int()
        .meta({
          description: 'When the recurring quote was created, as a Unix timestamp in seconds',
        })
        .exactOptional(),
      design_id: z
        .string()
        .meta({
          description:
            'The hashed id of the design used to render the quotes this recurring quote generates',
        })
        .exactOptional(),
      documents: z
        .array(DocumentSchema)
        .meta({ description: 'The documents attached to the recurring quote' })
        .exactOptional(),
      due_date_days: z
        .string()
        .meta({
          description:
            "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
        })
        .exactOptional(),
      entity_type: z
        .string()
        .meta({ description: 'The type of the record, always "recurringQuote"' })
        .exactOptional(),
      exchange_rate: z
        .number()
        .meta({
          description: 'The exchange rate between the client currency and the company currency',
        })
        .exactOptional(),
      has_expenses: z
        .boolean()
        .meta({
          description:
            'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
        })
        .exactOptional(),
      has_tasks: z
        .boolean()
        .meta({
          description:
            'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
        })
        .exactOptional(),
      invitations: z
        .array(z.object({}))
        .meta({ description: 'The invitations of the recurring quote' })
        .exactOptional(),
      project_id: z
        .string()
        .meta({
          description: 'The hashed id of the project the recurring quote belongs to; empty if none',
        })
        .exactOptional(),
      recurring_dates: z
        .array(z.object({}))
        .meta({ description: 'The upcoming dates quotes are generated on' })
        .exactOptional(),
      subscription_id: z
        .string()
        .meta({ description: 'The hashed id of the subscription that created the recurring quote' })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({
          description: 'The hashed id of the vendor linked to the recurring quote; empty if none',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      status_id: z
        .string()
        .meta({ description: 'The quote status variable', examples: ['4'] })
        .exactOptional(),
      frequency_id: z
        .string()
        .meta({ description: 'The recurring quote frequency', examples: ['4'] })
        .exactOptional(),
      remaining_cycles: z
        .int()
        .meta({ description: 'The number of quotes left to be generated', examples: [4] })
        .exactOptional(),
      number: z
        .string()
        .meta({
          description:
            'The recurringquote number - is a unique alpha numeric number per quote per company',
          examples: ['INV_101'],
        })
        .exactOptional(),
      po_number: z
        .string()
        .meta({
          description: 'The purchase order associated with this recurring quote',
          examples: ['PO-1234'],
        })
        .exactOptional(),
      terms: z
        .string()
        .meta({ description: 'The quote terms', examples: ['These are quote terms'] })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'The public notes of the quote',
          examples: ['These are some public notes'],
        })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'The private notes of the quote',
          examples: ['These are some private notes'],
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({ description: 'The quote footer notes', examples: [''] })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'A custom field value', examples: ['2022-10-01'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Something custom'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'A custom field value', examples: [''] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'A custom field value', examples: [''] })
        .exactOptional(),
      tax_name1: z
        .string()
        .meta({ description: 'The tax name', examples: [''] })
        .exactOptional(),
      tax_name2: z
        .string()
        .meta({ description: 'The tax name', examples: [''] })
        .exactOptional(),
      tax_rate1: z
        .float32()
        .meta({ description: 'The tax rate', examples: [10] })
        .exactOptional(),
      tax_rate2: z
        .float32()
        .meta({ description: 'The tax rate', examples: [10] })
        .exactOptional(),
      tax_name3: z
        .string()
        .meta({ description: 'The tax name', examples: [''] })
        .exactOptional(),
      tax_rate3: z
        .float32()
        .meta({ description: 'The tax rate', examples: [10] })
        .exactOptional(),
      total_taxes: z
        .float32()
        .meta({ description: 'The total taxes for the quote', examples: [10] })
        .exactOptional(),
      line_items: z
        .array(InvoiceItemSchema)
        .meta({ description: 'An array of objects which define the line items of the quote' })
        .exactOptional(),
      amount: z
        .float32()
        .meta({ description: 'The quote amount', examples: [10] })
        .exactOptional(),
      balance: z
        .float32()
        .meta({ description: 'The quote balance', examples: [10] })
        .exactOptional(),
      paid_to_date: z
        .float32()
        .meta({ description: 'The amount paid on the quote to date', examples: [10] })
        .exactOptional(),
      discount: z
        .float32()
        .meta({
          description: 'The quote discount, can be an amount or a percentage',
          examples: [10],
        })
        .exactOptional(),
      partial: z
        .float32()
        .meta({ description: 'The deposit/partial amount', examples: [10] })
        .exactOptional(),
      is_amount_discount: z
        .boolean()
        .meta({
          description: 'Flag determining if the discount is an amount or a percentage',
          examples: [true],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Defines if the quote has been deleted', examples: [true] })
        .exactOptional(),
      uses_inclusive_taxes: z
        .boolean()
        .meta({
          description: 'Defines the type of taxes used as either inclusive or exclusive',
          examples: [true],
        })
        .exactOptional(),
      date: z
        .string()
        .meta({
          description: 'The date of the recurring quote, an empty string when not set',
          examples: ['1994-07-30'],
        })
        .exactOptional(),
      last_sent_date: z
        .string()
        .meta({
          description:
            'The date the last quote was generated and sent, an empty string when not set',
          examples: ['1994-07-30'],
        })
        .exactOptional(),
      next_send_date: z
        .string()
        .meta({
          description:
            'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
          examples: ['1994-07-30'],
        })
        .exactOptional(),
      partial_due_date: z
        .string()
        .meta({
          description: 'The due date for the deposit/partial amount, an empty string when not set',
          examples: ['1994-07-30'],
        })
        .exactOptional(),
      due_date: z
        .string()
        .meta({
          description:
            'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
          examples: ['1994-07-30'],
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [1434342123] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [1434342123] })
        .exactOptional(),
      custom_surcharge1: z
        .float32()
        .meta({ description: 'First Custom Surcharge', examples: [10] })
        .exactOptional(),
      custom_surcharge2: z
        .float32()
        .meta({ description: 'Second Custom Surcharge', examples: [10] })
        .exactOptional(),
      custom_surcharge3: z
        .float32()
        .meta({ description: 'Third Custom Surcharge', examples: [10] })
        .exactOptional(),
      custom_surcharge4: z
        .float32()
        .meta({ description: 'Fourth Custom Surcharge', examples: [10] })
        .exactOptional(),
      custom_surcharge_tax1: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax2: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax3: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax4: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      auto_bill: z
        .string()
        .meta({
          description:
            "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
        })
        .exactOptional(),
      auto_bill_enabled: z
        .boolean()
        .meta({ description: 'True when auto_bill is always or optout' })
        .exactOptional(),
      created_at: z
        .int()
        .meta({
          description: 'When the recurring quote was created, as a Unix timestamp in seconds',
        })
        .exactOptional(),
      design_id: z
        .string()
        .meta({
          description:
            'The hashed id of the design used to render the quotes this recurring quote generates',
        })
        .exactOptional(),
      documents: z
        .array(DocumentSchema)
        .meta({ description: 'The documents attached to the recurring quote' })
        .exactOptional(),
      due_date_days: z
        .string()
        .meta({
          description:
            "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
        })
        .exactOptional(),
      entity_type: z
        .string()
        .meta({ description: 'The type of the record, always "recurringQuote"' })
        .exactOptional(),
      exchange_rate: z
        .number()
        .meta({
          description: 'The exchange rate between the client currency and the company currency',
        })
        .exactOptional(),
      has_expenses: z
        .boolean()
        .meta({
          description:
            'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
        })
        .exactOptional(),
      has_tasks: z
        .boolean()
        .meta({
          description:
            'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
        })
        .exactOptional(),
      invitations: z
        .array(z.object({}))
        .meta({ description: 'The invitations of the recurring quote' })
        .exactOptional(),
      project_id: z
        .string()
        .meta({
          description: 'The hashed id of the project the recurring quote belongs to; empty if none',
        })
        .exactOptional(),
      recurring_dates: z
        .array(z.object({}))
        .meta({ description: 'The upcoming dates quotes are generated on' })
        .exactOptional(),
      subscription_id: z
        .string()
        .meta({ description: 'The hashed id of the subscription that created the recurring quote' })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({
          description: 'The hashed id of the vendor linked to the recurring quote; empty if none',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(RecurringQuoteSchema).exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2000-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
  .input(z.object({ hash: z.string() }))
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
  .input(z.object({ hash: z.string() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      industries: z.array(TagAssignmentSchema).exactOptional(),
      countries: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            capital: z.string().nullable().exactOptional(),
            citizenship: z.string().exactOptional(),
            country_code: z.string().exactOptional(),
            currency: z.string().nullable().exactOptional(),
            currency_code: z.string().nullable().exactOptional(),
            currency_sub_unit: z.string().nullable().exactOptional(),
            full_name: z.string().nullable().exactOptional(),
            iso_3166_2: z.string().exactOptional(),
            iso_3166_3: z.string().exactOptional(),
            name: z.string().exactOptional(),
            region_code: z.string().exactOptional(),
            sub_region_code: z.string().exactOptional(),
            eea: z.boolean().exactOptional(),
            swap_postal_code: z.boolean().exactOptional(),
            swap_currency_symbol: z.boolean().exactOptional(),
            thousand_separator: z.string().exactOptional(),
            decimal_separator: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      payment_types: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            gateway_type_id: z.int().nullable().exactOptional(),
          }),
        )
        .exactOptional(),
      languages: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            locale: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      currencies: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            symbol: z.string().exactOptional(),
            precision: z.int().exactOptional(),
            thousand_separator: z.string().exactOptional(),
            decimal_separator: z.string().exactOptional(),
            code: z.string().exactOptional(),
            swap_currency_symbol: z.boolean().exactOptional(),
            exchange_rate: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
      sizes: z.array(TagAssignmentSchema).exactOptional(),
      datetime_formats: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            format: z.string().exactOptional(),
            format_moment: z.string().exactOptional(),
            format_dart: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      gateways: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            key: z.string().exactOptional(),
            provider: z.string().exactOptional(),
            visible: z.boolean().exactOptional(),
            sort_order: z.int().exactOptional(),
            site_url: z.string().nullable().exactOptional(),
            is_offsite: z.boolean().exactOptional(),
            is_secure: z.boolean().exactOptional(),
            fields: z.string().exactOptional(),
            default_gateway_type_id: z.string().exactOptional(),
            created_at: z.int().exactOptional(),
            updated_at: z.int().exactOptional(),
            options: z.any().exactOptional(),
          }),
        )
        .exactOptional(),
      timezones: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            location: z.string().exactOptional(),
            utc_offset: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
      date_formats: z
        .array(
          z.object({
            id: z.string().exactOptional(),
            format: z.string().exactOptional(),
            format_moment: z.string().exactOptional(),
            format_dart: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      templates: z
        .object({
          invoice: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          quote: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          payment: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          payment_failed: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          quote_reminder1: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          reminder1: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          reminder2: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          reminder3: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          reminder_endless: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          statement: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          purchase_order: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
          partial_payment: z
            .object({ subject: z.string().exactOptional(), body: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      bulk_updates: z
        .object({
          client: z.array(z.string()).exactOptional(),
          expense: z.array(z.string()).exactOptional(),
          recurring_invoice: z.array(z.string()).exactOptional(),
          task: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
      license_key: z
        .xor([z.string(), z.literal(false)])
        .meta({
          description: 'Self-hosted only: the configured license key, or false when none is set',
        })
        .exactOptional(),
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['created_at|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(SubscriptionSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'Unique identifier for the subscription',
          examples: ['Opnel5aKBz'],
          readOnly: true,
        })
        .exactOptional(),
      user_id: z
        .string()
        .meta({
          description: 'Unique identifier for the user associated with the subscription',
          examples: ['Ua6Rw4pVbS'],
        })
        .exactOptional(),
      frequency_id: z
        .string()
        .meta({ description: 'integer const representation of the frequency', examples: ['1'] })
        .exactOptional(),
      auto_bill: z
        .string()
        .meta({ description: 'enum setting', examples: ['always'] })
        .exactOptional(),
      promo_code: z
        .string()
        .meta({
          description: 'Promotional code applied to the subscription',
          examples: ['PROMOCODE4U'],
        })
        .exactOptional(),
      promo_discount: z
        .number()
        .meta({
          description: 'Discount percentage or amount applied to the subscription',
          examples: [10],
        })
        .exactOptional(),
      is_amount_discount: z
        .boolean()
        .meta({ description: 'Indicates whether the discount is a fixed amount', examples: [true] })
        .exactOptional(),
      allow_cancellation: z
        .boolean()
        .meta({
          description: 'Indicates whether the subscription can be cancelled',
          examples: [true],
        })
        .exactOptional(),
      per_seat_enabled: z
        .boolean()
        .meta({
          description: 'Indicates whether the subscription pricing is per seat',
          examples: [true],
        })
        .exactOptional(),
      currency_id: z
        .string()
        .meta({
          description:
            'Unique identifier for the currency used in the subscription, an empty string when not set',
          examples: ['1'],
        })
        .exactOptional(),
      max_seats_limit: z
        .int()
        .meta({
          description: 'Maximum number of seats allowed for the subscription',
          examples: [100],
        })
        .exactOptional(),
      trial_enabled: z
        .boolean()
        .meta({
          description: 'Indicates whether the subscription has a trial period',
          examples: [true],
        })
        .exactOptional(),
      trial_duration: z
        .int()
        .meta({ description: 'Duration of the trial period in days', examples: [14] })
        .exactOptional(),
      allow_query_overrides: z
        .boolean()
        .meta({
          description: 'Indicates whether query overrides are allowed for the subscription',
          examples: [true],
        })
        .exactOptional(),
      allow_plan_changes: z
        .boolean()
        .meta({
          description: 'Indicates whether plan changes are allowed for the subscription',
          examples: [true],
        })
        .exactOptional(),
      refund_period: z
        .int()
        .meta({
          description: 'Number of days within which refunds can be requested',
          examples: [30],
        })
        .exactOptional(),
      webhook_configuration: z
        .any()
        .meta({
          description:
            'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({
          description: 'Indicates whether the subscription has been deleted',
          examples: [false],
        })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [1434342123] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({
          description: 'The hashed id of the user the subscription is assigned to; empty if none',
        })
        .exactOptional(),
      company_id: z
        .string()
        .meta({ description: 'The hashed id of the company the subscription belongs to' })
        .exactOptional(),
      group_id: z
        .string()
        .meta({
          description: 'The hashed id of the group settings applied to clients who subscribe',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the subscription, shown in the billing portal' })
        .exactOptional(),
      optional_product_ids: z
        .string()
        .meta({
          description: 'A comma separated list of the hashed ids of optional one-off products',
        })
        .exactOptional(),
      optional_recurring_product_ids: z
        .string()
        .meta({
          description: 'A comma separated list of the hashed ids of optional recurring products',
        })
        .exactOptional(),
      plan_map: z
        .string()
        .meta({ description: 'Deprecated, always an empty string' })
        .exactOptional(),
      price: z
        .number()
        .meta({
          description: 'The price charged in the billing portal when no promo code is applied',
        })
        .exactOptional(),
      product_ids: z
        .string()
        .meta({ description: 'A comma separated list of the hashed ids of one-off products' })
        .exactOptional(),
      promo_price: z
        .number()
        .meta({
          description: 'The price charged in the billing portal once the promo_code is entered',
        })
        .exactOptional(),
      purchase_page: z
        .string()
        .meta({ description: 'The client portal URL to purchase the subscription' })
        .exactOptional(),
      recurring_product_ids: z
        .string()
        .meta({ description: 'A comma separated list of the hashed ids of recurring products' })
        .exactOptional(),
      registration_required: z
        .boolean()
        .meta({ description: 'Whether clients have to register before purchasing' })
        .exactOptional(),
      remaining_cycles: z
        .int()
        .meta({ description: 'The number of billing cycles, -1 for endless' })
        .exactOptional(),
      steps: z
        .string()
        .meta({
          description:
            'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
        })
        .exactOptional(),
      use_inventory_management: z
        .boolean()
        .meta({
          description:
            'Whether the billing portal checks product stock and blocks products that are out of stock',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({
          description: 'Unique identifier for the user associated with the subscription',
          examples: ['Ua6Rw4pVbS'],
        })
        .exactOptional(),
      frequency_id: z
        .string()
        .meta({ description: 'integer const representation of the frequency', examples: ['1'] })
        .exactOptional(),
      auto_bill: z
        .string()
        .meta({ description: 'enum setting', examples: ['always'] })
        .exactOptional(),
      promo_code: z
        .string()
        .meta({
          description: 'Promotional code applied to the subscription',
          examples: ['PROMOCODE4U'],
        })
        .exactOptional(),
      promo_discount: z
        .number()
        .meta({
          description: 'Discount percentage or amount applied to the subscription',
          examples: [10],
        })
        .exactOptional(),
      is_amount_discount: z
        .boolean()
        .meta({ description: 'Indicates whether the discount is a fixed amount', examples: [true] })
        .exactOptional(),
      allow_cancellation: z
        .boolean()
        .meta({
          description: 'Indicates whether the subscription can be cancelled',
          examples: [true],
        })
        .exactOptional(),
      per_seat_enabled: z
        .boolean()
        .meta({
          description: 'Indicates whether the subscription pricing is per seat',
          examples: [true],
        })
        .exactOptional(),
      currency_id: z
        .string()
        .meta({
          description:
            'Unique identifier for the currency used in the subscription, an empty string when not set',
          examples: ['1'],
        })
        .exactOptional(),
      max_seats_limit: z
        .int()
        .meta({
          description: 'Maximum number of seats allowed for the subscription',
          examples: [100],
        })
        .exactOptional(),
      trial_enabled: z
        .boolean()
        .meta({
          description: 'Indicates whether the subscription has a trial period',
          examples: [true],
        })
        .exactOptional(),
      trial_duration: z
        .int()
        .meta({ description: 'Duration of the trial period in days', examples: [14] })
        .exactOptional(),
      allow_query_overrides: z
        .boolean()
        .meta({
          description: 'Indicates whether query overrides are allowed for the subscription',
          examples: [true],
        })
        .exactOptional(),
      allow_plan_changes: z
        .boolean()
        .meta({
          description: 'Indicates whether plan changes are allowed for the subscription',
          examples: [true],
        })
        .exactOptional(),
      refund_period: z
        .int()
        .meta({
          description: 'Number of days within which refunds can be requested',
          examples: [30],
        })
        .exactOptional(),
      webhook_configuration: z
        .any()
        .meta({
          description:
            'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({
          description: 'Indicates whether the subscription has been deleted',
          examples: [false],
        })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [1434342123] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({
          description: 'The hashed id of the user the subscription is assigned to; empty if none',
        })
        .exactOptional(),
      company_id: z
        .string()
        .meta({ description: 'The hashed id of the company the subscription belongs to' })
        .exactOptional(),
      group_id: z
        .string()
        .meta({
          description: 'The hashed id of the group settings applied to clients who subscribe',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the subscription, shown in the billing portal' })
        .exactOptional(),
      optional_product_ids: z
        .string()
        .meta({
          description: 'A comma separated list of the hashed ids of optional one-off products',
        })
        .exactOptional(),
      optional_recurring_product_ids: z
        .string()
        .meta({
          description: 'A comma separated list of the hashed ids of optional recurring products',
        })
        .exactOptional(),
      plan_map: z
        .string()
        .meta({ description: 'Deprecated, always an empty string' })
        .exactOptional(),
      price: z
        .number()
        .meta({
          description: 'The price charged in the billing portal when no promo code is applied',
        })
        .exactOptional(),
      product_ids: z
        .string()
        .meta({ description: 'A comma separated list of the hashed ids of one-off products' })
        .exactOptional(),
      promo_price: z
        .number()
        .meta({
          description: 'The price charged in the billing portal once the promo_code is entered',
        })
        .exactOptional(),
      purchase_page: z
        .string()
        .meta({ description: 'The client portal URL to purchase the subscription' })
        .exactOptional(),
      recurring_product_ids: z
        .string()
        .meta({ description: 'A comma separated list of the hashed ids of recurring products' })
        .exactOptional(),
      registration_required: z
        .boolean()
        .meta({ description: 'Whether clients have to register before purchasing' })
        .exactOptional(),
      remaining_cycles: z
        .int()
        .meta({ description: 'The number of billing cycles, -1 for endless' })
        .exactOptional(),
      steps: z
        .string()
        .meta({
          description:
            'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
        })
        .exactOptional(),
      use_inventory_management: z
        .boolean()
        .meta({
          description:
            'Whether the billing portal checks product stock and blocks products that are out of stock',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SubscriptionSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(SubscriptionSchema).exactOptional() }))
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
  .input(
    z.object({ message: z.string().meta({ description: 'The support message' }).exactOptional() }),
  )
  .output(z.array(z.string().meta({ description: 'Server response', examples: ['success'] })))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['created_at|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(SystemLogSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
  .output(z.object({ data: z.array(TaskSchedulerSchema).exactOptional() }))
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
  .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      paused: z
        .boolean()
        .meta({ description: 'The scheduler paused state', examples: [false] })
        .exactOptional(),
      repeat_every: z
        .string()
        .meta({ description: 'Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)', examples: ['DAY'] })
        .exactOptional(),
      start_from: z
        .int()
        .meta({
          description: 'Timestamp when we should start the scheduler, default is today',
          examples: [1652898504],
        })
        .exactOptional(),
      job: z
        .string()
        .meta({
          description: 'Job, we can find list of available jobs in Scheduler model',
          examples: ['create_credit_report'],
        })
        .exactOptional(),
      date_range: z
        .string()
        .meta({
          description: 'The string representation of the date range of data to be returned',
          examples: ['last7'],
        })
        .exactOptional(),
      date_key: z
        .string()
        .meta({ description: 'The date column to search between.', examples: ['created_at'] })
        .exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date to search between', examples: ['2022-10-31'] })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The end date to search between', examples: ['2022-10-31'] })
        .exactOptional(),
      report_keys: z
        .array(
          z
            .string()
            .meta({ description: 'Array of Keys to export', examples: ["['name','date']"] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(TaskSchedulerSchema).exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['sort_order|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(TaskStatusSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'The task status hashed id',
          examples: ['Opnel5aKBz'],
          readOnly: true,
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The task status name', examples: ['Backlog'] })
        .exactOptional(),
      color: z
        .string()
        .meta({ description: 'The task status color - hex value', examples: ['#000000'] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({
          description: 'A boolean flag determining if the task status has been deleted',
          examples: [true],
          readOnly: true,
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
        .exactOptional(),
      status_order: z
        .int()
        .nullable()
        .meta({
          description: 'The sort order of the status, null when the statuses have not been sorted',
          examples: [1],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskStatusSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskStatusSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskStatusSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The task status name', examples: ['Backlog'] })
        .exactOptional(),
      color: z
        .string()
        .meta({ description: 'The task status color - hex value', examples: ['#000000'] })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({
          description: 'A boolean flag determining if the task status has been deleted',
          examples: [true],
          readOnly: true,
        })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [134341234234], readOnly: true })
        .exactOptional(),
      status_order: z
        .int()
        .nullable()
        .meta({
          description: 'The sort order of the status, null when the statuses have not been sorted',
          examples: [1],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskStatusSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskStatusSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskStatusSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(TaskStatusSchema).exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['name|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(TaxRateSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
  .output(z.object({ data: TaxRateSchema.exactOptional() }))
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
  .output(z.object({ data: TaxRateSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TaxRateSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      name: z
        .string()
        .meta({ description: 'The tax name', examples: ['GST'] })
        .exactOptional(),
      rate: z
        .number()
        .meta({ description: 'The tax rate', examples: [10] })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({
          description: 'Boolean flag determining if the tax has been deleted',
          examples: [true],
        })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'When the tax rate was created, as a Unix timestamp in seconds' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'When the tax rate was last changed, as a Unix timestamp in seconds' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaxRateSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TaxRateSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TaxRateSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(TaxRateSchema).exactOptional() }))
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
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      subject: z.string().meta({ description: 'The email template subject' }).exactOptional(),
      body: z.string().meta({ description: 'The email template body' }).exactOptional(),
    }),
  )
  .output(
    z.object({
      subject: z.string().exactOptional(),
      body: z.string().exactOptional(),
      wrapper: z.string().exactOptional(),
      raw_body: z.string().exactOptional(),
      raw_subject: z.string().exactOptional(),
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
  .input(z.object({ hash: z.string() }))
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
  .input(z.object({}))
  .output(
    z.object({
      clients: z
        .array(
          z.object({
            name: z.string().exactOptional(),
            type: z.string().exactOptional(),
            id: z.string().exactOptional(),
            path: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      client_contacts: z
        .array(
          z.object({
            name: z.string().exactOptional(),
            type: z.string().exactOptional(),
            id: z.string().exactOptional(),
            path: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      invoices: z
        .array(
          z.object({
            name: z.string().exactOptional(),
            type: z.string().exactOptional(),
            id: z.string().exactOptional(),
            path: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      projects: z
        .array(
          z.object({
            name: z.string().exactOptional(),
            type: z.string().exactOptional(),
            id: z.string().exactOptional(),
            path: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      settings: z
        .array(
          z.object({
            name: z.string().exactOptional(),
            heading: z.string().exactOptional(),
            type: z.string().exactOptional(),
            id: z.string().exactOptional(),
            path: z.string().exactOptional(),
            keywords: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['name|asc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(CompanyTokenSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The token name', examples: ['Token Name'] })
        .exactOptional(),
      token: z
        .string()
        .meta({ description: 'The token value', examples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'] })
        .exactOptional(),
      is_system: z
        .boolean()
        .meta({
          description: 'Determines whether the token is created by the system rather than a user',
          examples: [true],
        })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'When the API token was created, as a Unix timestamp in seconds' })
        .exactOptional(),
      id: z.string().meta({ description: 'The company token hashed id' }).exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the company token has been deleted' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({
          description: 'When the API token was last changed, as a Unix timestamp in seconds',
        })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The hashed id of the user the token belongs to' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyTokenSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyTokenSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The token name', examples: ['Token Name'] })
        .exactOptional(),
      token: z
        .string()
        .meta({ description: 'The token value', examples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'] })
        .exactOptional(),
      is_system: z
        .boolean()
        .meta({
          description: 'Determines whether the token is created by the system rather than a user',
          examples: [true],
        })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'When the API token was created, as a Unix timestamp in seconds' })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the company token has been deleted' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({
          description: 'When the API token was last changed, as a Unix timestamp in seconds',
        })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The hashed id of the user the token belongs to' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyTokenSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyTokenSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyTokenSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyTokenSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(CompanyTokenSchema).exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['first_name|asc', 'email|asc']] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(UserSchema).exactOptional(), meta: MetaSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: UserSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: UserSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: UserSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: UserSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(UserSchema).exactOptional() }))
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
  .input(
    z.object({
      user: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
  .input(
    z.object({
      user: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
  .input(
    z.object({
      user: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['created_at|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(WebhookSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The subscription hashed id', examples: ['AS3df3A'] })
        .exactOptional(),
      event_id: z
        .string()
        .meta({ description: 'The subscription event id', examples: ['AS3df3A'] })
        .exactOptional(),
      target_url: z
        .string()
        .meta({ description: 'The api endpoint', examples: ['AS3df3A'] })
        .exactOptional(),
      format: z
        .string()
        .meta({ description: 'JSON or UBL', examples: ['JSON'] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      company_id: z
        .string()
        .meta({ description: 'The hashed id of the company the webhook belongs to' })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'When the webhook was created, as a Unix timestamp in seconds' })
        .exactOptional(),
      headers: z
        .union([z.record(z.string(), z.string()), z.array(z.any()).max(0)])
        .meta({
          description:
            'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
          examples: [{ 'X-Custom-Header': 'value' }],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the webhook has been deleted' })
        .exactOptional(),
      rest_method: z
        .string()
        .meta({ description: 'The HTTP method used to call the target URL, post or put' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'When the webhook was last changed, as a Unix timestamp in seconds' })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The hashed id of the user who created the webhook' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: WebhookSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: WebhookSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      event_id: z
        .string()
        .meta({ description: 'The subscription event id', examples: ['AS3df3A'] })
        .exactOptional(),
      target_url: z
        .string()
        .meta({ description: 'The api endpoint', examples: ['AS3df3A'] })
        .exactOptional(),
      format: z
        .string()
        .meta({ description: 'JSON or UBL', examples: ['JSON'] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({
          description:
            'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
        })
        .exactOptional(),
      company_id: z
        .string()
        .meta({ description: 'The hashed id of the company the webhook belongs to' })
        .exactOptional(),
      created_at: z
        .int()
        .meta({ description: 'When the webhook was created, as a Unix timestamp in seconds' })
        .exactOptional(),
      headers: z
        .union([z.record(z.string(), z.string()), z.array(z.any()).max(0)])
        .meta({
          description:
            'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
          examples: [{ 'X-Custom-Header': 'value' }],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the webhook has been deleted' })
        .exactOptional(),
      rest_method: z
        .string()
        .meta({ description: 'The HTTP method used to call the target URL, post or put' })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'When the webhook was last changed, as a Unix timestamp in seconds' })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The hashed id of the user who created the webhook' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: WebhookSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: WebhookSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: WebhookSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: WebhookSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(WebhookSchema).exactOptional() }))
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
    z.object({
      date_range: z.string().exactOptional(),
      report_keys: z.array(z.object({})).exactOptional(),
      send_email: z.boolean().exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      date_range: z.string().exactOptional(),
      report_keys: z.array(z.object({})).exactOptional(),
      send_email: z.boolean().exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      date_range: z.string().exactOptional(),
      report_keys: z.array(z.object({})).exactOptional(),
      send_email: z.boolean().exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      date_range: z.string().exactOptional(),
      report_keys: z.array(z.object({})).exactOptional(),
      send_email: z.boolean().exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      date_range: z.string().exactOptional(),
      report_keys: z.array(z.object({})).exactOptional(),
      send_email: z.boolean().exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      date_range: z.string().exactOptional(),
      report_keys: z.array(z.object({})).exactOptional(),
      send_email: z.boolean().exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      'App\\Livewire\\BillingPortal\\Authentication\\Login': z
        .object({
          id: z.string().exactOptional(),
          dependencies: z.array(z.object({})).exactOptional(),
        })
        .exactOptional(),
      'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin': z
        .object({
          id: z.string().exactOptional(),
          dependencies: z.array(z.object({})).exactOptional(),
        })
        .exactOptional(),
      'App\\Livewire\\BillingPortal\\Authentication\\Register': z
        .object({
          id: z.string().exactOptional(),
          dependencies: z.array(z.object({})).exactOptional(),
        })
        .exactOptional(),
      'App\\Livewire\\BillingPortal\\Cart\\Cart': z
        .object({
          id: z.string().exactOptional(),
          dependencies: z.array(z.object({})).exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ created_at: z.int().exactOptional(), updated_at: z.int().exactOptional() }))
  .output(
    z.object({
      data: z.array(CompanyUserSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
  .input(z.object({ email: z.string().exactOptional() }))
  .output(
    z.object({
      methods: z.array(z.string()).exactOptional(),
      secret_required: z.boolean().exactOptional(),
    }),
  )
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
  .input(z.object({ company_gateway: z.string() }))
  .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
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
  .input(
    z.object({
      webhook: z.string(),
      entity: z.string().exactOptional(),
      entity_id: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: WebhookSchema.exactOptional() }))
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
  .input(z.object({ entity: z.string() }))
  .output(z.array(z.string()))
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
    z.object({
      entity: z.string().exactOptional(),
      entity_id: z.string().exactOptional(),
      client_id: z.string().exactOptional(),
      line_items: z
        .array(
          z.object({
            product_key: z.string().exactOptional(),
            notes: z.string().exactOptional(),
            cost: z.int().exactOptional(),
            quantity: z.int().exactOptional(),
          }),
        )
        .exactOptional(),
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
  .input(z.object({ company: z.string() }))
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
  .input(z.object({ document: z.string() }))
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
    z.object({
      user: z.string(),
      company_user: z
        .object({
          notifications: z.object({ email: z.array(z.string()).exactOptional() }).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CompanyUserRefSchema.exactOptional() }))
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
    z.object({
      user: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      flutter_settings: z
        .any()
        .meta({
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
    }),
  )
  .output(z.object({ data: UserSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['number|asc', 'balance|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(CreditSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['AxP7K9nY5z'] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Bw2M8vR4qL'] })
        .exactOptional(),
      client_id: z.string().meta({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
      number: z
        .string()
        .meta({
          description:
            'The credit number - is a unique alpha numeric number per credit per company',
          examples: ['INV-2024-0001'],
        })
        .exactOptional(),
      po_number: z
        .string()
        .meta({
          description: 'The purchase order associated with this credit',
          examples: ['PO-2024-0123'],
        })
        .exactOptional(),
      terms: z
        .string()
        .meta({
          description: 'The credit terms',
          examples: ['Net 30 - Payment is due within 30 days of credit date'],
        })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'The public notes of the credit',
          examples: ['Thank you for your business. Please include credit number with payment.'],
        })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'The private notes of the credit',
          examples: ['Client requested expedited delivery - premium rates apply'],
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({
          description: 'The credit footer notes',
          examples: ['Payment accepted via bank transfer or credit card'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Department: Sales'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Region: North America'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Contract: C-2024-156'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Priority: High'] })
        .exactOptional(),
      tax_name1: z
        .string()
        .meta({ description: 'The tax name', examples: ['VAT'] })
        .exactOptional(),
      tax_name2: z
        .string()
        .meta({ description: 'The tax name', examples: ['GST'] })
        .exactOptional(),
      tax_rate1: z
        .float32()
        .meta({ description: 'The tax rate', examples: [20] })
        .exactOptional(),
      tax_rate2: z
        .float32()
        .meta({ description: 'The tax rate', examples: [5] })
        .exactOptional(),
      tax_name3: z
        .string()
        .meta({ description: 'The tax name', examples: ['State Tax'] })
        .exactOptional(),
      tax_rate3: z
        .float32()
        .meta({ description: 'The tax rate', examples: [8.5] })
        .exactOptional(),
      line_items: z
        .array(InvoiceItemSchema)
        .meta({ description: 'An array of objects which define the line items of the credit' })
        .exactOptional(),
      invitations: z
        .array(CreditInvitationRequestSchema)
        .meta({ description: 'An array of objects which define the invitations of the credit' })
        .exactOptional(),
      discount: z
        .float32()
        .meta({
          description: 'The credit discount, can be an amount or a percentage',
          examples: [15],
        })
        .exactOptional(),
      partial: z
        .float32()
        .meta({ description: 'The deposit/partial amount', examples: [250] })
        .exactOptional(),
      is_amount_discount: z
        .boolean()
        .meta({
          description: 'Flag determining if the discount is an amount or a percentage',
          examples: [true],
        })
        .exactOptional(),
      uses_inclusive_taxes: z
        .boolean()
        .meta({
          description: 'Defines the type of taxes used as either inclusive or exclusive',
          examples: [true],
        })
        .exactOptional(),
      date: z.iso
        .date()
        .meta({ description: 'The credit Date', examples: ['2024-03-15'] })
        .exactOptional(),
      partial_due_date: z.iso
        .date()
        .meta({
          description: 'The due date for the deposit/partial amount',
          examples: ['2024-03-29'],
        })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'The due date of the credit', examples: ['2024-04-14'] })
        .exactOptional(),
      custom_surcharge1: z
        .float32()
        .meta({ description: 'First Custom Surcharge', examples: [25] })
        .exactOptional(),
      custom_surcharge2: z
        .float32()
        .meta({ description: 'Second Custom Surcharge', examples: [35] })
        .exactOptional(),
      custom_surcharge3: z
        .float32()
        .meta({ description: 'Third Custom Surcharge', examples: [45] })
        .exactOptional(),
      custom_surcharge4: z
        .float32()
        .meta({ description: 'Fourth Custom Surcharge', examples: [55] })
        .exactOptional(),
      custom_surcharge_tax1: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax2: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax3: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax4: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      project_id: z
        .string()
        .meta({ description: 'The project associated with this credit', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CreditSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CreditSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['AxP7K9nY5z'] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Bw2M8vR4qL'] })
        .exactOptional(),
      client_id: z.string().meta({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
      number: z
        .string()
        .meta({
          description:
            'The credit number - is a unique alpha numeric number per credit per company',
          examples: ['INV-2024-0001'],
        })
        .exactOptional(),
      po_number: z
        .string()
        .meta({
          description: 'The purchase order associated with this credit',
          examples: ['PO-2024-0123'],
        })
        .exactOptional(),
      terms: z
        .string()
        .meta({
          description: 'The credit terms',
          examples: ['Net 30 - Payment is due within 30 days of credit date'],
        })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'The public notes of the credit',
          examples: ['Thank you for your business. Please include credit number with payment.'],
        })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'The private notes of the credit',
          examples: ['Client requested expedited delivery - premium rates apply'],
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({
          description: 'The credit footer notes',
          examples: ['Payment accepted via bank transfer or credit card'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Department: Sales'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Region: North America'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Contract: C-2024-156'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Priority: High'] })
        .exactOptional(),
      tax_name1: z
        .string()
        .meta({ description: 'The tax name', examples: ['VAT'] })
        .exactOptional(),
      tax_name2: z
        .string()
        .meta({ description: 'The tax name', examples: ['GST'] })
        .exactOptional(),
      tax_rate1: z
        .float32()
        .meta({ description: 'The tax rate', examples: [20] })
        .exactOptional(),
      tax_rate2: z
        .float32()
        .meta({ description: 'The tax rate', examples: [5] })
        .exactOptional(),
      tax_name3: z
        .string()
        .meta({ description: 'The tax name', examples: ['State Tax'] })
        .exactOptional(),
      tax_rate3: z
        .float32()
        .meta({ description: 'The tax rate', examples: [8.5] })
        .exactOptional(),
      line_items: z
        .array(InvoiceItemSchema)
        .meta({ description: 'An array of objects which define the line items of the credit' })
        .exactOptional(),
      invitations: z
        .array(CreditInvitationRequestSchema)
        .meta({ description: 'An array of objects which define the invitations of the credit' })
        .exactOptional(),
      discount: z
        .float32()
        .meta({
          description: 'The credit discount, can be an amount or a percentage',
          examples: [15],
        })
        .exactOptional(),
      partial: z
        .float32()
        .meta({ description: 'The deposit/partial amount', examples: [250] })
        .exactOptional(),
      is_amount_discount: z
        .boolean()
        .meta({
          description: 'Flag determining if the discount is an amount or a percentage',
          examples: [true],
        })
        .exactOptional(),
      uses_inclusive_taxes: z
        .boolean()
        .meta({
          description: 'Defines the type of taxes used as either inclusive or exclusive',
          examples: [true],
        })
        .exactOptional(),
      date: z.iso
        .date()
        .meta({ description: 'The credit Date', examples: ['2024-03-15'] })
        .exactOptional(),
      partial_due_date: z.iso
        .date()
        .meta({
          description: 'The due date for the deposit/partial amount',
          examples: ['2024-03-29'],
        })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'The due date of the credit', examples: ['2024-04-14'] })
        .exactOptional(),
      custom_surcharge1: z
        .float32()
        .meta({ description: 'First Custom Surcharge', examples: [25] })
        .exactOptional(),
      custom_surcharge2: z
        .float32()
        .meta({ description: 'Second Custom Surcharge', examples: [35] })
        .exactOptional(),
      custom_surcharge3: z
        .float32()
        .meta({ description: 'Third Custom Surcharge', examples: [45] })
        .exactOptional(),
      custom_surcharge4: z
        .float32()
        .meta({ description: 'Fourth Custom Surcharge', examples: [55] })
        .exactOptional(),
      custom_surcharge_tax1: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax2: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax3: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax4: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      project_id: z
        .string()
        .meta({ description: 'The project associated with this credit', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CreditSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CreditSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CreditSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CreditSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(CreditSchema).exactOptional() }))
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
  .input(
    z.object({
      invitation_key: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: CreditSchema.exactOptional() }))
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
    z.object({
      credit: z.string(),
      action: z.enum([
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
  .output(z.object({ data: CreditSchema.exactOptional() }))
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
  .input(z.object({ document: z.string() }))
  .output(z.object({ data: DocumentSchema.exactOptional() }))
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
  .input(
    z.object({
      document: z.string(),
      name: z.string().exactOptional(),
      is_public: z.boolean().exactOptional(),
    }),
  )
  .output(z.object({ data: DocumentSchema.exactOptional() }))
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
  .input(z.object({ document: z.string() }))
  .output(z.object({ message: z.string().exactOptional() }))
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
  .input(z.object({ document: z.string() }))
  .output(z.object({ data: DocumentSchema.exactOptional() }))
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
    z.xor([
      z.object({ data: z.array(DocumentSchema), meta: MetaSchema.exactOptional() }),
      z.object({ message: z.string() }),
    ]),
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      entity_type: z.enum(['task', 'project']),
      filter: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(TagSchema).exactOptional(), meta: MetaSchema.exactOptional() }))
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
  .output(z.object({ data: TagSchema.exactOptional() }))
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
  .output(z.object({ data: TagSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TagSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      name: z
        .string()
        .max(191)
        .meta({ examples: ['High priority'] })
        .exactOptional(),
      color: z
        .string()
        .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/)
        .nullable()
        .meta({ examples: ['#FF5500'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TagSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TagSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: TagSchema.exactOptional() }))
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
    z.object({
      action: z.enum(['archive', 'restore', 'delete']),
      ids: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({ description: 'Array of hashed tag IDs to action' }),
    }),
  )
  .output(z.object({ data: z.array(TagSchema).exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['name|desc']] })
        .exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(LocationSchema).exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The location name', examples: ['Warehouse A'] })
        .exactOptional(),
      address1: z
        .string()
        .meta({ description: 'The first line of the address', examples: ['123 Business Street'] })
        .exactOptional(),
      address2: z
        .string()
        .meta({ description: 'The second line of the address', examples: ['Suite 100'] })
        .exactOptional(),
      city: z
        .string()
        .meta({ description: 'The city name', examples: ['San Francisco'] })
        .exactOptional(),
      state: z
        .string()
        .meta({ description: 'The state or region', examples: ['CA'] })
        .exactOptional(),
      postal_code: z
        .string()
        .meta({ description: 'The postal or zip code', examples: ['94107'] })
        .exactOptional(),
      country_id: z
        .string()
        .meta({ description: 'The ID of the associated country', examples: ['840'] })
        .exactOptional(),
      custom_value1: z
        .string()
        .nullable()
        .meta({ description: 'Custom field value 1' })
        .exactOptional(),
      custom_value2: z
        .string()
        .nullable()
        .meta({ description: 'Custom field value 2' })
        .exactOptional(),
      custom_value3: z
        .string()
        .nullable()
        .meta({ description: 'Custom field value 3' })
        .exactOptional(),
      custom_value4: z
        .string()
        .nullable()
        .meta({ description: 'Custom field value 4' })
        .exactOptional(),
      is_shipping_location: z
        .boolean()
        .meta({ description: 'Indicates if this is a shipping location', examples: [true] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({ description: 'The vendor hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: LocationSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: LocationSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The location name', examples: ['Warehouse A'] })
        .exactOptional(),
      address1: z
        .string()
        .meta({ description: 'The first line of the address', examples: ['123 Business Street'] })
        .exactOptional(),
      address2: z
        .string()
        .meta({ description: 'The second line of the address', examples: ['Suite 100'] })
        .exactOptional(),
      city: z
        .string()
        .meta({ description: 'The city name', examples: ['San Francisco'] })
        .exactOptional(),
      state: z
        .string()
        .meta({ description: 'The state or region', examples: ['CA'] })
        .exactOptional(),
      postal_code: z
        .string()
        .meta({ description: 'The postal or zip code', examples: ['94107'] })
        .exactOptional(),
      country_id: z
        .string()
        .meta({ description: 'The ID of the associated country', examples: ['840'] })
        .exactOptional(),
      custom_value1: z
        .string()
        .nullable()
        .meta({ description: 'Custom field value 1' })
        .exactOptional(),
      custom_value2: z
        .string()
        .nullable()
        .meta({ description: 'Custom field value 2' })
        .exactOptional(),
      custom_value3: z
        .string()
        .nullable()
        .meta({ description: 'Custom field value 3' })
        .exactOptional(),
      custom_value4: z
        .string()
        .nullable()
        .meta({ description: 'Custom field value 4' })
        .exactOptional(),
      is_shipping_location: z
        .boolean()
        .meta({ description: 'Indicates if this is a shipping location', examples: [true] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({ description: 'The vendor hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: LocationSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: LocationSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: LocationSchema.exactOptional() }))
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
  .input(
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: LocationSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(LocationSchema).exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['number|asc', 'next_send_date|desc']] })
        .exactOptional(),
      client_id: z.string().exactOptional(),
      created_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      is_deleted: z.stringbool().exactOptional(),
      filter_deleted_clients: z.string().exactOptional(),
      vendor_id: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      client_status: z.string().exactOptional(),
      number: z.string().exactOptional(),
      product_key: z.string().exactOptional(),
      next_send_between: z.string().exactOptional(),
      frequency_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(RecurringInvoiceSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
      date: z.iso
        .date()
        .meta({ description: 'Recurring invoice date', examples: ['2024-01-01'] })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'Due date for the recurring invoice', examples: ['2024-01-31'] })
        .exactOptional(),
      frequency_id: z
        .string()
        .meta({ description: 'Frequency ID for recurring invoice', examples: ['1'] }),
      remaining_cycles: z
        .string()
        .meta({ description: 'Number of remaining cycles', examples: ['5'] })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'Private notes for the recurring invoice',
          examples: ['Internal notes about this recurring invoice'],
        })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'Public notes for the recurring invoice',
          examples: ['Thank you for your business!'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      line_items: z
        .array(InvoiceItemSchema)
        .meta({ description: 'An array of objects which define the line items of the invoice' })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
      date: z.iso
        .date()
        .meta({ description: 'Recurring invoice date', examples: ['2024-01-01'] })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'Due date for the recurring invoice', examples: ['2024-01-31'] })
        .exactOptional(),
      frequency_id: z
        .string()
        .meta({ description: 'Frequency ID for recurring invoice', examples: ['1'] }),
      remaining_cycles: z
        .string()
        .meta({ description: 'Number of remaining cycles', examples: ['5'] })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'Private notes for the recurring invoice',
          examples: ['Internal notes about this recurring invoice'],
        })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'Public notes for the recurring invoice',
          examples: ['Thank you for your business!'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      line_items: z
        .array(InvoiceItemSchema)
        .meta({ description: 'An array of objects which define the line items of the invoice' })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description:
            'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description:
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(RecurringInvoiceSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['due_date|asc', 'id|desc']] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(TaskSchema).exactOptional(), meta: MetaSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'Task description', examples: ['Complete project documentation'] }),
      client_id: z
        .string()
        .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] })
        .exactOptional(),
      project_id: z
        .string()
        .meta({ description: 'The hashed ID of the project', examples: ['P2J234DFA'] })
        .exactOptional(),
      time_log: z
        .string()
        .meta({ description: 'Time logged for the task', examples: ['2.5'] })
        .exactOptional(),
      status_id: z
        .int()
        .meta({ description: 'Status ID of the task', examples: [1] })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the task is deleted', examples: [false] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp when task was archived', examples: [1640995200] })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'Due date for the task', examples: ['2024-01-31'] })
        .exactOptional(),
      estimated_duration: z
        .int()
        .meta({ description: 'Estimated duration for the task in seconds', examples: [7200] })
        .exactOptional(),
      priority: z
        .int()
        .meta({ description: 'Priority level of the task', examples: [1] })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'Task description', examples: ['Complete project documentation'] }),
      client_id: z
        .string()
        .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] })
        .exactOptional(),
      project_id: z
        .string()
        .meta({ description: 'The hashed ID of the project', examples: ['P2J234DFA'] })
        .exactOptional(),
      time_log: z
        .string()
        .meta({ description: 'Time logged for the task', examples: ['2.5'] })
        .exactOptional(),
      status_id: z
        .int()
        .meta({ description: 'Status ID of the task', examples: [1] })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the task is deleted', examples: [false] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp when task was archived', examples: [1640995200] })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'Due date for the task', examples: ['2024-01-31'] })
        .exactOptional(),
      estimated_duration: z
        .int()
        .meta({ description: 'Estimated duration for the task in seconds', examples: [7200] })
        .exactOptional(),
      priority: z
        .int()
        .meta({ description: 'Priority level of the task', examples: [1] })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(TaskSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TaskSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      status_ids: z
        .array(z.string())
        .meta({
          description:
            'Hashed task status ids in their new order; each status gets its position as status_order',
          examples: [['Wpmbk5ezJn', 'Opnel5aKBz']],
        })
        .exactOptional(),
      task_ids: z
        .record(z.string(), z.array(z.string()))
        .meta({
          description:
            'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
          examples: [{ Wpmbk5ezJn: ['D2J234DFA', 'E3K345EFB'], Opnel5aKBz: ['F4L456FGC'] }],
        }),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['number|asc', 'id|desc']] })
        .exactOptional(),
      status: z.string().exactOptional(),
      client_id: z.string().exactOptional(),
      created_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      is_deleted: z.stringbool().exactOptional(),
      filter_deleted_clients: z.string().exactOptional(),
      vendor_id: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      client_status: z.string().exactOptional(),
      number: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(QuoteSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
      date: z.iso
        .date()
        .meta({ description: 'Quote date', examples: ['2024-01-01'] })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'Due date for the quote', examples: ['2024-01-31'] })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'Private notes for the quote',
          examples: ['Internal notes about this quote'],
        })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'Public notes for the quote',
          examples: ['Thank you for your business!'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      line_items: z
        .array(InvoiceItemSchema)
        .meta({ description: 'An array of objects which define the line items of the quote' })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: QuoteSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: QuoteSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
      date: z.iso
        .date()
        .meta({ description: 'Quote date', examples: ['2024-01-01'] })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'Due date for the quote', examples: ['2024-01-31'] })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'Private notes for the quote',
          examples: ['Internal notes about this quote'],
        })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'Public notes for the quote',
          examples: ['Thank you for your business!'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      line_items: z
        .array(InvoiceItemSchema)
        .meta({ description: 'An array of objects which define the line items of the quote' })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: QuoteSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: QuoteSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: QuoteSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: QuoteSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description:
            'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description:
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(QuoteSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      action: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: QuoteSchema.exactOptional() }))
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
  .input(
    z.object({
      invitation_key: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: QuoteSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['number|asc', 'balance|desc']] })
        .exactOptional(),
      status: z.string().exactOptional(),
      client_id: z.string().exactOptional(),
      created_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      is_deleted: z.stringbool().exactOptional(),
      filter_deleted_clients: z.string().exactOptional(),
      vendor_id: z.string().exactOptional(),
      client_status: z.string().exactOptional(),
      number: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      without_deleted_clients: z.string().exactOptional(),
      overdue: z.string().exactOptional(),
      payable: z.string().exactOptional(),
      private_notes: z.string().exactOptional(),
      date: z.string().exactOptional(),
      date_range: z.string().exactOptional(),
      status_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(InvoiceSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['AxP7K9nY5z'] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Bw2M8vR4qL'] })
        .exactOptional(),
      client_id: z.string().meta({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
      location_id: z
        .string()
        .meta({
          description: 'The location id of the client this request related to',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      number: z
        .string()
        .meta({
          description:
            'The invoice number - is a unique alpha numeric number per invoice per company',
          examples: ['INV-2024-0001'],
        })
        .exactOptional(),
      po_number: z
        .string()
        .meta({
          description: 'The purchase order associated with this invoice',
          examples: ['PO-2024-0123'],
        })
        .exactOptional(),
      terms: z
        .string()
        .meta({
          description: 'The invoice terms',
          examples: ['Net 30 - Payment is due within 30 days of invoice date'],
        })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'The public notes of the invoice',
          examples: ['Thank you for your business. Please include invoice number with payment.'],
        })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'The private notes of the invoice',
          examples: ['Client requested expedited delivery - premium rates apply'],
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({
          description: 'The invoice footer notes',
          examples: ['Payment accepted via bank transfer or credit card'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Department: Sales'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Region: North America'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Contract: C-2024-156'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Priority: High'] })
        .exactOptional(),
      tax_name1: z
        .string()
        .meta({ description: 'The tax name', examples: ['VAT'] })
        .exactOptional(),
      tax_name2: z
        .string()
        .meta({ description: 'The tax name', examples: ['GST'] })
        .exactOptional(),
      tax_rate1: z
        .float32()
        .meta({ description: 'The tax rate', examples: [20] })
        .exactOptional(),
      tax_rate2: z
        .float32()
        .meta({ description: 'The tax rate', examples: [5] })
        .exactOptional(),
      tax_name3: z
        .string()
        .meta({ description: 'The tax name', examples: ['State Tax'] })
        .exactOptional(),
      tax_rate3: z
        .float32()
        .meta({ description: 'The tax rate', examples: [8.5] })
        .exactOptional(),
      line_items: z
        .array(InvoiceItemSchema)
        .meta({ description: 'An array of objects which define the line items of the invoice' })
        .exactOptional(),
      invitations: z
        .array(InvoiceInvitationRequestSchema)
        .meta({ description: 'An array of objects which define the invitations of the invoice' })
        .exactOptional(),
      discount: z
        .float32()
        .meta({
          description: 'The invoice discount, can be an amount or a percentage',
          examples: [15],
        })
        .exactOptional(),
      partial: z
        .float32()
        .meta({ description: 'The deposit/partial amount', examples: [250] })
        .exactOptional(),
      is_amount_discount: z
        .boolean()
        .meta({
          description: 'Flag determining if the discount is an amount or a percentage',
          examples: [true],
        })
        .exactOptional(),
      uses_inclusive_taxes: z
        .boolean()
        .meta({
          description: 'Defines the type of taxes used as either inclusive or exclusive',
          examples: [true],
        })
        .exactOptional(),
      date: z.iso
        .date()
        .meta({ description: 'The Invoice Date', examples: ['2024-03-15'] })
        .exactOptional(),
      partial_due_date: z.iso
        .date()
        .meta({
          description: 'The due date for the deposit/partial amount',
          examples: ['2024-03-29'],
        })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'The due date of the invoice', examples: ['2024-04-14'] })
        .exactOptional(),
      custom_surcharge1: z
        .float32()
        .meta({ description: 'First Custom Surcharge', examples: [25] })
        .exactOptional(),
      custom_surcharge2: z
        .float32()
        .meta({ description: 'Second Custom Surcharge', examples: [35] })
        .exactOptional(),
      custom_surcharge3: z
        .float32()
        .meta({ description: 'Third Custom Surcharge', examples: [45] })
        .exactOptional(),
      custom_surcharge4: z
        .float32()
        .meta({ description: 'Fourth Custom Surcharge', examples: [55] })
        .exactOptional(),
      custom_surcharge_tax1: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax2: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax3: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax4: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      project_id: z
        .string()
        .meta({ description: 'The project associated with this invoice', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['AxP7K9nY5z'] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Bw2M8vR4qL'] })
        .exactOptional(),
      client_id: z.string().meta({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
      location_id: z
        .string()
        .meta({
          description: 'The location id of the client this request related to',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      number: z
        .string()
        .meta({
          description:
            'The invoice number - is a unique alpha numeric number per invoice per company',
          examples: ['INV-2024-0001'],
        })
        .exactOptional(),
      po_number: z
        .string()
        .meta({
          description: 'The purchase order associated with this invoice',
          examples: ['PO-2024-0123'],
        })
        .exactOptional(),
      terms: z
        .string()
        .meta({
          description: 'The invoice terms',
          examples: ['Net 30 - Payment is due within 30 days of invoice date'],
        })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'The public notes of the invoice',
          examples: ['Thank you for your business. Please include invoice number with payment.'],
        })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'The private notes of the invoice',
          examples: ['Client requested expedited delivery - premium rates apply'],
        })
        .exactOptional(),
      footer: z
        .string()
        .meta({
          description: 'The invoice footer notes',
          examples: ['Payment accepted via bank transfer or credit card'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Department: Sales'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Region: North America'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Contract: C-2024-156'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'A custom field value', examples: ['Priority: High'] })
        .exactOptional(),
      tax_name1: z
        .string()
        .meta({ description: 'The tax name', examples: ['VAT'] })
        .exactOptional(),
      tax_name2: z
        .string()
        .meta({ description: 'The tax name', examples: ['GST'] })
        .exactOptional(),
      tax_rate1: z
        .float32()
        .meta({ description: 'The tax rate', examples: [20] })
        .exactOptional(),
      tax_rate2: z
        .float32()
        .meta({ description: 'The tax rate', examples: [5] })
        .exactOptional(),
      tax_name3: z
        .string()
        .meta({ description: 'The tax name', examples: ['State Tax'] })
        .exactOptional(),
      tax_rate3: z
        .float32()
        .meta({ description: 'The tax rate', examples: [8.5] })
        .exactOptional(),
      line_items: z
        .array(InvoiceItemSchema)
        .meta({ description: 'An array of objects which define the line items of the invoice' })
        .exactOptional(),
      invitations: z
        .array(InvoiceInvitationRequestSchema)
        .meta({ description: 'An array of objects which define the invitations of the invoice' })
        .exactOptional(),
      discount: z
        .float32()
        .meta({
          description: 'The invoice discount, can be an amount or a percentage',
          examples: [15],
        })
        .exactOptional(),
      partial: z
        .float32()
        .meta({ description: 'The deposit/partial amount', examples: [250] })
        .exactOptional(),
      is_amount_discount: z
        .boolean()
        .meta({
          description: 'Flag determining if the discount is an amount or a percentage',
          examples: [true],
        })
        .exactOptional(),
      uses_inclusive_taxes: z
        .boolean()
        .meta({
          description: 'Defines the type of taxes used as either inclusive or exclusive',
          examples: [true],
        })
        .exactOptional(),
      date: z.iso
        .date()
        .meta({ description: 'The Invoice Date', examples: ['2024-03-15'] })
        .exactOptional(),
      partial_due_date: z.iso
        .date()
        .meta({
          description: 'The due date for the deposit/partial amount',
          examples: ['2024-03-29'],
        })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'The due date of the invoice', examples: ['2024-04-14'] })
        .exactOptional(),
      custom_surcharge1: z
        .float32()
        .meta({ description: 'First Custom Surcharge', examples: [25] })
        .exactOptional(),
      custom_surcharge2: z
        .float32()
        .meta({ description: 'Second Custom Surcharge', examples: [35] })
        .exactOptional(),
      custom_surcharge3: z
        .float32()
        .meta({ description: 'Third Custom Surcharge', examples: [45] })
        .exactOptional(),
      custom_surcharge4: z
        .float32()
        .meta({ description: 'Fourth Custom Surcharge', examples: [55] })
        .exactOptional(),
      custom_surcharge_tax1: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax2: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax3: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      custom_surcharge_tax4: z
        .boolean()
        .meta({
          description: 'Toggles charging taxes on custom surcharge amounts',
          examples: [true],
        })
        .exactOptional(),
      project_id: z
        .string()
        .meta({ description: 'The project associated with this invoice', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      email_type: z
        .string()
        .meta({
          description:
            'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
        })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description:
            'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description:
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(InvoiceSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      action: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
  .input(
    z.object({
      invitation_key: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ id: z.string() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
    z.object({
      invoice: z.string(),
      next_run: z.iso.date(),
      frequency_id: z
        .int()
        .meta({
          description:
            'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
        })
        .exactOptional(),
      remaining_cycles: z
        .int()
        .meta({ description: 'Required with frequency_id.' })
        .exactOptional(),
      parameters: z
        .object({
          auto_bill: z.boolean().default(false).exactOptional(),
          schedule: z
            .array(
              z.object({
                id: z.int(),
                date: z.iso.date(),
                amount: z.number(),
                is_amount: z.boolean(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      schedule: z
        .array(z.object({ date: z.iso.date(), amount: z.number(), is_amount: z.boolean() }))
        .meta({
          description:
            'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
  .input(z.object({ invoice: z.string() }))
  .output(z.object({ data: InvoiceSchema.exactOptional() }))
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
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['name|asc', 'due_date|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(ProjectSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Project name', examples: ['Website Redesign Project'] }),
      client_id: z
        .string()
        .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
      description: z
        .string()
        .meta({
          description: 'Project description',
          examples: ['Complete redesign of company website'],
        })
        .exactOptional(),
      budgeted_hours: z
        .number()
        .meta({ description: 'Budgeted hours for the project', examples: [120.5] })
        .exactOptional(),
      task_rate: z
        .number()
        .meta({ description: 'Hourly rate for tasks in this project', examples: [75] })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'Due date for the project', examples: ['2024-03-31'] })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the project is deleted', examples: [false] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp when project was archived', examples: [1640995200] })
        .exactOptional(),
      color: z
        .string()
        .meta({ description: 'Project color for UI display', examples: ['#FF5733'] })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Project name', examples: ['Website Redesign Project'] }),
      client_id: z
        .string()
        .meta({ description: 'The hashed ID of the client', examples: ['D2J234DFA'] }),
      description: z
        .string()
        .meta({
          description: 'Project description',
          examples: ['Complete redesign of company website'],
        })
        .exactOptional(),
      budgeted_hours: z
        .number()
        .meta({ description: 'Budgeted hours for the project', examples: [120.5] })
        .exactOptional(),
      task_rate: z
        .number()
        .meta({ description: 'Hourly rate for tasks in this project', examples: [75] })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'Due date for the project', examples: ['2024-03-31'] })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the project is deleted', examples: [false] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp when project was archived', examples: [1640995200] })
        .exactOptional(),
      color: z
        .string()
        .meta({ description: 'Project color for UI display', examples: ['#FF5733'] })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(ProjectSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['name|asc', 'id|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(VendorSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      name: z.string().meta({ description: 'Vendor name', examples: ['ABC Supply Company'] }),
      address1: z
        .string()
        .meta({ description: 'Primary address line', examples: ['123 Main Street'] })
        .exactOptional(),
      address2: z
        .string()
        .meta({ description: 'Secondary address line', examples: ['Suite 100'] })
        .exactOptional(),
      city: z
        .string()
        .meta({ description: 'City', examples: ['New York'] })
        .exactOptional(),
      state: z
        .string()
        .meta({ description: 'State or province', examples: ['NY'] })
        .exactOptional(),
      postal_code: z
        .string()
        .meta({ description: 'Postal code', examples: ['10001'] })
        .exactOptional(),
      country_id: z
        .string()
        .meta({ description: 'Country ID', examples: ['1'] })
        .exactOptional(),
      phone: z
        .string()
        .meta({ description: 'Phone number', examples: ['+1-555-123-4567'] })
        .exactOptional(),
      email: z
        .email()
        .meta({ description: 'Email address', examples: ['contact@abcsupply.com'] })
        .exactOptional(),
      website: z
        .url()
        .meta({ description: 'Website URL', examples: ['https://www.abcsupply.com'] })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the vendor is deleted', examples: [false] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp when vendor was archived', examples: [1640995200] })
        .exactOptional(),
      contacts: z
        .array(
          z.object({
            first_name: z
              .string()
              .meta({ examples: ['John'] })
              .exactOptional(),
            last_name: z
              .string()
              .meta({ examples: ['Doe'] })
              .exactOptional(),
            email: z
              .email()
              .meta({ examples: ['john.doe@abcsupply.com'] })
              .exactOptional(),
            phone: z
              .string()
              .meta({ examples: ['+1-555-123-4567'] })
              .exactOptional(),
            send_email: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Array of vendor contacts' })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: VendorSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: VendorSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      name: z.string().meta({ description: 'Vendor name', examples: ['ABC Supply Company'] }),
      address1: z
        .string()
        .meta({ description: 'Primary address line', examples: ['123 Main Street'] })
        .exactOptional(),
      address2: z
        .string()
        .meta({ description: 'Secondary address line', examples: ['Suite 100'] })
        .exactOptional(),
      city: z
        .string()
        .meta({ description: 'City', examples: ['New York'] })
        .exactOptional(),
      state: z
        .string()
        .meta({ description: 'State or province', examples: ['NY'] })
        .exactOptional(),
      postal_code: z
        .string()
        .meta({ description: 'Postal code', examples: ['10001'] })
        .exactOptional(),
      country_id: z
        .string()
        .meta({ description: 'Country ID', examples: ['1'] })
        .exactOptional(),
      phone: z
        .string()
        .meta({ description: 'Phone number', examples: ['+1-555-123-4567'] })
        .exactOptional(),
      email: z
        .email()
        .meta({ description: 'Email address', examples: ['contact@abcsupply.com'] })
        .exactOptional(),
      website: z
        .url()
        .meta({ description: 'Website URL', examples: ['https://www.abcsupply.com'] })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Whether the vendor is deleted', examples: [false] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp when vendor was archived', examples: [1640995200] })
        .exactOptional(),
      contacts: z
        .array(
          z.object({
            first_name: z
              .string()
              .meta({ examples: ['John'] })
              .exactOptional(),
            last_name: z
              .string()
              .meta({ examples: ['Doe'] })
              .exactOptional(),
            email: z
              .email()
              .meta({ examples: ['john.doe@abcsupply.com'] })
              .exactOptional(),
            phone: z
              .string()
              .meta({ examples: ['+1-555-123-4567'] })
              .exactOptional(),
            send_email: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Array of vendor contacts' })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: VendorSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: VendorSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: VendorSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: VendorSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(VendorSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: VendorSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['date|desc', 'amount|asc']] })
        .exactOptional(),
      status: z.string().exactOptional(),
      client_id: z.string().exactOptional(),
      created_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      is_deleted: z.stringbool().exactOptional(),
      filter_deleted_clients: z.string().exactOptional(),
      vendor_id: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      number: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(PaymentSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      email_receipt: z.stringbool().exactOptional(),
      category_id: z
        .string()
        .meta({
          description: 'The unique identifier of the payment category',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      idempotency_key: z
        .string()
        .meta({
          description: 'Unique key to ensure idempotent payment processing',
          examples: ['key_1234567890abcdef'],
        })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      client_contact_id: z
        .string()
        .meta({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      type_id: PaymentTypeSchema.exactOptional(),
      date: z.iso
        .date()
        .meta({ description: 'The Payment date', examples: ['2024-01-01'] })
        .exactOptional(),
      transaction_reference: z
        .string()
        .meta({
          description: 'The transaction reference as defined by the payment gateway',
          examples: ['xcsSxcs124asd'],
        })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'The private notes of the payment',
          examples: ['The payment was refunded due to error'],
        })
        .exactOptional(),
      amount: z
        .number()
        .meta({ description: 'The amount of this payment', examples: [10] })
        .exactOptional(),
      invoices: z.array(InvoicePaymentableSchema).meta({ description: '' }).exactOptional(),
      credits: z.array(CreditPaymentableSchema).meta({ description: '' }).exactOptional(),
      number: z
        .string()
        .meta({
          description:
            'The payment number - is a unique alpha numeric number per payment per company',
          examples: ['PAY_101'],
        })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      category_id: z
        .string()
        .meta({
          description: 'The unique identifier of the payment category',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      idempotency_key: z
        .string()
        .meta({
          description: 'Unique key to ensure idempotent payment processing',
          examples: ['key_1234567890abcdef'],
        })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      client_contact_id: z
        .string()
        .meta({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      type_id: PaymentTypeSchema.exactOptional(),
      date: z.iso
        .date()
        .meta({ description: 'The Payment date', examples: ['2024-01-01'] })
        .exactOptional(),
      transaction_reference: z
        .string()
        .meta({
          description: 'The transaction reference as defined by the payment gateway',
          examples: ['xcsSxcs124asd'],
        })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'The private notes of the payment',
          examples: ['The payment was refunded due to error'],
        })
        .exactOptional(),
      amount: z
        .number()
        .meta({ description: 'The amount of this payment', examples: [10] })
        .exactOptional(),
      invoices: z.array(InvoicePaymentableSchema).meta({ description: '' }).exactOptional(),
      credits: z.array(CreditPaymentableSchema).meta({ description: '' }).exactOptional(),
      number: z
        .string()
        .meta({
          description:
            'The payment number - is a unique alpha numeric number per payment per company',
          examples: ['PAY_101'],
        })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentSchema.exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The payment hashed id', examples: ['Opnel5aKBz'], readOnly: true })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ description: 'The client hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      invitation_id: z
        .string()
        .meta({ description: 'The invitation hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      client_contact_id: z
        .string()
        .meta({ description: 'The client contact hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      user_id: z
        .string()
        .meta({ description: 'The user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      type_id: z
        .string()
        .meta({
          description:
            'The payment type id (see PaymentType for the values), an empty string when not set',
          examples: ['1'],
        })
        .exactOptional(),
      date: z
        .string()
        .meta({ description: 'The Payment date', examples: ['1-1-2014'] })
        .exactOptional(),
      transaction_reference: z
        .string()
        .meta({
          description: 'The transaction reference as defined by the payment gateway',
          examples: ['xcsSxcs124asd'],
        })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({ description: 'The assigned user hashed id', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'The private notes of the payment',
          examples: ['The payment was refunded due to error'],
        })
        .exactOptional(),
      is_manual: z
        .boolean()
        .meta({
          description: 'Flags whether the payment was made manually or processed via a gateway',
          examples: [true],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({ description: 'Defines if the payment has been deleted', examples: [true] })
        .exactOptional(),
      amount: z
        .number()
        .meta({ description: 'The amount of this payment', examples: [10] })
        .exactOptional(),
      refunded: z
        .number()
        .meta({ description: 'The refunded amount of this payment', examples: [10] })
        .exactOptional(),
      updated_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [1434342123] })
        .exactOptional(),
      archived_at: z
        .int()
        .meta({ description: 'Timestamp', examples: [1434342123] })
        .exactOptional(),
      company_gateway_id: z
        .string()
        .meta({ description: 'The company gateway id', examples: ['3'] })
        .exactOptional(),
      paymentables: z
        .array(PaymentableSchema)
        .meta({ description: 'The invoices and credits this payment is applied to' })
        .exactOptional(),
      invoices: z.array(InvoicePaymentableSchema).meta({ description: '' }).exactOptional(),
      credits: z.array(CreditPaymentableSchema).meta({ description: '' }).exactOptional(),
      number: z
        .string()
        .meta({
          description:
            'The payment number - is a unique alpha numeric number per payment per company',
          examples: ['PAY_101'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({
          description: 'Custom field for storing additional information',
          examples: ['Payment reference 123'],
        })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({
          description: 'Custom field for storing additional information',
          examples: ['Approved by John'],
        })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({
          description: 'Custom field for storing additional information',
          examples: ['Urgent payment'],
        })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({
          description: 'Custom field for storing additional information',
          examples: ['Q1 2024'],
        })
        .exactOptional(),
      exchange_currency_id: z
        .string()
        .meta({ description: 'The unique identifier of the exchange currency', examples: ['2'] })
        .exactOptional(),
      exchange_rate: z
        .float32()
        .meta({ description: 'The exchange rate used for currency conversion', examples: [1] })
        .exactOptional(),
      tags: z
        .array(TagAssignmentSchema)
        .meta({ description: 'Tags assigned to this entity' })
        .exactOptional(),
      applied: z
        .float32()
        .meta({
          description: 'The amount of this payment already applied to invoices or credits',
          examples: [50],
          readOnly: true,
        })
        .exactOptional(),
      transaction_id: z
        .string()
        .meta({
          description: 'The hashed id of the related bank transaction',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      created_at: z
        .int()
        .meta({
          description: 'When the payment was created, as a Unix timestamp in seconds',
          examples: [1434342123],
          readOnly: true,
        })
        .exactOptional(),
      gateway_type_id: z
        .string()
        .meta({ description: 'The payment gateway type id', examples: ['1'] })
        .exactOptional(),
      status_id: z
        .string()
        .meta({ description: 'The payment status id', examples: ['4'] })
        .exactOptional(),
      project_id: z
        .string()
        .meta({ description: 'The project associated with this payment', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({ description: 'The vendor associated with this payment', examples: ['Opnel5aKBz'] })
        .exactOptional(),
      currency_id: z
        .string()
        .meta({ description: 'The currency id of the payment', examples: ['1'] })
        .exactOptional(),
      documents: z
        .array(DocumentSchema)
        .meta({ description: 'The documents attached to the payment' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(PaymentSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PaymentSchema.exactOptional() }))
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
  .input(z.object({ client: z.string() }))
  .output(z.array(z.object({})))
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
  .output(z.array(z.object({})))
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
    z.object({
      include: z.string().exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['name|desc', 'balance|asc']] })
        .exactOptional(),
      status: z.string().exactOptional(),
      created_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      is_deleted: z.stringbool().exactOptional(),
      filter_deleted_clients: z.string().exactOptional(),
      name: z.string().exactOptional(),
      balance: z.string().exactOptional(),
      between_balance: z.string().exactOptional(),
      email: z.string().exactOptional(),
      id_number: z.string().exactOptional(),
      number: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      group: z.string().exactOptional(),
      client_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(ClientSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
      id: z
        .string()
        .meta({
          description: 'The unique identifier of the client',
          examples: ['Opnel5aKBz'],
          readOnly: true,
        })
        .exactOptional(),
      contacts: z
        .array(ClientContactRequestSchema)
        .meta({ description: 'A list of contacts associated with the client' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'The name of the client company or organization',
          examples: ['Bob & Co Housekeeping'],
        })
        .exactOptional(),
      website: z
        .string()
        .meta({
          description: 'The website URL of the client company or organization',
          examples: ['https://www.boandco-housekeeping.com'],
        })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'Notes that are only visible to the user who created the client',
          examples: ['Client prefers email communication over phone calls'],
        })
        .exactOptional(),
      industry_id: z
        .number()
        .meta({
          description: 'The unique identifier of the industry the client operates in',
          examples: [5],
        })
        .exactOptional(),
      size_id: z
        .number()
        .meta({
          description:
            'The unique identifier for the size category of the client company or organization',
          examples: [2],
        })
        .exactOptional(),
      address1: z
        .string()
        .meta({ description: "First line of the client's address", examples: ['123 Main St'] })
        .exactOptional(),
      address2: z
        .string()
        .meta({
          description: "Second line of the client's address, if needed",
          examples: ['Apt 4B'],
        })
        .exactOptional(),
      city: z
        .string()
        .meta({ description: 'The city the client is located in', examples: ['Beverly Hills'] })
        .exactOptional(),
      state: z
        .string()
        .meta({
          description: 'The state, province, or locality the client is located in',
          examples: ['California'],
        })
        .exactOptional(),
      postal_code: z
        .string()
        .meta({ description: 'The postal code or ZIP code of the client', examples: ['90210'] })
        .exactOptional(),
      phone: z
        .string()
        .meta({ description: "The client's phone number", examples: ['555-3434-3434'] })
        .exactOptional(),
      country_id: CountryTypeSchema.exactOptional(),
      custom_value1: z
        .string()
        .meta({
          description: 'A custom field for storing additional information',
          examples: ['Preferred contact: Email'],
        })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({
          description: 'A custom field for storing additional information',
          examples: ['Account manager: John Doe'],
        })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({
          description: 'A custom field for storing additional information',
          examples: ['VIP client: Yes'],
        })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({
          description: 'A custom field for storing additional information',
          examples: ['Annual contract value: $50,000'],
        })
        .exactOptional(),
      vat_number: z
        .string()
        .meta({
          description: "The client's VAT (Value Added Tax) number, if applicable",
          examples: ['VAT123456'],
        })
        .exactOptional(),
      id_number: z
        .string()
        .meta({
          description:
            'A unique identification number for the client, such as a tax ID or business registration number',
        })
        .exactOptional(),
      number: z
        .string()
        .meta({
          description:
            'A system-assigned unique number for the client, typically used for invoicing purposes',
          examples: ['CL-0001'],
        })
        .exactOptional(),
      shipping_address1: z
        .string()
        .meta({
          description: "First line of the client's shipping address",
          examples: ['5 Wallaby Way'],
        })
        .exactOptional(),
      shipping_address2: z
        .string()
        .meta({
          description: "Second line of the client's shipping address, if needed",
          examples: ['Suite 5'],
        })
        .exactOptional(),
      shipping_city: z
        .string()
        .meta({ description: "The city of the client's shipping address", examples: ['Perth'] })
        .exactOptional(),
      shipping_state: z
        .string()
        .meta({
          description: "The state, province, or locality of the client's shipping address",
          examples: ['Western Australia'],
        })
        .exactOptional(),
      shipping_postal_code: z
        .string()
        .meta({
          description: "The postal code or ZIP code of the client's shipping address",
          examples: ['6110'],
        })
        .exactOptional(),
      shipping_country_id: z
        .int()
        .meta({
          description:
            "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
          examples: [4],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({
          description: 'A boolean value indicating whether the client has been deleted or not',
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      group_settings_id: z
        .string()
        .meta({
          description: 'The group settings assigned to the client',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      routing_id: z
        .string()
        .meta({
          description: 'The routing address id for e-invoicing for this client',
          examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'],
        })
        .exactOptional(),
      is_tax_exempt: z
        .boolean()
        .meta({
          description: 'Flag which defines if the client is exempt from taxes',
          examples: [false],
        })
        .exactOptional(),
      has_valid_vat_number: z
        .boolean()
        .meta({
          description: 'Flag which defines if the client has a valid VAT number',
          examples: [false],
        })
        .exactOptional(),
      classification: z
        .string()
        .meta({ description: 'The classification of the client', examples: ['individual'] })
        .exactOptional(),
      settings: ClientSettingsSchema.exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ClientSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: ClientSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
      contacts: z
        .array(ClientContactRequestSchema)
        .meta({ description: 'A list of contacts associated with the client' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'The name of the client company or organization',
          examples: ['Bob & Co Housekeeping'],
        })
        .exactOptional(),
      website: z
        .string()
        .meta({
          description: 'The website URL of the client company or organization',
          examples: ['https://www.boandco-housekeeping.com'],
        })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'Notes that are only visible to the user who created the client',
          examples: ['Client prefers email communication over phone calls'],
        })
        .exactOptional(),
      industry_id: z
        .number()
        .meta({
          description: 'The unique identifier of the industry the client operates in',
          examples: [5],
        })
        .exactOptional(),
      size_id: z
        .number()
        .meta({
          description:
            'The unique identifier for the size category of the client company or organization',
          examples: [2],
        })
        .exactOptional(),
      address1: z
        .string()
        .meta({ description: "First line of the client's address", examples: ['123 Main St'] })
        .exactOptional(),
      address2: z
        .string()
        .meta({
          description: "Second line of the client's address, if needed",
          examples: ['Apt 4B'],
        })
        .exactOptional(),
      city: z
        .string()
        .meta({ description: 'The city the client is located in', examples: ['Beverly Hills'] })
        .exactOptional(),
      state: z
        .string()
        .meta({
          description: 'The state, province, or locality the client is located in',
          examples: ['California'],
        })
        .exactOptional(),
      postal_code: z
        .string()
        .meta({ description: 'The postal code or ZIP code of the client', examples: ['90210'] })
        .exactOptional(),
      phone: z
        .string()
        .meta({ description: "The client's phone number", examples: ['555-3434-3434'] })
        .exactOptional(),
      country_id: CountryTypeSchema.exactOptional(),
      custom_value1: z
        .string()
        .meta({
          description: 'A custom field for storing additional information',
          examples: ['Preferred contact: Email'],
        })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({
          description: 'A custom field for storing additional information',
          examples: ['Account manager: John Doe'],
        })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({
          description: 'A custom field for storing additional information',
          examples: ['VIP client: Yes'],
        })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({
          description: 'A custom field for storing additional information',
          examples: ['Annual contract value: $50,000'],
        })
        .exactOptional(),
      vat_number: z
        .string()
        .meta({
          description: "The client's VAT (Value Added Tax) number, if applicable",
          examples: ['VAT123456'],
        })
        .exactOptional(),
      id_number: z
        .string()
        .meta({
          description:
            'A unique identification number for the client, such as a tax ID or business registration number',
        })
        .exactOptional(),
      number: z
        .string()
        .meta({
          description:
            'A system-assigned unique number for the client, typically used for invoicing purposes',
          examples: ['CL-0001'],
        })
        .exactOptional(),
      shipping_address1: z
        .string()
        .meta({
          description: "First line of the client's shipping address",
          examples: ['5 Wallaby Way'],
        })
        .exactOptional(),
      shipping_address2: z
        .string()
        .meta({
          description: "Second line of the client's shipping address, if needed",
          examples: ['Suite 5'],
        })
        .exactOptional(),
      shipping_city: z
        .string()
        .meta({ description: "The city of the client's shipping address", examples: ['Perth'] })
        .exactOptional(),
      shipping_state: z
        .string()
        .meta({
          description: "The state, province, or locality of the client's shipping address",
          examples: ['Western Australia'],
        })
        .exactOptional(),
      shipping_postal_code: z
        .string()
        .meta({
          description: "The postal code or ZIP code of the client's shipping address",
          examples: ['6110'],
        })
        .exactOptional(),
      shipping_country_id: z
        .int()
        .meta({
          description:
            "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
          examples: [4],
        })
        .exactOptional(),
      is_deleted: z
        .boolean()
        .meta({
          description: 'A boolean value indicating whether the client has been deleted or not',
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      group_settings_id: z
        .string()
        .meta({
          description: 'The group settings assigned to the client',
          examples: ['Opnel5aKBz'],
        })
        .exactOptional(),
      routing_id: z
        .string()
        .meta({
          description: 'The routing address id for e-invoicing for this client',
          examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'],
        })
        .exactOptional(),
      is_tax_exempt: z
        .boolean()
        .meta({
          description: 'Flag which defines if the client is exempt from taxes',
          examples: [false],
        })
        .exactOptional(),
      has_valid_vat_number: z
        .boolean()
        .meta({
          description: 'Flag which defines if the client has a valid VAT number',
          examples: [false],
        })
        .exactOptional(),
      classification: z
        .string()
        .meta({ description: 'The classification of the client', examples: ['individual'] })
        .exactOptional(),
      settings: ClientSettingsSchema.exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ClientSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: ClientSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: ClientSchema.exactOptional() }))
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
  .input(
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: ClientSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(ClientSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: ClientSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      id: z.string(),
      mergeable_client_hashed_id: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
      send_email: z.stringbool().default(false).exactOptional(),
      start_date: z
        .string()
        .meta({ description: 'The start date of the statement period - format Y-m-d' })
        .exactOptional(),
      end_date: z
        .string()
        .meta({ description: 'The start date of the statement period - format Y-m-d' })
        .exactOptional(),
      client_id: z.string().meta({ description: 'The hashed ID of the client' }).exactOptional(),
      show_payments_table: z
        .boolean()
        .meta({ description: 'Flag which determines if the payments table is shown' })
        .exactOptional(),
      show_credits_table: z
        .boolean()
        .meta({ description: 'Flag which determines if the credits table is shown' })
        .exactOptional(),
      show_aging_table: z
        .boolean()
        .meta({ description: 'Flag which determines if the aging table is shown' })
        .exactOptional(),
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
  .input(
    z.object({
      bounce_id: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
    }),
  )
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
  .input(
    z.object({
      client: z.string(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      include: z.string().exactOptional(),
    }),
  )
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
    z.object({
      client: z.string(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      filter: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(DocumentSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
  .input(z.object({ client: z.string() }))
  .output(
    z.object({
      group_settings: z.array(z.object({})).exactOptional(),
      client_settings: z.array(z.object({})).exactOptional(),
    }),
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
  .input(z.object({ client: z.string() }))
  .output(z.object({ message: z.string().nullable().exactOptional() }))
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['number|asc', 'date|desc']] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PurchaseOrderSchema).exactOptional(),
      meta: MetaSchema.exactOptional(),
    }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({ description: 'The hashed ID of the vendor', examples: ['D2J234DFA'] }),
      date: z.iso
        .date()
        .meta({ description: 'Purchase order date', examples: ['2024-01-01'] })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'Due date for the purchase order', examples: ['2024-01-31'] })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'Private notes for the purchase order',
          examples: ['Internal notes about this purchase order'],
        })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'Public notes for the purchase order',
          examples: ['Please deliver to our warehouse'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      line_items: z
        .array(
          z.object({
            quantity: z
              .number()
              .meta({ examples: [10] })
              .exactOptional(),
            cost: z
              .number()
              .meta({ examples: [25] })
              .exactOptional(),
            product_key: z
              .string()
              .meta({ examples: ['PROD_001'] })
              .exactOptional(),
            notes: z
              .string()
              .meta({ examples: ['Office supplies'] })
              .exactOptional(),
            discount: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            is_amount_discount: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            tax_name1: z
              .string()
              .meta({ examples: ['Sales Tax'] })
              .exactOptional(),
            tax_rate1: z
              .number()
              .meta({ examples: [8.5] })
              .exactOptional(),
            tax_name2: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            tax_rate2: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            tax_name3: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            tax_rate3: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            sort_id: z
              .string()
              .meta({ examples: ['0'] })
              .exactOptional(),
            custom_value1: z
              .string()
              .meta({ examples: ['Department: IT'] })
              .exactOptional(),
            custom_value2: z
              .string()
              .meta({ examples: ['Priority: High'] })
              .exactOptional(),
            custom_value3: z
              .string()
              .meta({ examples: ['Approved by Manager'] })
              .exactOptional(),
            custom_value4: z
              .string()
              .meta({ examples: ['Budget Code: IT-2024'] })
              .exactOptional(),
            type_id: z
              .string()
              .meta({ examples: ['1'] })
              .exactOptional(),
            tax_id: z
              .string()
              .meta({ examples: ['1'] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Array of line items for the purchase order' })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({ description: 'The hashed ID of the vendor', examples: ['D2J234DFA'] }),
      date: z.iso
        .date()
        .meta({ description: 'Purchase order date', examples: ['2024-01-01'] })
        .exactOptional(),
      due_date: z.iso
        .date()
        .meta({ description: 'Due date for the purchase order', examples: ['2024-01-31'] })
        .exactOptional(),
      private_notes: z
        .string()
        .meta({
          description: 'Private notes for the purchase order',
          examples: ['Internal notes about this purchase order'],
        })
        .exactOptional(),
      public_notes: z
        .string()
        .meta({
          description: 'Public notes for the purchase order',
          examples: ['Please deliver to our warehouse'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom field value 1', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom field value 2', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom field value 3', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom field value 4', examples: ['Custom value 4'] })
        .exactOptional(),
      line_items: z
        .array(
          z.object({
            quantity: z
              .number()
              .meta({ examples: [10] })
              .exactOptional(),
            cost: z
              .number()
              .meta({ examples: [25] })
              .exactOptional(),
            product_key: z
              .string()
              .meta({ examples: ['PROD_001'] })
              .exactOptional(),
            notes: z
              .string()
              .meta({ examples: ['Office supplies'] })
              .exactOptional(),
            discount: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            is_amount_discount: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            tax_name1: z
              .string()
              .meta({ examples: ['Sales Tax'] })
              .exactOptional(),
            tax_rate1: z
              .number()
              .meta({ examples: [8.5] })
              .exactOptional(),
            tax_name2: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            tax_rate2: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            tax_name3: z
              .string()
              .meta({ examples: [''] })
              .exactOptional(),
            tax_rate3: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            sort_id: z
              .string()
              .meta({ examples: ['0'] })
              .exactOptional(),
            custom_value1: z
              .string()
              .meta({ examples: ['Department: IT'] })
              .exactOptional(),
            custom_value2: z
              .string()
              .meta({ examples: ['Priority: High'] })
              .exactOptional(),
            custom_value3: z
              .string()
              .meta({ examples: ['Approved by Manager'] })
              .exactOptional(),
            custom_value4: z
              .string()
              .meta({ examples: ['Budget Code: IT-2024'] })
              .exactOptional(),
            type_id: z
              .string()
              .meta({ examples: ['1'] })
              .exactOptional(),
            tax_id: z
              .string()
              .meta({ examples: ['1'] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Array of line items for the purchase order' })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete',
          examples: ['archive'],
        })
        .exactOptional(),
      ids: z
        .array(
          z
            .string()
            .meta({
              description: 'string array of client hashed ids',
              examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(PurchaseOrderSchema).exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      action: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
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
  .input(
    z.object({
      invitation_key: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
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
    z
      .looseObject({ start_date: z.string().exactOptional(), end_date: z.string().exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['start_date', 'end_date'].includes(key) || z.object({}).safeParse(value).success,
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
    z.object({
      entity: z
        .enum([
          'clients',
          'invoices',
          'quotes',
          'credits',
          'payments',
          'recurring_invoices',
          'purchase_orders',
          'expenses',
          'recurring_expenses',
        ])
        .meta({
          description:
            'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
        }),
    }),
  )
  .output(
    z.object({
      data: z
        .record(
          z.string(),
          z.object({
            amount: z
              .string()
              .meta({ examples: ['123.45'] })
              .exactOptional(),
            count: z
              .int()
              .meta({ examples: [3] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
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
    z
      .looseObject({ start_date: z.string().exactOptional(), end_date: z.string().exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['start_date', 'end_date'].includes(key) || z.object({}).safeParse(value).success,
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
    z
      .looseObject({
        currencies: z.record(z.string(), z.string()).exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['currencies', 'start_date', 'end_date'].includes(key) ||
            z.object({}).safeParse(value).success,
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
    z.object({
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      bucket_type: z.string().exactOptional(),
      buckets: z
        .array(
          z.object({
            period: z.string().exactOptional(),
            period_start: z.string().exactOptional(),
            period_end: z.string().exactOptional(),
            inflows: z.any().exactOptional(),
            outflows: z.any().exactOptional(),
            net: z.number().exactOptional(),
            weighted_net: z.number().exactOptional(),
            confidence: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      totals: z
        .object({
          total_inflows: z.number().exactOptional(),
          weighted_inflows: z.number().exactOptional(),
          total_outflows: z.number().exactOptional(),
          net: z.number().exactOptional(),
          weighted_net: z.number().exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      company_summary: z
        .object({
          avg_payment_days: z.number().exactOptional(),
          stddev_payment_days: z.number().exactOptional(),
          total_invoices: z.number().exactOptional(),
          late_payment_ratio: z.number().exactOptional(),
        })
        .exactOptional(),
      thresholds: z
        .object({
          avg_days: z
            .object({ green: z.number().exactOptional(), yellow: z.number().exactOptional() })
            .exactOptional(),
          stddev: z
            .object({ green: z.number().exactOptional(), yellow: z.number().exactOptional() })
            .exactOptional(),
          late_rate: z
            .object({ green: z.number().exactOptional(), yellow: z.number().exactOptional() })
            .exactOptional(),
          data_points: z
            .object({ green: z.number().exactOptional(), yellow: z.number().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      clients: z.array(z.object({})).exactOptional(),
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
    z.object({
      project: z.string(),
      date_range: z
        .enum([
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
        ])
        .exactOptional(),
      start_date: z.iso.date().exactOptional(),
      end_date: z.iso.date().exactOptional(),
      include_drafts: z.boolean().exactOptional(),
    }),
  )
  .output(
    z.object({
      budget_summary: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            client_id: z.string().exactOptional(),
            budgeted_hours: z.number().exactOptional(),
            current_hours: z.number().exactOptional(),
            task_rate: z.number().exactOptional(),
            due_date: z.any().nullable().exactOptional(),
            total_tasks: z.number().exactOptional(),
            invoiced_tasks: z.number().exactOptional(),
            uninvoiced_tasks: z.number().exactOptional(),
            running_tasks: z.number().exactOptional(),
            utilization: z.number().exactOptional(),
            hours_remaining: z.number().exactOptional(),
            budgeted_amount: z.number().exactOptional(),
            actual_amount: z.number().exactOptional(),
            remaining_budget: z.number().exactOptional(),
            budget_utilization: z.number().exactOptional(),
            currency_id: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      budget_vs_actual: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            budgeted_amount: z.number().exactOptional(),
            actual_amount: z.number().exactOptional(),
            labor_value: z.number().exactOptional(),
            expense_amount: z.number().exactOptional(),
            remaining_budget: z.number().exactOptional(),
            budget_utilization: z.number().exactOptional(),
            currency_id: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      estimated_vs_logged_hours: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            estimated_hours: z.number().exactOptional(),
            logged_hours: z.number().exactOptional(),
            billable_hours: z.number().exactOptional(),
            remaining_hours: z.number().exactOptional(),
            task_estimated_hours: z.number().exactOptional(),
            remaining_estimated_hours: z.number().exactOptional(),
            unestimated_active_task_count: z.number().exactOptional(),
            active_tasks_over_estimate_count: z.number().exactOptional(),
            utilization: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      invoice_progress: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            completion_percentage: z.number().exactOptional(),
            work_value: z.number().exactOptional(),
            invoiced_amount: z.number().exactOptional(),
            paid_amount: z.number().exactOptional(),
            outstanding_amount: z.number().exactOptional(),
            unbilled_amount: z.number().exactOptional(),
            invoice_progress: z.number().exactOptional(),
            paid_progress: z.number().exactOptional(),
            currency_id: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      forecast_completion: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            average_daily_velocity: z.number().exactOptional(),
            remaining_hours: z.number().exactOptional(),
            forecast_finish_date: z.string().exactOptional(),
            due_date: z.any().nullable().exactOptional(),
            schedule_variance_days: z.any().nullable().exactOptional(),
          }),
        )
        .exactOptional(),
      project_health: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            health_score: z.number().exactOptional(),
            health_status: z.string().exactOptional(),
            indicators: z.any().exactOptional(),
          }),
        )
        .exactOptional(),
      team_contribution: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            team_contribution: z.array(z.object({})).exactOptional(),
          }),
        )
        .exactOptional(),
      time_distribution: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            time_distribution: z.array(z.object({})).exactOptional(),
          }),
        )
        .exactOptional(),
      unbilled_hours: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            unbilled_hours: z.number().exactOptional(),
            unbilled_amount: z.number().exactOptional(),
            uninvoiced_tasks: z.number().exactOptional(),
            currency_id: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      velocity_trend: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            velocity_trend: z.array(z.object({})).exactOptional(),
          }),
        )
        .exactOptional(),
      timeline_variance: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            due_date: z.any().nullable().exactOptional(),
            forecast_finish_date: z.string().exactOptional(),
            completion_percentage: z.number().exactOptional(),
            ideal_progress_percentage: z.any().nullable().exactOptional(),
            schedule_variance_days: z.any().nullable().exactOptional(),
          }),
        )
        .exactOptional(),
      expense_breakdown: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            expense_breakdown: z.array(z.object({})).exactOptional(),
          }),
        )
        .exactOptional(),
      cumulative_spend: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            cumulative_spend: z.array(z.object({})).exactOptional(),
          }),
        )
        .exactOptional(),
      profitability: z
        .array(
          z.object({
            project_id: z.string().exactOptional(),
            project_name: z.string().exactOptional(),
            client_id: z.string().exactOptional(),
            invoiced_amount: z.number().exactOptional(),
            expense_amount: z.number().exactOptional(),
            net_margin: z.number().exactOptional(),
            margin_ratio: z.number().exactOptional(),
            currency_id: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      metadata: z
        .object({
          project_count: z.number().exactOptional(),
          include_drafts: z.boolean().exactOptional(),
          generated_at: z.string().exactOptional(),
          can_view_financials: z.boolean().exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      project: z.string(),
      date_range: ChartDateRequestPropertiesDateRangeSchema.exactOptional(),
      start_date: z.iso.date().exactOptional(),
      end_date: z.iso.date().exactOptional(),
      include_drafts: z.boolean().exactOptional(),
      bucket_type: z.enum(['daily', 'weekly', 'monthly']).default('daily').exactOptional(),
    }),
  )
  .output(
    z.object({
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      bucket_type: z.string().exactOptional(),
      project: z
        .object({
          id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          client_id: z.string().exactOptional(),
          start_date: z.string().exactOptional(),
          due_date: z.any().nullable().exactOptional(),
          budgeted_hours: z.number().exactOptional(),
          task_estimated_hours: z.number().exactOptional(),
          task_rate: z.number().exactOptional(),
          budgeted_amount: z.number().exactOptional(),
          currency_id: z.string().exactOptional(),
        })
        .exactOptional(),
      markers: z
        .object({
          due_date: z.any().nullable().exactOptional(),
          budgeted_hours: z.number().exactOptional(),
          task_estimated_hours: z.number().exactOptional(),
          budgeted_amount: z.number().exactOptional(),
        })
        .exactOptional(),
      series: z
        .array(
          z.object({
            period: z.string().exactOptional(),
            date: z.string().exactOptional(),
            period_start: z.string().exactOptional(),
            period_end: z.string().exactOptional(),
            logged_hours: z.number().exactOptional(),
            billable_hours: z.number().exactOptional(),
            task_value: z.number().exactOptional(),
            invoiced_amount: z.number().exactOptional(),
            paid_to_date: z.number().exactOptional(),
            outstanding_amount: z.number().exactOptional(),
            expense_amount: z.number().exactOptional(),
            net_invoiced_amount: z.number().exactOptional(),
            net_paid_amount: z.number().exactOptional(),
            task_log_count: z.number().exactOptional(),
            invoice_count: z.number().exactOptional(),
            expense_count: z.number().exactOptional(),
            cumulative_logged_hours: z.number().exactOptional(),
            cumulative_billable_hours: z.number().exactOptional(),
            cumulative_task_value: z.number().exactOptional(),
            cumulative_invoiced_amount: z.number().exactOptional(),
            cumulative_paid_to_date: z.number().exactOptional(),
            cumulative_outstanding_amount: z.number().exactOptional(),
            cumulative_expense_amount: z.number().exactOptional(),
            cumulative_net_invoiced_amount: z.number().exactOptional(),
            cumulative_net_paid_amount: z.number().exactOptional(),
            budgeted_hours: z.number().exactOptional(),
            task_estimated_hours: z.number().exactOptional(),
            budgeted_amount: z.number().exactOptional(),
            ideal_hours: z.number().exactOptional(),
            ideal_amount: z.number().exactOptional(),
          }),
        )
        .exactOptional(),
      totals: z
        .object({
          logged_hours: z.number().exactOptional(),
          billable_hours: z.number().exactOptional(),
          task_value: z.number().exactOptional(),
          invoiced_amount: z.number().exactOptional(),
          paid_to_date: z.number().exactOptional(),
          outstanding_amount: z.number().exactOptional(),
          expense_amount: z.number().exactOptional(),
          net_invoiced_amount: z.number().exactOptional(),
          net_paid_amount: z.number().exactOptional(),
        })
        .exactOptional(),
      metadata: z
        .object({
          can_view_financials: z.boolean().exactOptional(),
          unestimated_task_count: z.number().exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['product_key|asc', 'id|desc']] })
        .exactOptional(),
      status: z.string().exactOptional(),
      client_id: z.string().exactOptional(),
      created_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      is_deleted: z.stringbool().exactOptional(),
      filter_deleted_clients: z.string().exactOptional(),
      vendor_id: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      product_key: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(ProductSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
  )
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
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({
          description: 'The hashed ID of the user assigned to this product.',
          examples: ['pR0j3'],
        })
        .exactOptional(),
      project_id: z
        .string()
        .meta({
          description: 'The hashed ID of the project that this product is associated with.',
          examples: ['pR0j3'],
        })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({
          description: 'The hashed ID of the vendor that this product is associated with.',
          examples: ['pR0j3'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom value field 1.', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom value field 2.', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom value field 3.', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom value field 4.', examples: ['Custom value 4'] })
        .exactOptional(),
      product_key: z
        .string()
        .meta({ description: 'The product key.', examples: ['1234'] })
        .exactOptional(),
      notes: z
        .string()
        .meta({
          description: 'Notes about the product.',
          examples: ['These are some notes about the product.'],
        })
        .exactOptional(),
      cost: z
        .number()
        .meta({ description: 'The cost of the product.', examples: [10] })
        .exactOptional(),
      price: z
        .number()
        .meta({ description: 'The price of the product.', examples: [20] })
        .exactOptional(),
      quantity: z
        .number()
        .default(1)
        .meta({ description: 'The quantity of the product.', examples: [5] })
        .exactOptional(),
      tax_name1: z
        .string()
        .meta({
          description: 'The default tax name associated with this product',
          examples: ['Tax 1'],
        })
        .exactOptional(),
      tax_rate1: z
        .number()
        .meta({ description: 'The default tax rate for this product', examples: [10] })
        .exactOptional(),
      tax_name2: z
        .string()
        .meta({
          description: 'The default tax name associated with this product',
          examples: ['Tax 2'],
        })
        .exactOptional(),
      tax_rate2: z
        .number()
        .meta({ description: 'The default tax rate for this product', examples: [5] })
        .exactOptional(),
      tax_name3: z
        .string()
        .meta({
          description: 'The default tax name associated with this product',
          examples: ['Tax 3'],
        })
        .exactOptional(),
      tax_rate3: z
        .number()
        .meta({ description: 'The default tax rate for this product', examples: [0] })
        .exactOptional(),
      in_stock_quantity: z
        .int32()
        .default(0)
        .meta({
          description:
            'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
        })
        .exactOptional(),
      stock_notification: z
        .boolean()
        .default(true)
        .meta({ description: 'Indicates whether stock notifications are enabled for this product' })
        .exactOptional(),
      stock_notification_threshold: z
        .int32()
        .default(0)
        .meta({
          description:
            'The minimum quantity threshold for which stock notifications will be triggered',
        })
        .exactOptional(),
      max_quantity: z
        .int32()
        .meta({ description: 'The maximum quantity that can be ordered for this product' })
        .exactOptional(),
      product_image: z
        .string()
        .meta({ description: 'The URL of the product image' })
        .exactOptional(),
      tax_id: z
        .string()
        .default('1')
        .meta({
          description:
            "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
          examples: ['1'],
        })
        .exactOptional(),
      income_account_id: z
        .string()
        .meta({
          description:
            'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
          examples: ['42'],
        })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProductSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProductSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
      assigned_user_id: z
        .string()
        .meta({
          description: 'The hashed ID of the user assigned to this product.',
          examples: ['pR0j3'],
        })
        .exactOptional(),
      project_id: z
        .string()
        .meta({
          description: 'The hashed ID of the project that this product is associated with.',
          examples: ['pR0j3'],
        })
        .exactOptional(),
      vendor_id: z
        .string()
        .meta({
          description: 'The hashed ID of the vendor that this product is associated with.',
          examples: ['pR0j3'],
        })
        .exactOptional(),
      custom_value1: z
        .string()
        .meta({ description: 'Custom value field 1.', examples: ['Custom value 1'] })
        .exactOptional(),
      custom_value2: z
        .string()
        .meta({ description: 'Custom value field 2.', examples: ['Custom value 2'] })
        .exactOptional(),
      custom_value3: z
        .string()
        .meta({ description: 'Custom value field 3.', examples: ['Custom value 3'] })
        .exactOptional(),
      custom_value4: z
        .string()
        .meta({ description: 'Custom value field 4.', examples: ['Custom value 4'] })
        .exactOptional(),
      product_key: z
        .string()
        .meta({ description: 'The product key.', examples: ['1234'] })
        .exactOptional(),
      notes: z
        .string()
        .meta({
          description: 'Notes about the product.',
          examples: ['These are some notes about the product.'],
        })
        .exactOptional(),
      cost: z
        .number()
        .meta({ description: 'The cost of the product.', examples: [10] })
        .exactOptional(),
      price: z
        .number()
        .meta({ description: 'The price of the product.', examples: [20] })
        .exactOptional(),
      quantity: z
        .number()
        .default(1)
        .meta({ description: 'The quantity of the product.', examples: [5] })
        .exactOptional(),
      tax_name1: z
        .string()
        .meta({
          description: 'The default tax name associated with this product',
          examples: ['Tax 1'],
        })
        .exactOptional(),
      tax_rate1: z
        .number()
        .meta({ description: 'The default tax rate for this product', examples: [10] })
        .exactOptional(),
      tax_name2: z
        .string()
        .meta({
          description: 'The default tax name associated with this product',
          examples: ['Tax 2'],
        })
        .exactOptional(),
      tax_rate2: z
        .number()
        .meta({ description: 'The default tax rate for this product', examples: [5] })
        .exactOptional(),
      tax_name3: z
        .string()
        .meta({
          description: 'The default tax name associated with this product',
          examples: ['Tax 3'],
        })
        .exactOptional(),
      tax_rate3: z
        .number()
        .meta({ description: 'The default tax rate for this product', examples: [0] })
        .exactOptional(),
      in_stock_quantity: z
        .int32()
        .default(0)
        .meta({
          description:
            'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
        })
        .exactOptional(),
      stock_notification: z
        .boolean()
        .default(true)
        .meta({ description: 'Indicates whether stock notifications are enabled for this product' })
        .exactOptional(),
      stock_notification_threshold: z
        .int32()
        .default(0)
        .meta({
          description:
            'The minimum quantity threshold for which stock notifications will be triggered',
        })
        .exactOptional(),
      max_quantity: z
        .int32()
        .meta({ description: 'The maximum quantity that can be ordered for this product' })
        .exactOptional(),
      product_image: z
        .string()
        .meta({ description: 'The URL of the product image' })
        .exactOptional(),
      tax_id: z
        .string()
        .default('1')
        .meta({
          description:
            "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
          examples: ['1'],
        })
        .exactOptional(),
      income_account_id: z
        .string()
        .meta({
          description:
            'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
          examples: ['42'],
        })
        .exactOptional(),
      tags: z
        .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
        .meta({
          description:
            'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProductSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProductSchema.exactOptional() }))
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
  .input(
    z.object({
      id: z.string(),
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProductSchema.exactOptional() }))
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
  .input(
    z.object({
      include: z
        .string()
        .meta({ examples: ['first_load'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProductSchema.exactOptional() }))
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
    z.object({
      index: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
      action: z
        .string()
        .meta({
          description: 'The action to perform ie. archive / restore / delete / set_tax_id',
          examples: ['archive'],
        }),
      ids: z.array(
        z
          .string()
          .meta({
            description: 'string array of client hashed ids',
            examples: ['2J234DFA,D2J234DFA,D2J234DFA'],
          }),
      ),
      tax_id: z
        .string()
        .meta({
          description:
            "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
          examples: ['1'],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(ProductSchema).exactOptional() }))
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
  .input(z.object({ id: z.string(), include: z.string().exactOptional() }))
  .output(z.object({ data: ProductSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
