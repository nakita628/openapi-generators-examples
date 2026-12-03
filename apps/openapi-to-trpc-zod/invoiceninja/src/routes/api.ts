import { initTRPC, TRPCError } from '@trpc/server'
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
  ClientGatewayTokenRequestSchema,
  ClientGatewayTokenSchema,
  ClientSchema,
  ClientSettingsSchema,
  CompanyGatewaySchema,
  CompanyLedgerSchema,
  CompanyRequestSchema,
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
  ExpenseRequestSchema,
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
  RecurringExpenseRequestSchema,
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
  UserRequestSchema,
  UserSchema,
  VendorSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1Login: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Activities: t.procedure
    .input(
      z.object({
        include: z.string().exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(ActivitySchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActivitiesDownloadEntityActivityId: t.procedure
    .input(z.object({ include: z.string().exactOptional(), activity_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActivitiesEntity: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActivitiesNotes: t.procedure
    .input(z.object({}))
    .output(z.object({ data: ActivitySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PasskeysLoginOptions: t.procedure
    .input(z.object({ email: z.string().meta({ examples: ['demo@invoiceninja.com'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SettingsPasskeys: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SettingsPasskeys: t.procedure
    .input(
      z.object({
        challenge_token: z.string(),
        credential: z.any(),
        name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsPasskeysOptions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SettingsPasskeysPasskey: t.procedure
    .input(z.object({ passkey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Refresh: t.procedure
    .input(
      z.object({
        updated_at: z.number().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YodleeRefresh: t.procedure.output(CreditSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BankIntegrations: t.procedure
    .input(
      z.object({
        include: z.string().exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        rows: z.number().exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrations: t.procedure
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
            description:
              'When the bank integration was last changed, as a Unix timestamp in seconds',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankIntegrationsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
            description:
              'When the bank integration was last changed, as a Unix timestamp in seconds',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankIntegrationsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: BankIntegrationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsRefreshAccounts: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(BankIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsRemoveAccountAccId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        acc_id: z.string(),
      }),
    )
    .output(BankIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsGetTransactionsAccId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        acc_id: z.string(),
      }),
    )
    .output(BankIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactions: t.procedure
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
        rows: z.number().exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactions: t.procedure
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
            description:
              'When the bank transaction was last changed, as a Unix timestamp in seconds',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: BankTransactionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankTransactionsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
            description:
              'When the bank transaction was last changed, as a Unix timestamp in seconds',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankTransactionsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: BankTransactionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: BankTransactionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: BankTransactionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionsMatch: t.procedure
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
                description:
                  'The hashed vendor id for the expense created from a debit transaction',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRules: t.procedure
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
        rows: z.number().exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionRules: t.procedure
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
            description:
              'When the bank transaction rule was created, as a Unix timestamp in seconds',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: BankTransactionRuleSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankTransactionRulesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
            description:
              'When the bank transaction rule was created, as a Unix timestamp in seconds',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankTransactionRulesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: BankTransactionRuleSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: BankTransactionRuleSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: BankTransactionRuleSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionRulesBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsTotals: t.procedure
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
        rows: z.number().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsTotalsV2: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsChartSummaryV2: t.procedure
    .input(z.object({}))
    .output(
      z
        .looseObject({
          start_date: z.string().exactOptional(),
          end_date: z.string().exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              ['start_date', 'end_date'].includes(key) || z.object({}).safeParse(value).success,
          ),
        ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsCalculatedFields: t.procedure
    .input(z.object({}))
    .output(z.number())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokens: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientGatewayTokens: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        body: ClientGatewayTokenRequestSchema,
      }),
    )
    .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ClientGatewayTokensId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        body: ClientGatewayTokenRequestSchema,
      }),
    )
    .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientGatewayTokensId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ClientGatewayTokenSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Companies: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(CompanySchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Companies: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CompanyUserSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CompanySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CompanySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompaniesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        body: CompanyRequestSchema,
      }),
    )
    .output(z.object({ data: CompanySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CompaniesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CompanySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CompanySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CompanySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesCompanyDefault: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        company: z.string(),
      }),
    )
    .output(z.object({ data: CompanySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesCurrent: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CompanySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGateways: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGateways: t.procedure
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
        gateway: GatewaySchema.meta({
          description: 'The gateway provider details, when included',
        }).exactOptional(),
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
          .meta({
            description: 'Deprecated and not used. require_shipping_address is used instead',
          })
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
          .meta({
            description: 'When the gateway was last changed, as a Unix timestamp in seconds',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyGatewaysId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        gateway_key: z
          .string()
          .meta({ description: 'The gateway key (hash)', examples: ['2'] })
          .exactOptional(),
        gateway: GatewaySchema.meta({
          description: 'The gateway provider details, when included',
        }).exactOptional(),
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
          .meta({
            description: 'Deprecated and not used. require_shipping_address is used instead',
          })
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
          .meta({
            description: 'When the gateway was last changed, as a Unix timestamp in seconds',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CompanyGatewaysId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGatewaysBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyLedger: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ConnectedAccount: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Designs: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['name|asc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(DesignSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Designs: t.procedure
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
          .meta({
            description: 'A comma separated list of the entities the design can be used for',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: DesignSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DesignsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
          .meta({
            description: 'A comma separated list of the entities the design can be used for',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DesignsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: DesignSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: DesignSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: DesignSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DesignsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Documents: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['created_at|desc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(DocumentSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Emails: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategories: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpenseCategories: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesCreate: t.procedure
    .output(z.object({ data: ExpenseCategorySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ExpenseCategorySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExpenseCategoriesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExpenseCategoriesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ExpenseCategorySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesIdEdit: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ExpenseCategorySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpenseCategoriesBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Expenses: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['date|desc', 'amount|asc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(ExpenseSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Expenses: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        body: ExpenseRequestSchema,
      }),
    )
    .output(z.object({ data: ExpenseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ExpenseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExpensesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        body: ExpenseRequestSchema,
      }),
    )
    .output(z.object({ data: ExpenseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExpensesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ExpenseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ExpenseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ExpenseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpensesBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpensesIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ExpenseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Export: t.procedure
    .output(z.object({ message: z.string().exactOptional(), url: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettings: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettings: t.procedure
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
          .meta({
            description: 'When the group setting was created, as a Unix timestamp in seconds',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: GroupSettingSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: GroupSettingSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GroupSettingsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
          .meta({
            description: 'When the group setting was created, as a Unix timestamp in seconds',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GroupSettingsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: GroupSettingSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: GroupSettingSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettingsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettingsIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: GroupSettingSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Preimport: t.procedure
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
                    [
                      'invoice.number',
                      'invoice.amount',
                      'client.name',
                      'item.quantity',
                      'item.cost',
                    ],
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Import: t.procedure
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
          .meta({
            examples: ["Your import has started, we'll send you an email once it completes."],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportJson: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ConfirmPurchase: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProcessWebhook: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClaimLicense: t.procedure
    .input(z.object({ license_key: z.string(), product_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Logout: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesPurgeCompany: t.procedure
    .input(z.object({ company: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesPurgeSaveSettingsCompany: t.procedure
    .input(z.object({ company: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OneTimeToken: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTerms: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentTerms: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PaymentTermSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PaymentTermSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PaymentTermsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PaymentTermsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PaymentTermSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PaymentTermSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentTermsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Ping: t.procedure
    .output(
      z.object({ company_name: z.string().exactOptional(), user_name: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HealthCheck: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LastError: t.procedure
    .output(z.object({ last_error: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PostmarkWebhook: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Preview: t.procedure
    .input(
      z.object({
        entity: z
          .enum(['invoice', 'quote', 'credit', 'recurring_invoice'])
          .meta({ description: 'The entity type to render' })
          .exactOptional(),
        entity_id: z
          .string()
          .meta({
            description:
              'The hashed id of the entity to render; -1 or absent renders a blank entity',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PreviewPurchaseOrder: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpenses: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpenses: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        body: RecurringExpenseRequestSchema,
      }),
    )
    .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringExpensesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        body: RecurringExpenseRequestSchema,
      }),
    )
    .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringExpensesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpensesBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpensesIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringExpenseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotes: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotes: t.procedure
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
            description:
              'The due date for the deposit/partial amount, an empty string when not set',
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
            description:
              'The hashed id of the project the recurring quote belongs to; empty if none',
          })
          .exactOptional(),
        recurring_dates: z
          .array(z.object({}))
          .meta({ description: 'The upcoming dates quotes are generated on' })
          .exactOptional(),
        subscription_id: z
          .string()
          .meta({
            description: 'The hashed id of the subscription that created the recurring quote',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringQuotesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
            description:
              'The due date for the deposit/partial amount, an empty string when not set',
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
            description:
              'The hashed id of the project the recurring quote belongs to; empty if none',
          })
          .exactOptional(),
        recurring_dates: z
          .array(z.object({}))
          .meta({ description: 'The upcoming dates quotes are generated on' })
          .exactOptional(),
        subscription_id: z
          .string()
          .meta({
            description: 'The hashed id of the subscription that created the recurring quote',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringQuotesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotesIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringQuoteSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotesBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsContacts: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClients: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsCredits: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsDocuments: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsExpenses: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsInvoiceItems: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsInvoices: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPayments: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProducts: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProductSales: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProfitloss: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsQuoteItems: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsQuotes: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsRecurringInvoices: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTasks: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsActivities: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientContacts: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsArDetailReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsArSummaryReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientBalanceReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientSalesReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTaxSummaryReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTaxPeriodReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsUserSalesReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProjects: t.procedure
    .input(GenericReportSchemaSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPreviewHash: t.procedure
    .input(z.object({ hash: z.string(), body: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExportsPreviewHash: t.procedure
    .input(z.object({ hash: z.string(), body: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfUpdate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfUpdateCheckVersion: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Statics: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Subscriptions: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Subscriptions: t.procedure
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
          .meta({
            description: 'Indicates whether the discount is a fixed amount',
            examples: [true],
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SubscriptionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: SubscriptionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubscriptionsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
          .meta({
            description: 'Indicates whether the discount is a fixed amount',
            examples: [true],
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubscriptionsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: SubscriptionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: SubscriptionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Scheduler: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SupportMessagesSend: t.procedure
    .input(
      z.object({
        message: z.string().meta({ description: 'The support message' }).exactOptional(),
      }),
    )
    .output(z.array(z.string().meta({ description: 'Server response', examples: ['success'] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemLogs: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['created_at|desc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SystemLogSchema).exactOptional(),
        meta: MetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemLogsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(SystemLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulers: t.procedure
    .output(z.object({ data: z.array(TaskSchedulerSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskSchedulers: t.procedure
    .input(TaskSchedulerSchemaSchema)
    .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaskSchedulersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaskSchedulersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersIdEdit: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TaskSchedulerSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskSchedulersBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatuses: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['sort_order|asc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TaskStatusSchema).exactOptional(),
        meta: MetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskStatuses: t.procedure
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
            description:
              'The sort order of the status, null when the statuses have not been sorted',
            examples: [1],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TaskStatusSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TaskStatusSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: TaskStatusSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaskStatusesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
            description:
              'The sort order of the status, null when the statuses have not been sorted',
            examples: [1],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TaskStatusSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaskStatusesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: TaskStatusSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: TaskStatusSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskStatusesBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRates: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['name|asc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(TaxRateSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaxRates: t.procedure
    .input(TaxRateRequestSchema)
    .output(z.object({ data: TaxRateSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesCreate: t.procedure
    .output(z.object({ data: TaxRateSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TaxRateSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaxRatesId: t.procedure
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
          .meta({
            description: 'When the tax rate was last changed, as a Unix timestamp in seconds',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TaxRateSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaxRatesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TaxRateSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesIdEdit: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TaxRateSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaxRatesBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Templates: t.procedure
    .input(
      z.object({
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TemplatesPreviewHash: t.procedure
    .input(z.object({ hash: z.string(), body: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Search: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tokens: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tokens: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CompanyTokenSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TokensId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TokensId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CompanyTokenSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CompanyTokenSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CompanyTokenSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['first_name|asc', 'email|asc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(UserSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        body: UserRequestSchema,
      }),
    )
    .output(z.object({ data: UserSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UserSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: UserSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        body: UserRequestSchema,
      }),
    )
    .output(z.object({ data: UserSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserDetachFromCompany: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        user: z.string(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserInvite: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        user: z.string(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UserUserReconfirm: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        user: z.string(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Webhooks: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['created_at|desc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(WebhookSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Webhooks: t.procedure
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
          .meta({
            description: 'When the webhook was last changed, as a Unix timestamp in seconds',
          })
          .exactOptional(),
        user_id: z
          .string()
          .meta({ description: 'The hashed id of the user who created the webhook' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: WebhookSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: WebhookSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WebhooksId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
          .meta({
            description: 'When the webhook was last changed, as a Unix timestamp in seconds',
          })
          .exactOptional(),
        user_id: z
          .string()
          .meta({ description: 'The hashed id of the user who created the webhook' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: WebhookSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WebhooksId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: WebhookSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: WebhookSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: WebhookSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhooksBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsVendors: t.procedure
    .input(
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPurchaseOrders: t.procedure
    .input(
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPurchaseOrderItems: t.procedure
    .input(
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsRecurringInvoiceItems: t.procedure
    .input(
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsLocations: t.procedure
    .input(
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientLocations: t.procedure
    .input(
      z.object({
        date_range: z.string().exactOptional(),
        report_keys: z.array(z.object({})).exactOptional(),
        send_email: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSteps: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RefreshReact: t.procedure
    .input(z.object({ created_at: z.int().exactOptional(), updated_at: z.int().exactOptional() }))
    .output(
      z.object({
        data: z.array(CompanyUserSchema).exactOptional(),
        meta: MetaSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginPrecheck: t.procedure
    .input(z.object({ email: z.string().exactOptional() }))
    .output(
      z.object({
        methods: z.array(z.string()).exactOptional(),
        secret_required: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGatewaysCompanyGatewayClone: t.procedure
    .input(z.object({ company_gateway: z.string() }))
    .output(z.object({ data: CompanyGatewaySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhooksWebhookRetry: t.procedure
    .input(
      z.object({
        webhook: z.string(),
        entity: z.string().exactOptional(),
        entity_id: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: WebhookSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FiltersEntity: t.procedure
    .input(z.object({ entity: z.string() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivePreview: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesCompanyLogo: t.procedure.input(z.object({ company: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DocumentsDocumentDownload: t.procedure
    .input(z.object({ document: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyUsersUser: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyUsersUserFlutterSettings: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        user: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Credits: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['number|asc', 'balance|desc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(CreditSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Credits: t.procedure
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
        client_id: z
          .string()
          .meta({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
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
          .meta({
            description: 'The project associated with this credit',
            examples: ['Opnel5aKBz'],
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
    .output(z.object({ data: CreditSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CreditSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CreditsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        user_id: z
          .string()
          .meta({ description: 'The user hashed id', examples: ['AxP7K9nY5z'] })
          .exactOptional(),
        assigned_user_id: z
          .string()
          .meta({ description: 'The assigned user hashed id', examples: ['Bw2M8vR4qL'] })
          .exactOptional(),
        client_id: z
          .string()
          .meta({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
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
          .meta({
            description: 'The project associated with this credit',
            examples: ['Opnel5aKBz'],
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
    .output(z.object({ data: CreditSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CreditsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CreditSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CreditSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CreditSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CreditsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditInvitationKeyDownload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        invitation_key: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CreditsIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: CreditSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsCreditAction: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocument: t.procedure
    .input(z.object({ document: z.string() }))
    .output(z.object({ data: DocumentSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DocumentsDocument: t.procedure
    .input(
      z.object({
        document: z.string(),
        name: z.string().exactOptional(),
        is_public: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ data: DocumentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocument: t.procedure
    .input(z.object({ document: z.string() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentEdit: t.procedure
    .input(z.object({ document: z.string() }))
    .output(z.object({ data: DocumentSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsBulk: t.procedure
    .input(DocumentBulkRequestSchema)
    .output(
      z.xor([
        z.object({ data: z.array(DocumentSchema), meta: MetaSchema.exactOptional() }),
        z.object({ message: z.string() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tags: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        entity_type: z.enum(['task', 'project']),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(TagSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tags: t.procedure
    .input(TagRequestSchema)
    .output(z.object({ data: TagSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsCreate: t.procedure
    .output(z.object({ data: TagSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TagSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TagSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsIdEdit: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: TagSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagsBulk: t.procedure
    .input(
      z.object({
        action: z.enum(['archive', 'restore', 'delete']),
        ids: z
          .array(z.string().meta({ examples: ['Opnel5aKBz'] }))
          .meta({ description: 'Array of hashed tag IDs to action' }),
      }),
    )
    .output(z.object({ data: z.array(TagSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Locations: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['name|desc']] })
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(LocationSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Locations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsId: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: LocationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LocationsId: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: LocationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsIdEdit: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: LocationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsCreate: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: LocationSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LocationsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoices: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['number|asc', 'next_send_date|desc']] })
          .exactOptional(),
        client_id: z.string().exactOptional(),
        created_at: z.int().exactOptional(),
        updated_at: z.int().exactOptional(),
        is_deleted: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoices: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringInvoicesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringInvoicesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoicesBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoicesIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: RecurringInvoiceSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tasks: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['due_date|asc', 'id|desc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(TaskSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tasks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: TaskSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TasksId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TasksId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: TaskSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: TaskSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TaskSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: TaskSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksSort: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DesignsSetDefault: t.procedure
    .input(DesignDefaultRequestSchema)
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Quotes: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['number|asc', 'id|desc']] })
          .exactOptional(),
        status: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        created_at: z.int().exactOptional(),
        updated_at: z.int().exactOptional(),
        is_deleted: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Quotes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: QuoteSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QuotesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QuotesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: QuoteSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: QuoteSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: QuoteSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QuotesBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesIdAction: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        action: z.string(),
      }),
    )
    .output(z.object({ data: QuoteSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuoteInvitationKeyDownload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        invitation_key: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QuotesIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: QuoteSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Invoices: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['number|asc', 'balance|desc']] })
          .exactOptional(),
        status: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        created_at: z.int().exactOptional(),
        updated_at: z.int().exactOptional(),
        is_deleted: z.boolean().exactOptional(),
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
        status_id: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(InvoiceSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Invoices: t.procedure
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
        client_id: z
          .string()
          .meta({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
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
          .meta({
            description: 'The project associated with this invoice',
            examples: ['Opnel5aKBz'],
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
    .output(z.object({ data: InvoiceSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: InvoiceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1InvoicesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        user_id: z
          .string()
          .meta({ description: 'The user hashed id', examples: ['AxP7K9nY5z'] })
          .exactOptional(),
        assigned_user_id: z
          .string()
          .meta({ description: 'The assigned user hashed id', examples: ['Bw2M8vR4qL'] })
          .exactOptional(),
        client_id: z
          .string()
          .meta({ description: 'The client hashed id', examples: ['Ht5N9cX3jK'] }),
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
          .meta({
            description: 'The project associated with this invoice',
            examples: ['Opnel5aKBz'],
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
    .output(z.object({ data: InvoiceSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InvoicesId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: InvoiceSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: InvoiceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesCreate: t.procedure
    .output(z.object({ data: InvoiceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdAction: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        action: z.string(),
      }),
    )
    .output(z.object({ data: InvoiceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoiceInvitationKeyDownload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        invitation_key: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdDownload: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InvoicesIdDeliveryNote: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: InvoiceSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesInvoicePaymentSchedule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InvoicesInvoicePaymentSchedule: t.procedure
    .input(z.object({ invoice: z.string() }))
    .output(z.object({ data: InvoiceSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesUpdateReminders: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Projects: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['name|asc', 'due_date|desc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(ProjectSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Projects: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ProjectSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ProjectsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ProjectsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ProjectSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ProjectSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProjectsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProjectsIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ProjectSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Vendors: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['name|asc', 'id|desc']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(VendorSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Vendors: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: VendorSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VendorsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VendorsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: VendorSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: VendorSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: VendorSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VendorsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VendorsIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: VendorSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Payments: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['date|desc', 'amount|asc']] })
          .exactOptional(),
        status: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        created_at: z.int().exactOptional(),
        updated_at: z.int().exactOptional(),
        is_deleted: z.boolean().exactOptional(),
        filter_deleted_clients: z.string().exactOptional(),
        vendor_id: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        number: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(PaymentSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Payments: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        email_receipt: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PaymentSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PaymentsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PaymentsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PaymentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PaymentSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PaymentSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsRefund: t.procedure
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
          .meta({
            description: 'The project associated with this payment',
            examples: ['Opnel5aKBz'],
          })
          .exactOptional(),
        vendor_id: z
          .string()
          .meta({
            description: 'The vendor associated with this payment',
            examples: ['Opnel5aKBz'],
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PaymentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailsClientHistoryClient: t.procedure
    .input(z.object({ client: z.string() }))
    .output(z.array(z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailsEntityHistory: t.procedure
    .input(EntityEmailHistoryRequestSchema)
    .output(z.array(z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Clients: t.procedure
    .input(
      z.object({
        include: z.string().exactOptional(),
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['name|desc', 'balance|asc']] })
          .exactOptional(),
        status: z.string().exactOptional(),
        created_at: z.int().exactOptional(),
        updated_at: z.int().exactOptional(),
        is_deleted: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Clients: t.procedure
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
        country_id: CountryTypeSchema.meta({
          description:
            "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
          examples: [1],
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsId: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ClientSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ClientsId: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
        id: z.string(),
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
        country_id: CountryTypeSchema.meta({
          description:
            "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
          examples: [1],
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientsId: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ClientSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsIdEdit: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ClientSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsCreate: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdUpload: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ClientSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdPurge: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdMergeableClientHashedIdMerge: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
        id: z.string(),
        mergeable_client_hashed_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientStatement: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
        send_email: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReactivateEmailBounceId: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
        bounce_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientUpdateTaxData: t.procedure
    .input(
      z.object({
        index: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        include: z.string().exactOptional(),
        client: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientDocuments: t.procedure
    .input(
      z.object({
        client: z.string(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(DocumentSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientShowSettings: t.procedure
    .input(z.object({ client: z.string() }))
    .output(
      z.object({
        group_settings: z.array(z.object({})).exactOptional(),
        client_settings: z.array(z.object({})).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsClientVatStatus: t.procedure
    .input(z.object({ client: z.string() }))
    .output(z.object({ message: z.string().nullable().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrders: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PurchaseOrdersId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PurchaseOrdersId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrdersBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersIdAction: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
        action: z.string(),
      }),
    )
    .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrdersIdUpload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: PurchaseOrderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrderInvitationKeyDownload: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        invitation_key: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsChartSummary: t.procedure
    .input(ChartDateRequestSchema)
    .output(
      z
        .looseObject({
          start_date: z.string().exactOptional(),
          end_date: z.string().exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              ['start_date', 'end_date'].includes(key) || z.object({}).safeParse(value).success,
          ),
        ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsEntityTotals: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsAnalyticsSummary: t.procedure
    .input(ChartDateRequestSchema)
    .output(
      z
        .looseObject({
          start_date: z.string().exactOptional(),
          end_date: z.string().exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              ['start_date', 'end_date'].includes(key) || z.object({}).safeParse(value).success,
          ),
        ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsAnalyticsTotals: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsCashflowForecast: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsClientPaymentAnalytics: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsProjectAnalyticsProject: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsProjectBurnupProject: t.procedure
    .input(
      z.object({
        project: z.string(),
        date_range: z.unknown().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Products: t.procedure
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
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ examples: [['product_key|asc', 'id|desc']] })
          .exactOptional(),
        status: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        created_at: z.int().exactOptional(),
        updated_at: z.int().exactOptional(),
        is_deleted: z.boolean().exactOptional(),
        filter_deleted_clients: z.string().exactOptional(),
        vendor_id: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        product_key: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({ data: z.array(ProductSchema).exactOptional(), meta: MetaSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Products: t.procedure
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
          .meta({
            description: 'Indicates whether stock notifications are enabled for this product',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ProductSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ProductsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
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
          .meta({
            description: 'Indicates whether stock notifications are enabled for this product',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ProductsId: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ProductSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsIdEdit: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
        id: z.string(),
      }),
    )
    .output(z.object({ data: ProductSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsCreate: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['first_load'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProductSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductsBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductsIdUpload: t.procedure
    .input(z.object({ include: z.string().exactOptional(), id: z.string() }))
    .output(z.object({ data: ProductSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
