import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          include_static: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['include_static=true'] }),
          ),
          clear_cache: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['clear_cache=true'] }),
          ),
          email: Schema.String.annotate({
            description: 'The users email address.',
            jsonSchemaExamples: ['demo@invoiceninja.com'],
          }),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user password. Optional when performing passkey passwordless login.',
              jsonSchemaExamples: ['Password0'],
            }),
          ),
          one_time_password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The one time password if 2FA is enabled',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          passkey_challenge_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Challenge token returned by passkey login options or second-factor challenge.',
              jsonSchemaExamples: ['f8f0cf1f4f6c4de5b6d6c5d4a0f8e5b2b89e1f1a'],
            }),
          ),
          passkey_authentication: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'WebAuthn assertion payload.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CompanyUserSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Activities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ActivitySchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActivitiesDownloadEntityActivityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ include: Schema.optionalKey(Schema.String), activity_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActivitiesEntity: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({})))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                user: Schema.optionalKey(Schema.Unknown),
                invoice: Schema.optionalKey(Schema.Unknown),
                client: Schema.optionalKey(Schema.Unknown),
                activity_type_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                id: Schema.optionalKey(Schema.String),
                hashed_id: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(Schema.String),
                created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                ip: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActivitiesNotes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({})))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ActivitySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PasskeysLoginOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ jsonSchemaExamples: ['demo@invoiceninja.com'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SettingsPasskeys: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SettingsPasskeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challenge_token: Schema.String,
          credential: Schema.Unknown,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsPasskeysOptions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SettingsPasskeysPasskey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ passkey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Refresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updated_at: Schema.optionalKey(Schema.Number),
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          include_static: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['include_static=true'] }),
          ),
          clear_cache: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['clear_cache=true'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CompanyUserSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YodleeRefresh: t.procedure
    .output(Schema.toStandardSchemaV1(CreditSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          rows: Schema.optionalKey(Schema.Number),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['id|desc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(BankIntegrationSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The bank integration hashed id',
              jsonSchemaExamples: ['AS3df3A'],
              readOnly: true,
            }),
          ),
          bank_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The bank account id',
              jsonSchemaExamples: [1233434],
            }),
          ),
          bank_account_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the account',
              jsonSchemaExamples: ['My Checking Acc'],
            }),
          ),
          bank_account_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The account number',
              jsonSchemaExamples: ['111 234 2332'],
            }),
          ),
          bank_account_status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the bank account',
              jsonSchemaExamples: ['ACTIVE'],
            }),
          ),
          bank_account_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of account',
              jsonSchemaExamples: ['CREDITCARD'],
            }),
          ),
          balance: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The current bank balance if available',
              jsonSchemaExamples: [1000000],
            }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({ description: 'iso_3166_3 code', jsonSchemaExamples: ['USD'] }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          auto_sync: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the bank integration was created, as a Unix timestamp in seconds',
            }),
          ),
          disabled_upstream: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the bank connection was disabled by the provider and needs to be reconnected',
            }),
          ),
          from_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
            }),
          ),
          integration_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration provider, YODLEE or NORDIGEN' }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the bank integration has been deleted',
            }),
          ),
          nickname: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
            }),
          ),
          nordigen_institution_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
            }),
          ),
          provider_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The Yodlee provider account id the integration was created from, 0 when not set',
            }),
          ),
          provider_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the bank as reported by the bank data provider, an empty string when not set',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank integration was last changed, as a Unix timestamp in seconds',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          bank_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The bank account id',
              jsonSchemaExamples: [1233434],
            }),
          ),
          bank_account_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the account',
              jsonSchemaExamples: ['My Checking Acc'],
            }),
          ),
          bank_account_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The account number',
              jsonSchemaExamples: ['111 234 2332'],
            }),
          ),
          bank_account_status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the bank account',
              jsonSchemaExamples: ['ACTIVE'],
            }),
          ),
          bank_account_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of account',
              jsonSchemaExamples: ['CREDITCARD'],
            }),
          ),
          balance: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The current bank balance if available',
              jsonSchemaExamples: [1000000],
            }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({ description: 'iso_3166_3 code', jsonSchemaExamples: ['USD'] }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          auto_sync: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the bank integration was created, as a Unix timestamp in seconds',
            }),
          ),
          disabled_upstream: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the bank connection was disabled by the provider and needs to be reconnected',
            }),
          ),
          from_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
            }),
          ),
          integration_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration provider, YODLEE or NORDIGEN' }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the bank integration has been deleted',
            }),
          ),
          nickname: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
            }),
          ),
          nordigen_institution_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
            }),
          ),
          provider_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The Yodlee provider account id the integration was created from, 0 when not set',
            }),
          ),
          provider_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the bank as reported by the bank data provider, an empty string when not set',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank integration was last changed, as a Unix timestamp in seconds',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankIntegrationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankIntegrationSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(BankIntegrationSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsRefreshAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsRemoveAccountAccId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          acc_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsGetTransactionsAccId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          acc_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          rows: Schema.optionalKey(Schema.Number),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['date|desc', 'amount|asc']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(BankTransactionSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The bank integration hashed id',
              jsonSchemaExamples: ['AS3df3A'],
              readOnly: true,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          transaction_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the transaction rule',
              jsonSchemaExamples: [343434],
            }),
          ),
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The transaction amount',
              jsonSchemaExamples: [10],
            }),
          ),
          currency_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The currency ID of the currency',
              jsonSchemaExamples: ['1'],
            }),
          ),
          account_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The account type',
              jsonSchemaExamples: ['creditCard'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the transaction',
              jsonSchemaExamples: ['Potato purchases for kevin'],
            }),
          ),
          category_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The category id',
              jsonSchemaExamples: [1],
            }),
          ),
          category_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The category description',
              jsonSchemaExamples: ['Expenses'],
            }),
          ),
          base_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Either CREDIT or DEBIT',
              jsonSchemaExamples: ['CREDIT'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date of the transaction',
              jsonSchemaExamples: ['2022-09-01'],
            }),
          ),
          bank_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID number of the bank account',
              jsonSchemaExamples: [1],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagAssignmentSchema).annotate({
              description: 'Tags assigned to this entity',
            }),
          ),
          bank_integration_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the bank account (bank integration) the transaction was imported from',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          ninja_category_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the mapped Invoice Ninja expense category',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          status_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The bank transaction status id',
              jsonSchemaExamples: ['1'],
            }),
          ),
          participant: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The counterparty account identifier from the bank feed',
              jsonSchemaExamples: ['DE89370400440532013000'],
            }),
          ),
          participant_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The counterparty name from the bank feed',
              jsonSchemaExamples: ['ACME Supplies'],
            }),
          ),
          invoice_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated hashed invoice ids matched to this transaction',
              jsonSchemaExamples: ['JxboYBLegw,JxboYBLeXX'],
            }),
          ),
          expense_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed expense id created from this transaction',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          payment_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed payment id matched to this transaction',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed vendor id matched to this transaction',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          bank_transaction_rule_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the rule that matched this transaction',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the bank transaction is deleted',
              jsonSchemaExamples: [false],
            }),
          ),
          nordigen_transaction_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The upstream Nordigen/GoCardless transaction id',
              jsonSchemaExamples: ['20220101-abc123'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the bank transaction was created, as a Unix timestamp in seconds',
              jsonSchemaExamples: [1434342123],
              readOnly: true,
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank transaction was last changed, as a Unix timestamp in seconds',
              jsonSchemaExamples: [1434342123],
              readOnly: true,
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
              jsonSchemaExamples: [1434342123],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          transaction_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the transaction rule',
              jsonSchemaExamples: [343434],
            }),
          ),
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The transaction amount',
              jsonSchemaExamples: [10],
            }),
          ),
          currency_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The currency ID of the currency',
              jsonSchemaExamples: ['1'],
            }),
          ),
          account_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The account type',
              jsonSchemaExamples: ['creditCard'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the transaction',
              jsonSchemaExamples: ['Potato purchases for kevin'],
            }),
          ),
          category_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The category id',
              jsonSchemaExamples: [1],
            }),
          ),
          category_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The category description',
              jsonSchemaExamples: ['Expenses'],
            }),
          ),
          base_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Either CREDIT or DEBIT',
              jsonSchemaExamples: ['CREDIT'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date of the transaction',
              jsonSchemaExamples: ['2022-09-01'],
            }),
          ),
          bank_account_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID number of the bank account',
              jsonSchemaExamples: [1],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagAssignmentSchema).annotate({
              description: 'Tags assigned to this entity',
            }),
          ),
          bank_integration_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the bank account (bank integration) the transaction was imported from',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          ninja_category_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the mapped Invoice Ninja expense category',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          status_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The bank transaction status id',
              jsonSchemaExamples: ['1'],
            }),
          ),
          participant: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The counterparty account identifier from the bank feed',
              jsonSchemaExamples: ['DE89370400440532013000'],
            }),
          ),
          participant_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The counterparty name from the bank feed',
              jsonSchemaExamples: ['ACME Supplies'],
            }),
          ),
          invoice_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated hashed invoice ids matched to this transaction',
              jsonSchemaExamples: ['JxboYBLegw,JxboYBLeXX'],
            }),
          ),
          expense_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed expense id created from this transaction',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          payment_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed payment id matched to this transaction',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed vendor id matched to this transaction',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          bank_transaction_rule_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the rule that matched this transaction',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the bank transaction is deleted',
              jsonSchemaExamples: [false],
            }),
          ),
          nordigen_transaction_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The upstream Nordigen/GoCardless transaction id',
              jsonSchemaExamples: ['20220101-abc123'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the bank transaction was created, as a Unix timestamp in seconds',
              jsonSchemaExamples: [1434342123],
              readOnly: true,
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank transaction was last changed, as a Unix timestamp in seconds',
              jsonSchemaExamples: [1434342123],
              readOnly: true,
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
              jsonSchemaExamples: [1434342123],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BankTransactionSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(BankTransactionSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionsMatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          transactions: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'The hashed id of the bank transaction' }),
              invoice_ids: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Comma separated hashed invoice ids to pay with a credit transaction',
                }),
              ),
              payment_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The hashed id of an existing payment to link',
                }),
              ),
              expense_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Comma separated hashed ids of existing expenses to link to a debit transaction',
                }),
              ),
              vendor_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The hashed vendor id for the expense created from a debit transaction',
                }),
              ),
              ninja_category_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The hashed expense category id for the created expense',
                }),
              ),
              client_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The hashed client id for the created expense',
                }),
              ),
              project_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The hashed project id for the created expense',
                }),
              ),
              should_be_invoiced: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the created expense should be invoiced',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(BankTransactionSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          rows: Schema.optionalKey(Schema.Number),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['id|desc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(BankTransactionRuleSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The bank transaction rules hashed id',
              jsonSchemaExamples: ['AS3df3A'],
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the transaction',
              jsonSchemaExamples: ['Rule 1'],
            }),
          ),
          rules: Schema.optionalKey(
            Schema.Array(BTRulesSchema).annotate({
              description: 'A mapped collection of the sub rules for the BankTransactionRule',
            }),
          ),
          auto_convert: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flags whether the rule converts the transaction automatically',
              jsonSchemaExamples: [true],
            }),
          ),
          matches_on_all: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flags whether all subrules are required for the match',
              jsonSchemaExamples: [true],
            }),
          ),
          applies_to: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Flags whether the rule applies to a CREDIT or DEBIT',
              jsonSchemaExamples: ['CREDIT'],
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client hashed id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The vendor hashed id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          category_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The category hashed id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank transaction rule was created, as a Unix timestamp in seconds',
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the bank transaction rule has been deleted',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankTransactionRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the transaction',
              jsonSchemaExamples: ['Rule 1'],
            }),
          ),
          rules: Schema.optionalKey(
            Schema.Array(BTRulesSchema).annotate({
              description: 'A mapped collection of the sub rules for the BankTransactionRule',
            }),
          ),
          auto_convert: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flags whether the rule converts the transaction automatically',
              jsonSchemaExamples: [true],
            }),
          ),
          matches_on_all: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flags whether all subrules are required for the match',
              jsonSchemaExamples: [true],
            }),
          ),
          applies_to: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Flags whether the rule applies to a CREDIT or DEBIT',
              jsonSchemaExamples: ['CREDIT'],
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client hashed id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The vendor hashed id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          category_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The category hashed id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank transaction rule was created, as a Unix timestamp in seconds',
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the bank transaction rule has been deleted',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankTransactionRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(BankTransactionRuleSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionRulesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(BankTransactionRuleSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          rows: Schema.optionalKey(Schema.Number),
          date_range: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Accepted for every listed value, but totals only acts on all_time, which starts the range at the first chart date; other values use start_date and end_date',
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-01'] }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-12-31'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            currencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
            start_date: Schema.optionalKey(Schema.String),
            end_date: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['currencies', 'start_date', 'end_date'].includes(key) ||
                Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsTotalsV2: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({})))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            currencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
            start_date: Schema.optionalKey(Schema.String),
            end_date: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['currencies', 'start_date', 'end_date'].includes(key) ||
                Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsChartSummaryV2: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({})))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            start_date: Schema.optionalKey(Schema.String),
            end_date: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['start_date', 'end_date'].includes(key) ||
                Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsCalculatedFields: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({})))
    .output(Schema.toStandardSchemaV1(Schema.Number))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ClientGatewayTokenSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientGatewayTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          body: ClientGatewayTokenRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ClientGatewayTokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          body: ClientGatewayTokenRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientGatewayTokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ClientGatewayTokenSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Companies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CompanySchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Companies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(CompanyUserSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompaniesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          body: CompanyRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CompaniesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesCompanyDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          company: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesCurrent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGateways: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['label|asc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CompanyGatewaySchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGateways: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the company gateway',
              jsonSchemaExamples: ['Opnel5aKBz'],
              readOnly: true,
            }),
          ),
          gateway_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The gateway key (hash)',
              jsonSchemaExamples: ['2'],
            }),
          ),
          gateway: Schema.optionalKey(
            GatewaySchema.annotate({ description: 'The gateway provider details, when included' }),
          ),
          accepted_credit_cards: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Bitmask representation of cards',
              jsonSchemaExamples: [32],
            }),
          ),
          require_billing_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determines if the the billing address is required prior to payment.',
              jsonSchemaExamples: [true],
            }),
          ),
          require_shipping_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determines if the the billing address is required prior to payment.',
              jsonSchemaExamples: [true],
            }),
          ),
          config: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The configuration map for the gateway',
              jsonSchemaExamples: ['dfadsfdsafsafd'],
            }),
          ),
          update_details: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determines if the client details should be updated.',
              jsonSchemaExamples: [true],
            }),
          ),
          fees_and_limits: Schema.optionalKey(
            Schema.Record(Schema.String, FeesAndLimitsSchema).annotate({
              description:
                'The fees and limits for the configured gateway, keyed by gateway type id',
            }),
          ),
          always_show_required_fields: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the gateway was created, as a Unix timestamp in seconds',
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the company gateway has been deleted',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: "The name of this gateway configuration, defaults to the gateway's name",
            }),
          ),
          require_client_name: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must enter the client name before paying with this gateway',
            }),
          ),
          require_client_phone: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must enter the client phone number before paying with this gateway',
            }),
          ),
          require_contact_email: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must enter the contact email before paying with this gateway',
            }),
          ),
          require_contact_name: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must enter the contact name before paying with this gateway',
            }),
          ),
          require_custom_value1: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must fill in client custom field 1 before paying with this gateway',
            }),
          ),
          require_custom_value2: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must fill in client custom field 2 before paying with this gateway',
            }),
          ),
          require_custom_value3: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must fill in client custom field 3 before paying with this gateway',
            }),
          ),
          require_custom_value4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must fill in client custom field 4 before paying with this gateway',
            }),
          ),
          require_cvv: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Whether the Authorize.net card form asks for the card's CVV",
            }),
          ),
          require_postal_code: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must enter a postal code before paying with this gateway',
            }),
          ),
          require_zip: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Legacy flag, not used by the payment flow. require_postal_code is used instead',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Gateway settings that override the company settings',
            }),
          ),
          show_billing_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated and not used. require_billing_address is used instead',
            }),
          ),
          show_shipping_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated and not used. require_shipping_address is used instead',
            }),
          ),
          test_mode: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the gateway runs in test mode' }),
          ),
          token_billing: Schema.optionalKey(
            Schema.String.annotate({
              description: 'When card details are saved: always, optin, optout or off',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the gateway was last changed, as a Unix timestamp in seconds',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyGatewaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          gateway_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The gateway key (hash)',
              jsonSchemaExamples: ['2'],
            }),
          ),
          gateway: Schema.optionalKey(
            GatewaySchema.annotate({ description: 'The gateway provider details, when included' }),
          ),
          accepted_credit_cards: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Bitmask representation of cards',
              jsonSchemaExamples: [32],
            }),
          ),
          require_billing_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determines if the the billing address is required prior to payment.',
              jsonSchemaExamples: [true],
            }),
          ),
          require_shipping_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determines if the the billing address is required prior to payment.',
              jsonSchemaExamples: [true],
            }),
          ),
          config: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The configuration map for the gateway',
              jsonSchemaExamples: ['dfadsfdsafsafd'],
            }),
          ),
          update_details: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determines if the client details should be updated.',
              jsonSchemaExamples: [true],
            }),
          ),
          fees_and_limits: Schema.optionalKey(
            Schema.Record(Schema.String, FeesAndLimitsSchema).annotate({
              description:
                'The fees and limits for the configured gateway, keyed by gateway type id',
            }),
          ),
          always_show_required_fields: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the gateway was created, as a Unix timestamp in seconds',
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the company gateway has been deleted',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description: "The name of this gateway configuration, defaults to the gateway's name",
            }),
          ),
          require_client_name: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must enter the client name before paying with this gateway',
            }),
          ),
          require_client_phone: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must enter the client phone number before paying with this gateway',
            }),
          ),
          require_contact_email: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must enter the contact email before paying with this gateway',
            }),
          ),
          require_contact_name: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must enter the contact name before paying with this gateway',
            }),
          ),
          require_custom_value1: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must fill in client custom field 1 before paying with this gateway',
            }),
          ),
          require_custom_value2: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must fill in client custom field 2 before paying with this gateway',
            }),
          ),
          require_custom_value3: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must fill in client custom field 3 before paying with this gateway',
            }),
          ),
          require_custom_value4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must fill in client custom field 4 before paying with this gateway',
            }),
          ),
          require_cvv: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Whether the Authorize.net card form asks for the card's CVV",
            }),
          ),
          require_postal_code: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the client must enter a postal code before paying with this gateway',
            }),
          ),
          require_zip: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Legacy flag, not used by the payment flow. require_postal_code is used instead',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Gateway settings that override the company settings',
            }),
          ),
          show_billing_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated and not used. require_billing_address is used instead',
            }),
          ),
          show_shipping_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated and not used. require_shipping_address is used instead',
            }),
          ),
          test_mode: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the gateway runs in test mode' }),
          ),
          token_billing: Schema.optionalKey(
            Schema.String.annotate({
              description: 'When card details are saved: always, optin, optout or off',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the gateway was last changed, as a Unix timestamp in seconds',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CompanyGatewaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGatewaysBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(CompanyGatewaySchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyLedger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CompanyLedgerSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ConnectedAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          include_static: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['include_static=true'] }),
          ),
          clear_cache: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['clear_cache=true'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Designs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['name|asc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(DesignSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Designs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The design hashed id',
              jsonSchemaExamples: ['AS3df3A'],
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The design name',
              jsonSchemaExamples: ['Beauty'],
            }),
          ),
          design: Schema.optionalKey(
            Schema.Struct({
              includes: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                }),
              ),
              header: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                }),
              ),
              body: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                }),
              ),
              product: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Legacy product table section, kept for older designs. It is not used when the PDF is built',
                }),
              ),
              task: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Legacy task table section, kept for older designs. It is not used when the PDF is built',
                }),
              ),
              footer: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                }),
              ),
            }).annotate({ description: 'The HTML sections of the design' }),
          ),
          is_custom: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag to determine if the design is a custom user design',
              jsonSchemaExamples: [true],
            }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag to determine if the design is available for use',
              jsonSchemaExamples: [true],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag to determine if the design is deleted',
              jsonSchemaExamples: [true],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          entities: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma separated list of the entities the design can be used for',
            }),
          ),
          is_free: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the design is one of the built-in free designs (ids 1 to 4)',
            }),
          ),
          is_template: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DesignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The design name',
              jsonSchemaExamples: ['Beauty'],
            }),
          ),
          design: Schema.optionalKey(
            Schema.Struct({
              includes: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The <style> and <link> includes of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                }),
              ),
              header: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The header section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                }),
              ),
              body: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The body section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                }),
              ),
              product: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Legacy product table section, kept for older designs. It is not used when the PDF is built',
                }),
              ),
              task: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Legacy task table section, kept for older designs. It is not used when the PDF is built',
                }),
              ),
              footer: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The footer section of the design, as HTML. The PDF is built from includes, header, body and footer in that order',
                }),
              ),
            }).annotate({ description: 'The HTML sections of the design' }),
          ),
          is_custom: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag to determine if the design is a custom user design',
              jsonSchemaExamples: [true],
            }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag to determine if the design is available for use',
              jsonSchemaExamples: [true],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag to determine if the design is deleted',
              jsonSchemaExamples: [true],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          entities: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma separated list of the entities the design can be used for',
            }),
          ),
          is_free: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the design is one of the built-in free designs (ids 1 to 4)',
            }),
          ),
          is_template: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DesignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DesignSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DesignsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(DesignSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Documents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(DocumentSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Emails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(Schema.String.annotate({ description: 'The email subject' })),
          body: Schema.optionalKey(Schema.String.annotate({ description: 'The email body' })),
          entity: Schema.String.annotate({ description: 'The entity name' }),
          entity_id: Schema.String.annotate({ description: 'The entity_id' }),
          cc_email: Schema.optionalKey(
            Schema.String.annotate({
              description: "The email address of a user to be CC'd on the email",
            }),
          ),
          template: Schema.Literals([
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
          ]).annotate({
            description: 'The template required',
            jsonSchemaExamples: ['email_template_invoice'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['name|asc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ExpenseCategorySchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpenseCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The expense hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The expense category name',
              jsonSchemaExamples: ['Accounting'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['XS987sD'],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag determining whether the expense category has been deleted',
              jsonSchemaExamples: [true],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The updated at timestamp',
              jsonSchemaExamples: [2],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The created at timestamp',
              jsonSchemaExamples: [2],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({ description: 'The colour of the category as a hex code' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesCreate: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExpenseCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The expense category name',
              jsonSchemaExamples: ['Accounting'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['XS987sD'],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag determining whether the expense category has been deleted',
              jsonSchemaExamples: [true],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The updated at timestamp',
              jsonSchemaExamples: [2],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The created at timestamp',
              jsonSchemaExamples: [2],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({ description: 'The colour of the category as a hex code' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExpenseCategoriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesIdEdit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseCategorySchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpenseCategoriesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ExpenseCategorySchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Expenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['date|desc', 'amount|asc']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ExpenseSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Expenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          body: ExpenseRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExpensesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          body: ExpenseRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExpensesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpensesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ExpenseSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpensesIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ExpenseSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Export: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['id|desc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(GroupSettingSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The group setting hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the group',
              jsonSchemaExamples: ['A groupies group'],
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The settings object',
              jsonSchemaExamples: [{}],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the group setting was created, as a Unix timestamp in seconds',
            }),
          ),
          documents: Schema.optionalKey(
            Schema.Array(DocumentSchema).annotate({
              description: 'The documents attached to the group setting',
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the group setting has been deleted' }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the group setting was last changed, as a Unix timestamp in seconds',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GroupSettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the group',
              jsonSchemaExamples: ['A groupies group'],
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The settings object',
              jsonSchemaExamples: [{}],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the group setting was created, as a Unix timestamp in seconds',
            }),
          ),
          documents: Schema.optionalKey(
            Schema.Array(DocumentSchema).annotate({
              description: 'The documents attached to the group setting',
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the group setting has been deleted' }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the group setting was last changed, as a Unix timestamp in seconds',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GroupSettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettingsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(GroupSettingSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettingsIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(GroupSettingSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Preimport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique reference to the uploaded file(s), required for the subsequent import call.',
              jsonSchemaExamples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
            }),
          ),
          mappings: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({
                available: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'System fields available for mapping.',
                    jsonSchemaExamples: [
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
                headers: Schema.optionalKey(
                  Schema.Array(Schema.Array(Schema.String)).annotate({
                    description:
                      'A two-element array: the first element is the CSV column headers, the second is a sample data row.',
                    jsonSchemaExamples: [
                      [
                        ['Client Name', 'Invoice Number', 'Amount'],
                        ['Acme Corp', 'INV-001', '1500.00'],
                      ],
                    ],
                  }),
                ),
                hints: Schema.optionalKey(
                  Schema.Array(Schema.NullOr(Schema.Number.check(Schema.isInt()))).annotate({
                    description:
                      'Suggested mapping indices into the `available` array for each CSV column. A value of null indicates no suggested match.',
                    jsonSchemaExamples: [[4, 0, 2]],
                  }),
                ),
              }),
            ).annotate({
              description:
                'An object keyed by entity type containing field mapping data for each uploaded CSV.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Import: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          hash: Schema.String.annotate({
            description: 'The unique file reference returned by the preimport endpoint.',
            jsonSchemaExamples: ['MvKeSwMnhAfgkzdYKgxM5ummxGbLIdNm'],
          }),
          import_type: Schema.String.annotate({
            description: 'The source format of the import.',
            jsonSchemaExamples: ['csv'],
          }),
          skip_header: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When true, the first row of the CSV is treated as a header row and skipped during import.',
            jsonSchemaExamples: [true],
          }),
          column_map: Schema.Record(
            Schema.String,
            Schema.Struct({
              mapping: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.String).annotate({
                  description:
                    'Maps CSV column indices (as string keys) to system field names from the `available` array. Use an empty string to skip a column.',
                  jsonSchemaExamples: [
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
          ).annotate({
            description:
              'An object keyed by entity type. Each entity contains a mapping of CSV column indices to system fields.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "Your import has started, we'll send you an email once it completes.",
              ],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportJson: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ConfirmPurchase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProcessWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClaimLicense: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ license_key: Schema.String, product_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Logout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesPurgeCompany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesPurgeSaveSettingsCompany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OneTimeToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.String.annotate({
            description: 'What the token is for, stored with it and returned when it is redeemed',
          }),
          platform: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['flutter_native', 'flutter_web', 'react'])).annotate({
              description: 'The client app requesting the token',
            }),
          ),
          institution_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Bank institution id, for bank integration tokens',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTerms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['number_of_days|asc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(PaymentTermSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentTerms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          num_days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The payment term length in days',
              jsonSchemaExamples: [1],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The payment term length in string format',
              jsonSchemaExamples: ['NET 1'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The payment term hashed id' }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the payment term has been deleted' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PaymentTermsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          num_days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The payment term length in days',
              jsonSchemaExamples: [1],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The payment term length in string format',
              jsonSchemaExamples: ['NET 1'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the payment term has been deleted' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PaymentTermsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentTermSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentTermsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(PaymentTermSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Ping: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_name: Schema.optionalKey(Schema.String),
          user_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HealthCheck: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          system_health: Schema.optionalKey(Schema.Boolean),
          extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          php_version: Schema.optionalKey(
            Schema.Struct({
              minimum_php_version: Schema.optionalKey(Schema.String),
              current_php_version: Schema.optionalKey(Schema.String),
              current_php_cli_version: Schema.optionalKey(Schema.String),
              is_okay: Schema.optionalKey(Schema.Boolean),
              memory_limit: Schema.optionalKey(Schema.String),
            }),
          ),
          env_writable: Schema.optionalKey(Schema.Boolean),
          simple_db_check: Schema.optionalKey(Schema.Boolean),
          cache_enabled: Schema.optionalKey(Schema.Boolean),
          phantom_enabled: Schema.optionalKey(Schema.Boolean),
          exec: Schema.optionalKey(Schema.Boolean),
          open_basedir: Schema.optionalKey(Schema.Boolean),
          mail_mailer: Schema.optionalKey(Schema.String),
          flutter_renderer: Schema.optionalKey(Schema.String),
          pdf_engine: Schema.optionalKey(Schema.String),
          queue: Schema.optionalKey(Schema.String),
          queue_data: Schema.optionalKey(
            Schema.Struct({
              failed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              last_error: Schema.optionalKey(Schema.String),
            }),
          ),
          jobs_pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          trailing_slash: Schema.optionalKey(Schema.Boolean),
          file_permissions: Schema.optionalKey(Schema.String),
          exchange_rate_api_not_configured: Schema.optionalKey(Schema.Boolean),
          api_version: Schema.optionalKey(Schema.String),
          is_docker: Schema.optionalKey(Schema.Boolean),
          pending_migrations: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LastError: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ last_error: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PostmarkWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Preview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(
            Schema.Literals(['invoice', 'quote', 'credit', 'recurring_invoice']).annotate({
              description: 'The entity type to render',
            }),
          ),
          entity_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the entity to render; -1 or absent renders a blank entity',
            }),
          ),
          design: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PreviewPurchaseOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(
            Schema.Literal('purchase_order').annotate({ description: 'The entity type to render' }),
          ),
          entity_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the purchase order to render; -1 or absent renders a blank entity',
            }),
          ),
          design: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The design to render with, as stored on a Design (its design property holds body, header, footer, includes, product and task)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['next_send_date|asc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(RecurringExpenseSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          body: RecurringExpenseRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringExpensesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          body: RecurringExpenseRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringExpensesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpensesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(RecurringExpenseSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpensesIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringExpenseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['number|asc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(RecurringQuoteSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the recurring quote',
              jsonSchemaExamples: ['Opnel5aKBz'],
              readOnly: true,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          status_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The quote status variable',
              jsonSchemaExamples: ['4'],
            }),
          ),
          frequency_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The recurring quote frequency',
              jsonSchemaExamples: ['4'],
            }),
          ),
          remaining_cycles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of quotes left to be generated',
              jsonSchemaExamples: [4],
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The recurringquote number - is a unique alpha numeric number per quote per company',
              jsonSchemaExamples: ['INV_101'],
            }),
          ),
          po_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The purchase order associated with this recurring quote',
              jsonSchemaExamples: ['PO-1234'],
            }),
          ),
          terms: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The quote terms',
              jsonSchemaExamples: ['These are quote terms'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The public notes of the quote',
              jsonSchemaExamples: ['These are some public notes'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private notes of the quote',
              jsonSchemaExamples: ['These are some private notes'],
            }),
          ),
          footer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The quote footer notes',
              jsonSchemaExamples: [''],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['2022-10-01'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Something custom'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: [''],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: [''],
            }),
          ),
          tax_name1: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
          ),
          tax_name2: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
          ),
          tax_rate1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
          ),
          tax_rate2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
          ),
          tax_name3: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
          ),
          tax_rate3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
          ),
          total_taxes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The total taxes for the quote', jsonSchemaExamples: [10] }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(InvoiceItemSchema).annotate({
              description: 'An array of objects which define the line items of the quote',
            }),
          ),
          amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The quote amount', jsonSchemaExamples: [10] }),
          ),
          balance: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The quote balance', jsonSchemaExamples: [10] }),
          ),
          paid_to_date: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The amount paid on the quote to date',
              jsonSchemaExamples: [10],
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The quote discount, can be an amount or a percentage',
              jsonSchemaExamples: [10],
            }),
          ),
          partial: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [10] }),
          ),
          is_amount_discount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag determining if the discount is an amount or a percentage',
              jsonSchemaExamples: [true],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines if the quote has been deleted',
              jsonSchemaExamples: [true],
            }),
          ),
          uses_inclusive_taxes: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines the type of taxes used as either inclusive or exclusive',
              jsonSchemaExamples: [true],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date of the recurring quote, an empty string when not set',
              jsonSchemaExamples: ['1994-07-30'],
            }),
          ),
          last_sent_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date the last quote was generated and sent, an empty string when not set',
              jsonSchemaExamples: ['1994-07-30'],
            }),
          ),
          next_send_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
              jsonSchemaExamples: ['1994-07-30'],
            }),
          ),
          partial_due_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The due date for the deposit/partial amount, an empty string when not set',
              jsonSchemaExamples: ['1994-07-30'],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
              jsonSchemaExamples: ['1994-07-30'],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [1434342123],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [1434342123],
            }),
          ),
          custom_surcharge1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [10] }),
          ),
          custom_surcharge2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [10] }),
          ),
          custom_surcharge3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [10] }),
          ),
          custom_surcharge4: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [10] }),
          ),
          custom_surcharge_tax1: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax2: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax3: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          auto_bill: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
            }),
          ),
          auto_bill_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'True when auto_bill is always or optout' }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the recurring quote was created, as a Unix timestamp in seconds',
            }),
          ),
          design_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the design used to render the quotes this recurring quote generates',
            }),
          ),
          documents: Schema.optionalKey(
            Schema.Array(DocumentSchema).annotate({
              description: 'The documents attached to the recurring quote',
            }),
          ),
          due_date_days: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
            }),
          ),
          entity_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of the record, always "recurringQuote"',
            }),
          ),
          exchange_rate: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The exchange rate between the client currency and the company currency',
            }),
          ),
          has_expenses: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
            }),
          ),
          has_tasks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
            }),
          ),
          invitations: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'The invitations of the recurring quote',
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the project the recurring quote belongs to; empty if none',
            }),
          ),
          recurring_dates: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'The upcoming dates quotes are generated on',
            }),
          ),
          subscription_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the subscription that created the recurring quote',
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the vendor linked to the recurring quote; empty if none',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringQuotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          status_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The quote status variable',
              jsonSchemaExamples: ['4'],
            }),
          ),
          frequency_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The recurring quote frequency',
              jsonSchemaExamples: ['4'],
            }),
          ),
          remaining_cycles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of quotes left to be generated',
              jsonSchemaExamples: [4],
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The recurringquote number - is a unique alpha numeric number per quote per company',
              jsonSchemaExamples: ['INV_101'],
            }),
          ),
          po_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The purchase order associated with this recurring quote',
              jsonSchemaExamples: ['PO-1234'],
            }),
          ),
          terms: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The quote terms',
              jsonSchemaExamples: ['These are quote terms'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The public notes of the quote',
              jsonSchemaExamples: ['These are some public notes'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private notes of the quote',
              jsonSchemaExamples: ['These are some private notes'],
            }),
          ),
          footer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The quote footer notes',
              jsonSchemaExamples: [''],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['2022-10-01'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Something custom'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: [''],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: [''],
            }),
          ),
          tax_name1: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
          ),
          tax_name2: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
          ),
          tax_rate1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
          ),
          tax_rate2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
          ),
          tax_name3: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: [''] }),
          ),
          tax_rate3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
          ),
          total_taxes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The total taxes for the quote', jsonSchemaExamples: [10] }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(InvoiceItemSchema).annotate({
              description: 'An array of objects which define the line items of the quote',
            }),
          ),
          amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The quote amount', jsonSchemaExamples: [10] }),
          ),
          balance: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The quote balance', jsonSchemaExamples: [10] }),
          ),
          paid_to_date: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The amount paid on the quote to date',
              jsonSchemaExamples: [10],
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The quote discount, can be an amount or a percentage',
              jsonSchemaExamples: [10],
            }),
          ),
          partial: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [10] }),
          ),
          is_amount_discount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag determining if the discount is an amount or a percentage',
              jsonSchemaExamples: [true],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines if the quote has been deleted',
              jsonSchemaExamples: [true],
            }),
          ),
          uses_inclusive_taxes: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines the type of taxes used as either inclusive or exclusive',
              jsonSchemaExamples: [true],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date of the recurring quote, an empty string when not set',
              jsonSchemaExamples: ['1994-07-30'],
            }),
          ),
          last_sent_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date the last quote was generated and sent, an empty string when not set',
              jsonSchemaExamples: ['1994-07-30'],
            }),
          ),
          next_send_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
              jsonSchemaExamples: ['1994-07-30'],
            }),
          ),
          partial_due_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The due date for the deposit/partial amount, an empty string when not set',
              jsonSchemaExamples: ['1994-07-30'],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
              jsonSchemaExamples: ['1994-07-30'],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [1434342123],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [1434342123],
            }),
          ),
          custom_surcharge1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [10] }),
          ),
          custom_surcharge2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [10] }),
          ),
          custom_surcharge3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [10] }),
          ),
          custom_surcharge4: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [10] }),
          ),
          custom_surcharge_tax1: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax2: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax3: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          auto_bill: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
            }),
          ),
          auto_bill_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'True when auto_bill is always or optout' }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the recurring quote was created, as a Unix timestamp in seconds',
            }),
          ),
          design_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the design used to render the quotes this recurring quote generates',
            }),
          ),
          documents: Schema.optionalKey(
            Schema.Array(DocumentSchema).annotate({
              description: 'The documents attached to the recurring quote',
            }),
          ),
          due_date_days: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
            }),
          ),
          entity_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of the record, always "recurringQuote"',
            }),
          ),
          exchange_rate: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The exchange rate between the client currency and the company currency',
            }),
          ),
          has_expenses: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
            }),
          ),
          has_tasks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
            }),
          ),
          invitations: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'The invitations of the recurring quote',
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the project the recurring quote belongs to; empty if none',
            }),
          ),
          recurring_dates: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'The upcoming dates quotes are generated on',
            }),
          ),
          subscription_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the subscription that created the recurring quote',
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the vendor linked to the recurring quote; empty if none',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringQuotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotesIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(RecurringQuoteSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(RecurringQuoteSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsCredits: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsExpenses: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsInvoiceItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProductSales: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProfitloss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsQuoteItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsQuotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsRecurringInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2000-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsActivities: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientContacts: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsArDetailReport: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsArSummaryReport: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientBalanceReport: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientSalesReport: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTaxSummaryReport: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTaxPeriodReport: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsUserSalesReport: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProjects: t.procedure
    .input(Schema.toStandardSchemaV1(GenericReportSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPreviewHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String, body: Schema.Struct({}) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExportsPreviewHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String, body: Schema.Struct({}) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfUpdateCheckVersion: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Statics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          industries: Schema.optionalKey(Schema.Array(TagAssignmentSchema)),
          countries: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                capital: Schema.optionalKey(Schema.NullOr(Schema.String)),
                citizenship: Schema.optionalKey(Schema.String),
                country_code: Schema.optionalKey(Schema.String),
                currency: Schema.optionalKey(Schema.NullOr(Schema.String)),
                currency_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
                currency_sub_unit: Schema.optionalKey(Schema.NullOr(Schema.String)),
                full_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                iso_3166_2: Schema.optionalKey(Schema.String),
                iso_3166_3: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                region_code: Schema.optionalKey(Schema.String),
                sub_region_code: Schema.optionalKey(Schema.String),
                eea: Schema.optionalKey(Schema.Boolean),
                swap_postal_code: Schema.optionalKey(Schema.Boolean),
                swap_currency_symbol: Schema.optionalKey(Schema.Boolean),
                thousand_separator: Schema.optionalKey(Schema.String),
                decimal_separator: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          payment_types: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                gateway_type_id: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())),
                ),
              }),
            ),
          ),
          languages: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                locale: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          currencies: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                symbol: Schema.optionalKey(Schema.String),
                precision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                thousand_separator: Schema.optionalKey(Schema.String),
                decimal_separator: Schema.optionalKey(Schema.String),
                code: Schema.optionalKey(Schema.String),
                swap_currency_symbol: Schema.optionalKey(Schema.Boolean),
                exchange_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          sizes: Schema.optionalKey(Schema.Array(TagAssignmentSchema)),
          datetime_formats: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                format: Schema.optionalKey(Schema.String),
                format_moment: Schema.optionalKey(Schema.String),
                format_dart: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          gateways: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                key: Schema.optionalKey(Schema.String),
                provider: Schema.optionalKey(Schema.String),
                visible: Schema.optionalKey(Schema.Boolean),
                sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                site_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                is_offsite: Schema.optionalKey(Schema.Boolean),
                is_secure: Schema.optionalKey(Schema.Boolean),
                fields: Schema.optionalKey(Schema.String),
                default_gateway_type_id: Schema.optionalKey(Schema.String),
                created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                options: Schema.optionalKey(Schema.Unknown),
              }),
            ),
          ),
          timezones: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                location: Schema.optionalKey(Schema.String),
                utc_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          date_formats: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                format: Schema.optionalKey(Schema.String),
                format_moment: Schema.optionalKey(Schema.String),
                format_dart: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          templates: Schema.optionalKey(
            Schema.Struct({
              invoice: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              quote: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              payment: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              payment_failed: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              quote_reminder1: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              reminder1: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              reminder2: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              reminder3: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              reminder_endless: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              statement: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              purchase_order: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
              partial_payment: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.optionalKey(Schema.String),
                  body: Schema.optionalKey(Schema.String),
                }),
              ),
            }),
          ),
          bulk_updates: Schema.optionalKey(
            Schema.Struct({
              client: Schema.optionalKey(Schema.Array(Schema.String)),
              expense: Schema.optionalKey(Schema.Array(Schema.String)),
              recurring_invoice: Schema.optionalKey(Schema.Array(Schema.String)),
              task: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          license_key: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal(false)]).annotate({
              description:
                'Self-hosted only: the configured license key, or false when none is set',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Subscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(SubscriptionSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Subscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for the subscription',
              jsonSchemaExamples: ['Opnel5aKBz'],
              readOnly: true,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for the user associated with the subscription',
              jsonSchemaExamples: ['Ua6Rw4pVbS'],
            }),
          ),
          frequency_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'integer const representation of the frequency',
              jsonSchemaExamples: ['1'],
            }),
          ),
          auto_bill: Schema.optionalKey(
            Schema.String.annotate({ description: 'enum setting', jsonSchemaExamples: ['always'] }),
          ),
          promo_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Promotional code applied to the subscription',
              jsonSchemaExamples: ['PROMOCODE4U'],
            }),
          ),
          promo_discount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Discount percentage or amount applied to the subscription',
              jsonSchemaExamples: [10],
            }),
          ),
          is_amount_discount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the discount is a fixed amount',
              jsonSchemaExamples: [true],
            }),
          ),
          allow_cancellation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the subscription can be cancelled',
              jsonSchemaExamples: [true],
            }),
          ),
          per_seat_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the subscription pricing is per seat',
              jsonSchemaExamples: [true],
            }),
          ),
          currency_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the currency used in the subscription, an empty string when not set',
              jsonSchemaExamples: ['1'],
            }),
          ),
          max_seats_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of seats allowed for the subscription',
              jsonSchemaExamples: [100],
            }),
          ),
          trial_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the subscription has a trial period',
              jsonSchemaExamples: [true],
            }),
          ),
          trial_duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Duration of the trial period in days',
              jsonSchemaExamples: [14],
            }),
          ),
          allow_query_overrides: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether query overrides are allowed for the subscription',
              jsonSchemaExamples: [true],
            }),
          ),
          allow_plan_changes: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether plan changes are allowed for the subscription',
              jsonSchemaExamples: [true],
            }),
          ),
          refund_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of days within which refunds can be requested',
              jsonSchemaExamples: [30],
            }),
          ),
          webhook_configuration: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the subscription has been deleted',
              jsonSchemaExamples: [false],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [1434342123],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the user the subscription is assigned to; empty if none',
            }),
          ),
          company_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the company the subscription belongs to',
            }),
          ),
          group_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the group settings applied to clients who subscribe',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the subscription, shown in the billing portal',
            }),
          ),
          optional_product_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma separated list of the hashed ids of optional one-off products',
            }),
          ),
          optional_recurring_product_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma separated list of the hashed ids of optional recurring products',
            }),
          ),
          plan_map: Schema.optionalKey(
            Schema.String.annotate({ description: 'Deprecated, always an empty string' }),
          ),
          price: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The price charged in the billing portal when no promo code is applied',
            }),
          ),
          product_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma separated list of the hashed ids of one-off products',
            }),
          ),
          promo_price: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The price charged in the billing portal once the promo_code is entered',
            }),
          ),
          purchase_page: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client portal URL to purchase the subscription',
            }),
          ),
          recurring_product_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma separated list of the hashed ids of recurring products',
            }),
          ),
          registration_required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether clients have to register before purchasing',
            }),
          ),
          remaining_cycles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of billing cycles, -1 for endless',
            }),
          ),
          steps: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
            }),
          ),
          use_inventory_management: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the billing portal checks product stock and blocks products that are out of stock',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for the user associated with the subscription',
              jsonSchemaExamples: ['Ua6Rw4pVbS'],
            }),
          ),
          frequency_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'integer const representation of the frequency',
              jsonSchemaExamples: ['1'],
            }),
          ),
          auto_bill: Schema.optionalKey(
            Schema.String.annotate({ description: 'enum setting', jsonSchemaExamples: ['always'] }),
          ),
          promo_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Promotional code applied to the subscription',
              jsonSchemaExamples: ['PROMOCODE4U'],
            }),
          ),
          promo_discount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Discount percentage or amount applied to the subscription',
              jsonSchemaExamples: [10],
            }),
          ),
          is_amount_discount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the discount is a fixed amount',
              jsonSchemaExamples: [true],
            }),
          ),
          allow_cancellation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the subscription can be cancelled',
              jsonSchemaExamples: [true],
            }),
          ),
          per_seat_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the subscription pricing is per seat',
              jsonSchemaExamples: [true],
            }),
          ),
          currency_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the currency used in the subscription, an empty string when not set',
              jsonSchemaExamples: ['1'],
            }),
          ),
          max_seats_limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of seats allowed for the subscription',
              jsonSchemaExamples: [100],
            }),
          ),
          trial_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the subscription has a trial period',
              jsonSchemaExamples: [true],
            }),
          ),
          trial_duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Duration of the trial period in days',
              jsonSchemaExamples: [14],
            }),
          ),
          allow_query_overrides: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether query overrides are allowed for the subscription',
              jsonSchemaExamples: [true],
            }),
          ),
          allow_plan_changes: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether plan changes are allowed for the subscription',
              jsonSchemaExamples: [true],
            }),
          ),
          refund_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of days within which refunds can be requested',
              jsonSchemaExamples: [30],
            }),
          ),
          webhook_configuration: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the subscription has been deleted',
              jsonSchemaExamples: [false],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [1434342123],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed id of the user the subscription is assigned to; empty if none',
            }),
          ),
          company_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the company the subscription belongs to',
            }),
          ),
          group_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the group settings applied to clients who subscribe',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the subscription, shown in the billing portal',
            }),
          ),
          optional_product_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma separated list of the hashed ids of optional one-off products',
            }),
          ),
          optional_recurring_product_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma separated list of the hashed ids of optional recurring products',
            }),
          ),
          plan_map: Schema.optionalKey(
            Schema.String.annotate({ description: 'Deprecated, always an empty string' }),
          ),
          price: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The price charged in the billing portal when no promo code is applied',
            }),
          ),
          product_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma separated list of the hashed ids of one-off products',
            }),
          ),
          promo_price: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The price charged in the billing portal once the promo_code is entered',
            }),
          ),
          purchase_page: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client portal URL to purchase the subscription',
            }),
          ),
          recurring_product_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A comma separated list of the hashed ids of recurring products',
            }),
          ),
          registration_required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether clients have to register before purchasing',
            }),
          ),
          remaining_cycles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of billing cycles, -1 for endless',
            }),
          ),
          steps: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
            }),
          ),
          use_inventory_management: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the billing portal checks product stock and blocks products that are out of stock',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SubscriptionSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(SubscriptionSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Scheduler: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SupportMessagesSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'The support message' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.annotate({
            description: 'Server response',
            jsonSchemaExamples: ['success'],
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(SystemLogSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemLogsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskSchedulerSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskSchedulers: t.procedure
    .input(Schema.toStandardSchemaV1(TaskSchedulerSchemaSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaskSchedulersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          paused: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The scheduler paused state',
              jsonSchemaExamples: [false],
            }),
          ),
          repeat_every: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Accepted values (DAY,WEEK,MONTH,3MONTHS,YEAR)',
              jsonSchemaExamples: ['DAY'],
            }),
          ),
          start_from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp when we should start the scheduler, default is today',
              jsonSchemaExamples: [1652898504],
            }),
          ),
          job: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Job, we can find list of available jobs in Scheduler model',
              jsonSchemaExamples: ['create_credit_report'],
            }),
          ),
          date_range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string representation of the date range of data to be returned',
              jsonSchemaExamples: ['last7'],
            }),
          ),
          date_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date column to search between.',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date to search between',
              jsonSchemaExamples: ['2022-10-31'],
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The end date to search between',
              jsonSchemaExamples: ['2022-10-31'],
            }),
          ),
          report_keys: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Array of Keys to export',
                jsonSchemaExamples: ["['name','date']"],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaskSchedulersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersIdEdit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchedulerSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskSchedulersBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskSchedulerSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['sort_order|asc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(TaskStatusSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The task status hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The task status name',
              jsonSchemaExamples: ['Backlog'],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The task status color - hex value',
              jsonSchemaExamples: ['#000000'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
              readOnly: true,
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean flag determining if the task status has been deleted',
              jsonSchemaExamples: [true],
              readOnly: true,
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
              readOnly: true,
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
              readOnly: true,
            }),
          ),
          status_order: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The sort order of the status, null when the statuses have not been sorted',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaskStatusesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The task status name',
              jsonSchemaExamples: ['Backlog'],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The task status color - hex value',
              jsonSchemaExamples: ['#000000'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
              readOnly: true,
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean flag determining if the task status has been deleted',
              jsonSchemaExamples: [true],
              readOnly: true,
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
              readOnly: true,
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [134341234234],
              readOnly: true,
            }),
          ),
          status_order: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The sort order of the status, null when the statuses have not been sorted',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaskStatusesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskStatusSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskStatusesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskStatusSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['name|asc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(TaxRateSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaxRates: t.procedure
    .input(Schema.toStandardSchemaV1(TaxRateRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesCreate: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaxRatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
          ),
          rate: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The tax rate', jsonSchemaExamples: [10] }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean flag determining if the tax has been deleted',
              jsonSchemaExamples: [true],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the tax rate was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the tax rate was created, as a Unix timestamp in seconds',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the tax rate was last changed, as a Unix timestamp in seconds',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaxRatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesIdEdit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaxRateSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaxRatesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaxRateSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Templates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email template subject' }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email template body' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.optionalKey(Schema.String),
          body: Schema.optionalKey(Schema.String),
          wrapper: Schema.optionalKey(Schema.String),
          raw_body: Schema.optionalKey(Schema.String),
          raw_subject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TemplatesPreviewHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String, body: Schema.Struct({}) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Search: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({})))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clients: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                path: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          client_contacts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                path: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          invoices: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                path: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          projects: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                path: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          settings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                heading: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                path: Schema.optionalKey(Schema.String),
                keywords: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['name|asc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CompanyTokenSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The token name',
              jsonSchemaExamples: ['Token Name'],
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The token value',
              jsonSchemaExamples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'],
            }),
          ),
          is_system: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines whether the token is created by the system rather than a user',
              jsonSchemaExamples: [true],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the API token was created, as a Unix timestamp in seconds',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The company token hashed id' }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the company token has been deleted' }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the API token was last changed, as a Unix timestamp in seconds',
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the user the token belongs to',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The token name',
              jsonSchemaExamples: ['Token Name'],
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The token value',
              jsonSchemaExamples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'],
            }),
          ),
          is_system: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines whether the token is created by the system rather than a user',
              jsonSchemaExamples: [true],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the API token was created, as a Unix timestamp in seconds',
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the company token has been deleted' }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the API token was last changed, as a Unix timestamp in seconds',
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the user the token belongs to',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyTokenSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(CompanyTokenSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['first_name|asc', 'email|asc']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(UserSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          body: UserRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          body: UserRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(UserSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserDetachFromCompany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          user: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          user: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UserUserReconfirm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          user: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['created_at|desc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(WebhookSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subscription hashed id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          event_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subscription event id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          target_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The api endpoint',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          format: Schema.optionalKey(
            Schema.String.annotate({ description: 'JSON or UBL', jsonSchemaExamples: ['JSON'] }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          company_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the company the webhook belongs to',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the webhook was created, as a Unix timestamp in seconds',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, Schema.String),
              Schema.Array(Schema.Unknown).check(Schema.isMaxLength(0)),
            ]).annotate({
              description:
                'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
              jsonSchemaExamples: [{ 'X-Custom-Header': 'value' }],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the webhook has been deleted' }),
          ),
          rest_method: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The HTTP method used to call the target URL, post or put',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the webhook was last changed, as a Unix timestamp in seconds',
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the user who created the webhook',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          event_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subscription event id',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          target_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The api endpoint',
              jsonSchemaExamples: ['AS3df3A'],
            }),
          ),
          format: Schema.optionalKey(
            Schema.String.annotate({ description: 'JSON or UBL', jsonSchemaExamples: ['JSON'] }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            }),
          ),
          company_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the company the webhook belongs to',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the webhook was created, as a Unix timestamp in seconds',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, Schema.String),
              Schema.Array(Schema.Unknown).check(Schema.isMaxLength(0)),
            ]).annotate({
              description:
                'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
              jsonSchemaExamples: [{ 'X-Custom-Header': 'value' }],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the webhook has been deleted' }),
          ),
          rest_method: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The HTTP method used to call the target URL, post or put',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the webhook was last changed, as a Unix timestamp in seconds',
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the user who created the webhook',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhooksBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(WebhookSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsVendors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPurchaseOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPurchaseOrderItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsRecurringInvoiceItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          report_keys: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          send_email: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSteps: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'App\\Livewire\\BillingPortal\\Authentication\\Login': Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          'App\\Livewire\\BillingPortal\\Authentication\\RegisterOrLogin': Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          'App\\Livewire\\BillingPortal\\Authentication\\Register': Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          'App\\Livewire\\BillingPortal\\Cart\\Cart': Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              dependencies: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RefreshReact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CompanyUserSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginPrecheck: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          methods: Schema.optionalKey(Schema.Array(Schema.String)),
          secret_required: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGatewaysCompanyGatewayClone: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ company_gateway: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyGatewaySchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhooksWebhookRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook: Schema.String,
          entity: Schema.optionalKey(Schema.String),
          entity_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(WebhookSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FiltersEntity: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entity: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(Schema.String),
          entity_id: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          line_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                product_key: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(Schema.String),
                cost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesCompanyLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ company: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyUsersUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          company_user: Schema.optionalKey(
            Schema.Struct({
              notifications: Schema.optionalKey(
                Schema.Struct({ email: Schema.optionalKey(Schema.Array(Schema.String)) }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CompanyUserRefSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyUsersUserFlutterSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          user: Schema.String,
          flutter_settings: Schema.Unknown.annotate({
            jsonSchemaExamples: [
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
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Credits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['number|asc', 'balance|desc']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CreditSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Credits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['AxP7K9nY5z'],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Bw2M8vR4qL'],
            }),
          ),
          client_id: Schema.String.annotate({
            description: 'The client hashed id',
            jsonSchemaExamples: ['Ht5N9cX3jK'],
          }),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The credit number - is a unique alpha numeric number per credit per company',
              jsonSchemaExamples: ['INV-2024-0001'],
            }),
          ),
          po_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The purchase order associated with this credit',
              jsonSchemaExamples: ['PO-2024-0123'],
            }),
          ),
          terms: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The credit terms',
              jsonSchemaExamples: ['Net 30 - Payment is due within 30 days of credit date'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The public notes of the credit',
              jsonSchemaExamples: [
                'Thank you for your business. Please include credit number with payment.',
              ],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private notes of the credit',
              jsonSchemaExamples: ['Client requested expedited delivery - premium rates apply'],
            }),
          ),
          footer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The credit footer notes',
              jsonSchemaExamples: ['Payment accepted via bank transfer or credit card'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Department: Sales'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Region: North America'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Contract: C-2024-156'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Priority: High'],
            }),
          ),
          tax_name1: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['VAT'] }),
          ),
          tax_name2: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
          ),
          tax_rate1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [20] }),
          ),
          tax_rate2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [5] }),
          ),
          tax_name3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The tax name',
              jsonSchemaExamples: ['State Tax'],
            }),
          ),
          tax_rate3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [8.5] }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(InvoiceItemSchema).annotate({
              description: 'An array of objects which define the line items of the credit',
            }),
          ),
          invitations: Schema.optionalKey(
            Schema.Array(CreditInvitationRequestSchema).annotate({
              description: 'An array of objects which define the invitations of the credit',
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The credit discount, can be an amount or a percentage',
              jsonSchemaExamples: [15],
            }),
          ),
          partial: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [250] }),
          ),
          is_amount_discount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag determining if the discount is an amount or a percentage',
              jsonSchemaExamples: [true],
            }),
          ),
          uses_inclusive_taxes: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines the type of taxes used as either inclusive or exclusive',
              jsonSchemaExamples: [true],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The credit Date', jsonSchemaExamples: ['2024-03-15'] }),
          ),
          partial_due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The due date for the deposit/partial amount',
              jsonSchemaExamples: ['2024-03-29'],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The due date of the credit',
              jsonSchemaExamples: ['2024-04-14'],
            }),
          ),
          custom_surcharge1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [25] }),
          ),
          custom_surcharge2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [35] }),
          ),
          custom_surcharge3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [45] }),
          ),
          custom_surcharge4: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [55] }),
          ),
          custom_surcharge_tax1: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax2: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax3: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project associated with this credit',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CreditsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['AxP7K9nY5z'],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Bw2M8vR4qL'],
            }),
          ),
          client_id: Schema.String.annotate({
            description: 'The client hashed id',
            jsonSchemaExamples: ['Ht5N9cX3jK'],
          }),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The credit number - is a unique alpha numeric number per credit per company',
              jsonSchemaExamples: ['INV-2024-0001'],
            }),
          ),
          po_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The purchase order associated with this credit',
              jsonSchemaExamples: ['PO-2024-0123'],
            }),
          ),
          terms: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The credit terms',
              jsonSchemaExamples: ['Net 30 - Payment is due within 30 days of credit date'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The public notes of the credit',
              jsonSchemaExamples: [
                'Thank you for your business. Please include credit number with payment.',
              ],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private notes of the credit',
              jsonSchemaExamples: ['Client requested expedited delivery - premium rates apply'],
            }),
          ),
          footer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The credit footer notes',
              jsonSchemaExamples: ['Payment accepted via bank transfer or credit card'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Department: Sales'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Region: North America'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Contract: C-2024-156'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Priority: High'],
            }),
          ),
          tax_name1: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['VAT'] }),
          ),
          tax_name2: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
          ),
          tax_rate1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [20] }),
          ),
          tax_rate2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [5] }),
          ),
          tax_name3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The tax name',
              jsonSchemaExamples: ['State Tax'],
            }),
          ),
          tax_rate3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [8.5] }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(InvoiceItemSchema).annotate({
              description: 'An array of objects which define the line items of the credit',
            }),
          ),
          invitations: Schema.optionalKey(
            Schema.Array(CreditInvitationRequestSchema).annotate({
              description: 'An array of objects which define the invitations of the credit',
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The credit discount, can be an amount or a percentage',
              jsonSchemaExamples: [15],
            }),
          ),
          partial: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [250] }),
          ),
          is_amount_discount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag determining if the discount is an amount or a percentage',
              jsonSchemaExamples: [true],
            }),
          ),
          uses_inclusive_taxes: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines the type of taxes used as either inclusive or exclusive',
              jsonSchemaExamples: [true],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The credit Date', jsonSchemaExamples: ['2024-03-15'] }),
          ),
          partial_due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The due date for the deposit/partial amount',
              jsonSchemaExamples: ['2024-03-29'],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The due date of the credit',
              jsonSchemaExamples: ['2024-04-14'],
            }),
          ),
          custom_surcharge1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [25] }),
          ),
          custom_surcharge2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [35] }),
          ),
          custom_surcharge3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [45] }),
          ),
          custom_surcharge4: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [55] }),
          ),
          custom_surcharge_tax1: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax2: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax3: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project associated with this credit',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CreditsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CreditsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(CreditSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditInvitationKeyDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          invitation_key: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CreditsIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsCreditAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit: Schema.String,
          action: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(CreditSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocument: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DocumentSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DocumentsDocument: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document: Schema.String,
          name: Schema.optionalKey(Schema.String),
          is_public: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DocumentSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocument: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentEdit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(DocumentSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(DocumentBulkRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            data: Schema.Array(DocumentSchema),
            meta: Schema.optionalKey(MetaSchema),
          }),
          Schema.Struct({ message: Schema.String }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          entity_type: Schema.Literals(['task', 'project']),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(TagSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tags: t.procedure
    .input(Schema.toStandardSchemaV1(TagRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsCreate: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 191, {
                expected: 'a string of at most 191 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['High priority'] }),
          ),
          color: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^#(?:[0-9a-fA-F]{3}){1,2}$/)),
            ).annotate({ jsonSchemaExamples: ['#FF5500'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsIdEdit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TagSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['archive', 'restore', 'delete']),
          ids: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] }),
          ).annotate({ description: 'Array of hashed tag IDs to action' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(TagSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Locations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['name|desc']] }),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(LocationSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Locations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The location name',
              jsonSchemaExamples: ['Warehouse A'],
            }),
          ),
          address1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The first line of the address',
              jsonSchemaExamples: ['123 Business Street'],
            }),
          ),
          address2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The second line of the address',
              jsonSchemaExamples: ['Suite 100'],
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The city name',
              jsonSchemaExamples: ['San Francisco'],
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The state or region',
              jsonSchemaExamples: ['CA'],
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The postal or zip code',
              jsonSchemaExamples: ['94107'],
            }),
          ),
          country_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the associated country',
              jsonSchemaExamples: ['840'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 1' }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 2' }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 3' }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 4' }),
          ),
          is_shipping_location: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if this is a shipping location',
              jsonSchemaExamples: [true],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The vendor hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LocationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The location name',
              jsonSchemaExamples: ['Warehouse A'],
            }),
          ),
          address1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The first line of the address',
              jsonSchemaExamples: ['123 Business Street'],
            }),
          ),
          address2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The second line of the address',
              jsonSchemaExamples: ['Suite 100'],
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The city name',
              jsonSchemaExamples: ['San Francisco'],
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The state or region',
              jsonSchemaExamples: ['CA'],
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The postal or zip code',
              jsonSchemaExamples: ['94107'],
            }),
          ),
          country_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the associated country',
              jsonSchemaExamples: ['840'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 1' }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 2' }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 3' }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Custom field value 4' }),
          ),
          is_shipping_location: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates if this is a shipping location',
              jsonSchemaExamples: [true],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The vendor hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LocationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LocationSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LocationsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(LocationSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['number|asc', 'next_send_date|desc']],
            }),
          ),
          client_id: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_deleted: Schema.optionalKey(Schema.Boolean),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          vendor_id: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          client_status: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(Schema.String),
          product_key: Schema.optionalKey(Schema.String),
          next_send_between: Schema.optionalKey(Schema.String),
          frequency_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(RecurringInvoiceSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          client_id: Schema.String.annotate({
            description: 'The hashed ID of the client',
            jsonSchemaExamples: ['D2J234DFA'],
          }),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Recurring invoice date',
              jsonSchemaExamples: ['2024-01-01'],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Due date for the recurring invoice',
              jsonSchemaExamples: ['2024-01-31'],
            }),
          ),
          frequency_id: Schema.String.annotate({
            description: 'Frequency ID for recurring invoice',
            jsonSchemaExamples: ['1'],
          }),
          remaining_cycles: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Number of remaining cycles',
              jsonSchemaExamples: ['5'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Private notes for the recurring invoice',
              jsonSchemaExamples: ['Internal notes about this recurring invoice'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Public notes for the recurring invoice',
              jsonSchemaExamples: ['Thank you for your business!'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(InvoiceItemSchema).annotate({
              description: 'An array of objects which define the line items of the invoice',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringInvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          client_id: Schema.String.annotate({
            description: 'The hashed ID of the client',
            jsonSchemaExamples: ['D2J234DFA'],
          }),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Recurring invoice date',
              jsonSchemaExamples: ['2024-01-01'],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Due date for the recurring invoice',
              jsonSchemaExamples: ['2024-01-31'],
            }),
          ),
          frequency_id: Schema.String.annotate({
            description: 'Frequency ID for recurring invoice',
            jsonSchemaExamples: ['1'],
          }),
          remaining_cycles: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Number of remaining cycles',
              jsonSchemaExamples: ['5'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Private notes for the recurring invoice',
              jsonSchemaExamples: ['Internal notes about this recurring invoice'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Public notes for the recurring invoice',
              jsonSchemaExamples: ['Thank you for your business!'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(InvoiceItemSchema).annotate({
              description: 'An array of objects which define the line items of the invoice',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringInvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoicesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(RecurringInvoiceSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoicesIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RecurringInvoiceSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['due_date|asc', 'id|desc']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(TaskSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          description: Schema.String.annotate({
            description: 'Task description',
            jsonSchemaExamples: ['Complete project documentation'],
          }),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed ID of the client',
              jsonSchemaExamples: ['D2J234DFA'],
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed ID of the project',
              jsonSchemaExamples: ['P2J234DFA'],
            }),
          ),
          time_log: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Time logged for the task',
              jsonSchemaExamples: ['2.5'],
            }),
          ),
          status_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Status ID of the task',
              jsonSchemaExamples: [1],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the task is deleted',
              jsonSchemaExamples: [false],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp when task was archived',
              jsonSchemaExamples: [1640995200],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Due date for the task',
              jsonSchemaExamples: ['2024-01-31'],
            }),
          ),
          estimated_duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Estimated duration for the task in seconds',
              jsonSchemaExamples: [7200],
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Priority level of the task',
              jsonSchemaExamples: [1],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          description: Schema.String.annotate({
            description: 'Task description',
            jsonSchemaExamples: ['Complete project documentation'],
          }),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed ID of the client',
              jsonSchemaExamples: ['D2J234DFA'],
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed ID of the project',
              jsonSchemaExamples: ['P2J234DFA'],
            }),
          ),
          time_log: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Time logged for the task',
              jsonSchemaExamples: ['2.5'],
            }),
          ),
          status_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Status ID of the task',
              jsonSchemaExamples: [1],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the task is deleted',
              jsonSchemaExamples: [false],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp when task was archived',
              jsonSchemaExamples: [1640995200],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Due date for the task',
              jsonSchemaExamples: ['2024-01-31'],
            }),
          ),
          estimated_duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Estimated duration for the task in seconds',
              jsonSchemaExamples: [7200],
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Priority level of the task',
              jsonSchemaExamples: [1],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(TaskSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          status_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Hashed task status ids in their new order; each status gets its position as status_order',
              jsonSchemaExamples: [['Wpmbk5ezJn', 'Opnel5aKBz']],
            }),
          ),
          task_ids: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
            description:
              'Map of hashed task status id to the hashed task ids in that column, in their new order. Each task is moved to that status and gets its position as status_order',
            jsonSchemaExamples: [
              { Wpmbk5ezJn: ['D2J234DFA', 'E3K345EFB'], Opnel5aKBz: ['F4L456FGC'] },
            ],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DesignsSetDefault: t.procedure
    .input(Schema.toStandardSchemaV1(DesignDefaultRequestSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Quotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['number|asc', 'id|desc']],
            }),
          ),
          status: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_deleted: Schema.optionalKey(Schema.Boolean),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          vendor_id: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          client_status: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(QuoteSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Quotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          client_id: Schema.String.annotate({
            description: 'The hashed ID of the client',
            jsonSchemaExamples: ['D2J234DFA'],
          }),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'Quote date', jsonSchemaExamples: ['2024-01-01'] }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Due date for the quote',
              jsonSchemaExamples: ['2024-01-31'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Private notes for the quote',
              jsonSchemaExamples: ['Internal notes about this quote'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Public notes for the quote',
              jsonSchemaExamples: ['Thank you for your business!'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(InvoiceItemSchema).annotate({
              description: 'An array of objects which define the line items of the quote',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QuotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          client_id: Schema.String.annotate({
            description: 'The hashed ID of the client',
            jsonSchemaExamples: ['D2J234DFA'],
          }),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'Quote date', jsonSchemaExamples: ['2024-01-01'] }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Due date for the quote',
              jsonSchemaExamples: ['2024-01-31'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Private notes for the quote',
              jsonSchemaExamples: ['Internal notes about this quote'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Public notes for the quote',
              jsonSchemaExamples: ['Thank you for your business!'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(InvoiceItemSchema).annotate({
              description: 'An array of objects which define the line items of the quote',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QuotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QuotesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(QuoteSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          action: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuoteInvitationKeyDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          invitation_key: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QuotesIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(QuoteSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Invoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['number|asc', 'balance|desc']],
            }),
          ),
          status: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_deleted: Schema.optionalKey(Schema.Boolean),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          vendor_id: Schema.optionalKey(Schema.String),
          client_status: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          without_deleted_clients: Schema.optionalKey(Schema.String),
          overdue: Schema.optionalKey(Schema.String),
          payable: Schema.optionalKey(Schema.String),
          private_notes: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          date_range: Schema.optionalKey(Schema.String),
          status_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(InvoiceSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Invoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['AxP7K9nY5z'],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Bw2M8vR4qL'],
            }),
          ),
          client_id: Schema.String.annotate({
            description: 'The client hashed id',
            jsonSchemaExamples: ['Ht5N9cX3jK'],
          }),
          location_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The location id of the client this request related to',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The invoice number - is a unique alpha numeric number per invoice per company',
              jsonSchemaExamples: ['INV-2024-0001'],
            }),
          ),
          po_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The purchase order associated with this invoice',
              jsonSchemaExamples: ['PO-2024-0123'],
            }),
          ),
          terms: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The invoice terms',
              jsonSchemaExamples: ['Net 30 - Payment is due within 30 days of invoice date'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The public notes of the invoice',
              jsonSchemaExamples: [
                'Thank you for your business. Please include invoice number with payment.',
              ],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private notes of the invoice',
              jsonSchemaExamples: ['Client requested expedited delivery - premium rates apply'],
            }),
          ),
          footer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The invoice footer notes',
              jsonSchemaExamples: ['Payment accepted via bank transfer or credit card'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Department: Sales'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Region: North America'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Contract: C-2024-156'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Priority: High'],
            }),
          ),
          tax_name1: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['VAT'] }),
          ),
          tax_name2: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
          ),
          tax_rate1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [20] }),
          ),
          tax_rate2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [5] }),
          ),
          tax_name3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The tax name',
              jsonSchemaExamples: ['State Tax'],
            }),
          ),
          tax_rate3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [8.5] }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(InvoiceItemSchema).annotate({
              description: 'An array of objects which define the line items of the invoice',
            }),
          ),
          invitations: Schema.optionalKey(
            Schema.Array(InvoiceInvitationRequestSchema).annotate({
              description: 'An array of objects which define the invitations of the invoice',
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The invoice discount, can be an amount or a percentage',
              jsonSchemaExamples: [15],
            }),
          ),
          partial: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [250] }),
          ),
          is_amount_discount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag determining if the discount is an amount or a percentage',
              jsonSchemaExamples: [true],
            }),
          ),
          uses_inclusive_taxes: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines the type of taxes used as either inclusive or exclusive',
              jsonSchemaExamples: [true],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The Invoice Date', jsonSchemaExamples: ['2024-03-15'] }),
          ),
          partial_due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The due date for the deposit/partial amount',
              jsonSchemaExamples: ['2024-03-29'],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The due date of the invoice',
              jsonSchemaExamples: ['2024-04-14'],
            }),
          ),
          custom_surcharge1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [25] }),
          ),
          custom_surcharge2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [35] }),
          ),
          custom_surcharge3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [45] }),
          ),
          custom_surcharge4: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [55] }),
          ),
          custom_surcharge_tax1: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax2: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax3: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project associated with this invoice',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1InvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['AxP7K9nY5z'],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Bw2M8vR4qL'],
            }),
          ),
          client_id: Schema.String.annotate({
            description: 'The client hashed id',
            jsonSchemaExamples: ['Ht5N9cX3jK'],
          }),
          location_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The location id of the client this request related to',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The invoice number - is a unique alpha numeric number per invoice per company',
              jsonSchemaExamples: ['INV-2024-0001'],
            }),
          ),
          po_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The purchase order associated with this invoice',
              jsonSchemaExamples: ['PO-2024-0123'],
            }),
          ),
          terms: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The invoice terms',
              jsonSchemaExamples: ['Net 30 - Payment is due within 30 days of invoice date'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The public notes of the invoice',
              jsonSchemaExamples: [
                'Thank you for your business. Please include invoice number with payment.',
              ],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private notes of the invoice',
              jsonSchemaExamples: ['Client requested expedited delivery - premium rates apply'],
            }),
          ),
          footer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The invoice footer notes',
              jsonSchemaExamples: ['Payment accepted via bank transfer or credit card'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Department: Sales'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Region: North America'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Contract: C-2024-156'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field value',
              jsonSchemaExamples: ['Priority: High'],
            }),
          ),
          tax_name1: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['VAT'] }),
          ),
          tax_name2: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax name', jsonSchemaExamples: ['GST'] }),
          ),
          tax_rate1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [20] }),
          ),
          tax_rate2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [5] }),
          ),
          tax_name3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The tax name',
              jsonSchemaExamples: ['State Tax'],
            }),
          ),
          tax_rate3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The tax rate', jsonSchemaExamples: [8.5] }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(InvoiceItemSchema).annotate({
              description: 'An array of objects which define the line items of the invoice',
            }),
          ),
          invitations: Schema.optionalKey(
            Schema.Array(InvoiceInvitationRequestSchema).annotate({
              description: 'An array of objects which define the invitations of the invoice',
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The invoice discount, can be an amount or a percentage',
              jsonSchemaExamples: [15],
            }),
          ),
          partial: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The deposit/partial amount', jsonSchemaExamples: [250] }),
          ),
          is_amount_discount: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag determining if the discount is an amount or a percentage',
              jsonSchemaExamples: [true],
            }),
          ),
          uses_inclusive_taxes: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines the type of taxes used as either inclusive or exclusive',
              jsonSchemaExamples: [true],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The Invoice Date', jsonSchemaExamples: ['2024-03-15'] }),
          ),
          partial_due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The due date for the deposit/partial amount',
              jsonSchemaExamples: ['2024-03-29'],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The due date of the invoice',
              jsonSchemaExamples: ['2024-04-14'],
            }),
          ),
          custom_surcharge1: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'First Custom Surcharge', jsonSchemaExamples: [25] }),
          ),
          custom_surcharge2: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Second Custom Surcharge', jsonSchemaExamples: [35] }),
          ),
          custom_surcharge3: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Third Custom Surcharge', jsonSchemaExamples: [45] }),
          ),
          custom_surcharge4: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Fourth Custom Surcharge', jsonSchemaExamples: [55] }),
          ),
          custom_surcharge_tax1: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax2: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax3: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          custom_surcharge_tax4: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggles charging taxes on custom surcharge amounts',
              jsonSchemaExamples: [true],
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project associated with this invoice',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesCreate: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          email_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
            }),
          ),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(InvoiceSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          action: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoiceInvitationKeyDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          invitation_key: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdDeliveryNote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesInvoicePaymentSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: Schema.String,
          next_run: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          frequency_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Required with remaining_cycles. Uses the existing recurring frequency identifiers.',
            }),
          ),
          remaining_cycles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Required with frequency_id.',
            }),
          ),
          parameters: Schema.Struct({
            auto_bill: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            schedule: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  date: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  amount: Schema.Number,
                  is_amount: Schema.Boolean,
                }),
              ),
            ),
          }),
          schedule: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                amount: Schema.Number,
                is_amount: Schema.Boolean,
              }),
            ).annotate({
              description:
                'Alternative schedule input. Amounts must total the invoice amount, or percentages must total 100.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InvoicesInvoicePaymentSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invoice: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(InvoiceSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesUpdateReminders: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Projects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['name|asc', 'due_date|desc']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ProjectSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Projects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          name: Schema.String.annotate({
            description: 'Project name',
            jsonSchemaExamples: ['Website Redesign Project'],
          }),
          client_id: Schema.String.annotate({
            description: 'The hashed ID of the client',
            jsonSchemaExamples: ['D2J234DFA'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Project description',
              jsonSchemaExamples: ['Complete redesign of company website'],
            }),
          ),
          budgeted_hours: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Budgeted hours for the project',
              jsonSchemaExamples: [120.5],
            }),
          ),
          task_rate: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Hourly rate for tasks in this project',
              jsonSchemaExamples: [75],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Due date for the project',
              jsonSchemaExamples: ['2024-03-31'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the project is deleted',
              jsonSchemaExamples: [false],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp when project was archived',
              jsonSchemaExamples: [1640995200],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Project color for UI display',
              jsonSchemaExamples: ['#FF5733'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          name: Schema.String.annotate({
            description: 'Project name',
            jsonSchemaExamples: ['Website Redesign Project'],
          }),
          client_id: Schema.String.annotate({
            description: 'The hashed ID of the client',
            jsonSchemaExamples: ['D2J234DFA'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Project description',
              jsonSchemaExamples: ['Complete redesign of company website'],
            }),
          ),
          budgeted_hours: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Budgeted hours for the project',
              jsonSchemaExamples: [120.5],
            }),
          ),
          task_rate: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Hourly rate for tasks in this project',
              jsonSchemaExamples: [75],
            }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Due date for the project',
              jsonSchemaExamples: ['2024-03-31'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the project is deleted',
              jsonSchemaExamples: [false],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp when project was archived',
              jsonSchemaExamples: [1640995200],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Project color for UI display',
              jsonSchemaExamples: ['#FF5733'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProjectsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProjectsIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProjectSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Vendors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['name|asc', 'id|desc']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(VendorSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Vendors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          name: Schema.String.annotate({
            description: 'Vendor name',
            jsonSchemaExamples: ['ABC Supply Company'],
          }),
          address1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Primary address line',
              jsonSchemaExamples: ['123 Main Street'],
            }),
          ),
          address2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Secondary address line',
              jsonSchemaExamples: ['Suite 100'],
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({ description: 'City', jsonSchemaExamples: ['New York'] }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description: 'State or province',
              jsonSchemaExamples: ['NY'],
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'Postal code', jsonSchemaExamples: ['10001'] }),
          ),
          country_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Country ID', jsonSchemaExamples: ['1'] }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Phone number',
              jsonSchemaExamples: ['+1-555-123-4567'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Email address',
              jsonSchemaExamples: ['contact@abcsupply.com'],
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Website URL',
              jsonSchemaExamples: ['https://www.abcsupply.com'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the vendor is deleted',
              jsonSchemaExamples: [false],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp when vendor was archived',
              jsonSchemaExamples: [1640995200],
            }),
          ),
          contacts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                first_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['John'] }),
                ),
                last_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Doe'] }),
                ),
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ jsonSchemaExamples: ['john.doe@abcsupply.com'] }),
                ),
                phone: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['+1-555-123-4567'] }),
                ),
                send_email: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                ),
              }),
            ).annotate({ description: 'Array of vendor contacts' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VendorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          name: Schema.String.annotate({
            description: 'Vendor name',
            jsonSchemaExamples: ['ABC Supply Company'],
          }),
          address1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Primary address line',
              jsonSchemaExamples: ['123 Main Street'],
            }),
          ),
          address2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Secondary address line',
              jsonSchemaExamples: ['Suite 100'],
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({ description: 'City', jsonSchemaExamples: ['New York'] }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description: 'State or province',
              jsonSchemaExamples: ['NY'],
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'Postal code', jsonSchemaExamples: ['10001'] }),
          ),
          country_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Country ID', jsonSchemaExamples: ['1'] }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Phone number',
              jsonSchemaExamples: ['+1-555-123-4567'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Email address',
              jsonSchemaExamples: ['contact@abcsupply.com'],
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Website URL',
              jsonSchemaExamples: ['https://www.abcsupply.com'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the vendor is deleted',
              jsonSchemaExamples: [false],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp when vendor was archived',
              jsonSchemaExamples: [1640995200],
            }),
          ),
          contacts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                first_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['John'] }),
                ),
                last_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Doe'] }),
                ),
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ jsonSchemaExamples: ['john.doe@abcsupply.com'] }),
                ),
                phone: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['+1-555-123-4567'] }),
                ),
                send_email: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                ),
              }),
            ).annotate({ description: 'Array of vendor contacts' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VendorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VendorsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(VendorSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VendorsIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(VendorSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Payments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['date|desc', 'amount|asc']],
            }),
          ),
          status: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_deleted: Schema.optionalKey(Schema.Boolean),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          vendor_id: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(PaymentSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Payments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          email_receipt: Schema.optionalKey(Schema.Boolean),
          category_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the payment category',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          idempotency_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique key to ensure idempotent payment processing',
              jsonSchemaExamples: ['key_1234567890abcdef'],
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          client_contact_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client contact hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          type_id: Schema.optionalKey(PaymentTypeSchema),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The Payment date', jsonSchemaExamples: ['2024-01-01'] }),
          ),
          transaction_reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The transaction reference as defined by the payment gateway',
              jsonSchemaExamples: ['xcsSxcs124asd'],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private notes of the payment',
              jsonSchemaExamples: ['The payment was refunded due to error'],
            }),
          ),
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The amount of this payment',
              jsonSchemaExamples: [10],
            }),
          ),
          invoices: Schema.optionalKey(
            Schema.Array(InvoicePaymentableSchema).annotate({ description: '' }),
          ),
          credits: Schema.optionalKey(
            Schema.Array(CreditPaymentableSchema).annotate({ description: '' }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The payment number - is a unique alpha numeric number per payment per company',
              jsonSchemaExamples: ['PAY_101'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          category_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the payment category',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          idempotency_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique key to ensure idempotent payment processing',
              jsonSchemaExamples: ['key_1234567890abcdef'],
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          client_contact_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client contact hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          type_id: Schema.optionalKey(PaymentTypeSchema),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The Payment date', jsonSchemaExamples: ['2024-01-01'] }),
          ),
          transaction_reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The transaction reference as defined by the payment gateway',
              jsonSchemaExamples: ['xcsSxcs124asd'],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private notes of the payment',
              jsonSchemaExamples: ['The payment was refunded due to error'],
            }),
          ),
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The amount of this payment',
              jsonSchemaExamples: [10],
            }),
          ),
          invoices: Schema.optionalKey(
            Schema.Array(InvoicePaymentableSchema).annotate({ description: '' }),
          ),
          credits: Schema.optionalKey(
            Schema.Array(CreditPaymentableSchema).annotate({ description: '' }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The payment number - is a unique alpha numeric number per payment per company',
              jsonSchemaExamples: ['PAY_101'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The payment hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
              readOnly: true,
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          invitation_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The invitation hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          client_contact_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client contact hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          type_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The payment type id (see PaymentType for the values), an empty string when not set',
              jsonSchemaExamples: ['1'],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Payment date',
              jsonSchemaExamples: ['1-1-2014'],
            }),
          ),
          transaction_reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The transaction reference as defined by the payment gateway',
              jsonSchemaExamples: ['xcsSxcs124asd'],
            }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The assigned user hashed id',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private notes of the payment',
              jsonSchemaExamples: ['The payment was refunded due to error'],
            }),
          ),
          is_manual: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flags whether the payment was made manually or processed via a gateway',
              jsonSchemaExamples: [true],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines if the payment has been deleted',
              jsonSchemaExamples: [true],
            }),
          ),
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The amount of this payment',
              jsonSchemaExamples: [10],
            }),
          ),
          refunded: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The refunded amount of this payment',
              jsonSchemaExamples: [10],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [1434342123],
            }),
          ),
          archived_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timestamp',
              jsonSchemaExamples: [1434342123],
            }),
          ),
          company_gateway_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The company gateway id',
              jsonSchemaExamples: ['3'],
            }),
          ),
          paymentables: Schema.optionalKey(
            Schema.Array(PaymentableSchema).annotate({
              description: 'The invoices and credits this payment is applied to',
            }),
          ),
          invoices: Schema.optionalKey(
            Schema.Array(InvoicePaymentableSchema).annotate({ description: '' }),
          ),
          credits: Schema.optionalKey(
            Schema.Array(CreditPaymentableSchema).annotate({ description: '' }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The payment number - is a unique alpha numeric number per payment per company',
              jsonSchemaExamples: ['PAY_101'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field for storing additional information',
              jsonSchemaExamples: ['Payment reference 123'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field for storing additional information',
              jsonSchemaExamples: ['Approved by John'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field for storing additional information',
              jsonSchemaExamples: ['Urgent payment'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field for storing additional information',
              jsonSchemaExamples: ['Q1 2024'],
            }),
          ),
          exchange_currency_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the exchange currency',
              jsonSchemaExamples: ['2'],
            }),
          ),
          exchange_rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The exchange rate used for currency conversion',
              jsonSchemaExamples: [1],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagAssignmentSchema).annotate({
              description: 'Tags assigned to this entity',
            }),
          ),
          applied: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'The amount of this payment already applied to invoices or credits',
              jsonSchemaExamples: [50],
              readOnly: true,
            }),
          ),
          transaction_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed id of the related bank transaction',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'When the payment was created, as a Unix timestamp in seconds',
              jsonSchemaExamples: [1434342123],
              readOnly: true,
            }),
          ),
          gateway_type_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The payment gateway type id',
              jsonSchemaExamples: ['1'],
            }),
          ),
          status_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The payment status id',
              jsonSchemaExamples: ['4'],
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project associated with this payment',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The vendor associated with this payment',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          currency_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The currency id of the payment',
              jsonSchemaExamples: ['1'],
            }),
          ),
          documents: Schema.optionalKey(
            Schema.Array(DocumentSchema).annotate({
              description: 'The documents attached to the payment',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(PaymentSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PaymentSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailsClientHistoryClient: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailsEntityHistory: t.procedure
    .input(Schema.toStandardSchemaV1(EntityEmailHistoryRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Clients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['name|desc', 'balance|asc']],
            }),
          ),
          status: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_deleted: Schema.optionalKey(Schema.Boolean),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          balance: Schema.optionalKey(Schema.String),
          between_balance: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          id_number: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ClientSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Clients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the client',
              jsonSchemaExamples: ['Opnel5aKBz'],
              readOnly: true,
            }),
          ),
          contacts: Schema.optionalKey(
            Schema.Array(ClientContactRequestSchema).annotate({
              description: 'A list of contacts associated with the client',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the client company or organization',
              jsonSchemaExamples: ['Bob & Co Housekeeping'],
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The website URL of the client company or organization',
              jsonSchemaExamples: ['https://www.boandco-housekeeping.com'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes that are only visible to the user who created the client',
              jsonSchemaExamples: ['Client prefers email communication over phone calls'],
            }),
          ),
          industry_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The unique identifier of the industry the client operates in',
              jsonSchemaExamples: [5],
            }),
          ),
          size_id: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The unique identifier for the size category of the client company or organization',
              jsonSchemaExamples: [2],
            }),
          ),
          address1: Schema.optionalKey(
            Schema.String.annotate({
              description: "First line of the client's address",
              jsonSchemaExamples: ['123 Main St'],
            }),
          ),
          address2: Schema.optionalKey(
            Schema.String.annotate({
              description: "Second line of the client's address, if needed",
              jsonSchemaExamples: ['Apt 4B'],
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The city the client is located in',
              jsonSchemaExamples: ['Beverly Hills'],
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The state, province, or locality the client is located in',
              jsonSchemaExamples: ['California'],
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The postal code or ZIP code of the client',
              jsonSchemaExamples: ['90210'],
            }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description: "The client's phone number",
              jsonSchemaExamples: ['555-3434-3434'],
            }),
          ),
          country_id: Schema.optionalKey(
            CountryTypeSchema.annotate({
              description:
                "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
              jsonSchemaExamples: [1],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field for storing additional information',
              jsonSchemaExamples: ['Preferred contact: Email'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field for storing additional information',
              jsonSchemaExamples: ['Account manager: John Doe'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field for storing additional information',
              jsonSchemaExamples: ['VIP client: Yes'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field for storing additional information',
              jsonSchemaExamples: ['Annual contract value: $50,000'],
            }),
          ),
          vat_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "The client's VAT (Value Added Tax) number, if applicable",
              jsonSchemaExamples: ['VAT123456'],
            }),
          ),
          id_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identification number for the client, such as a tax ID or business registration number',
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A system-assigned unique number for the client, typically used for invoicing purposes',
              jsonSchemaExamples: ['CL-0001'],
            }),
          ),
          shipping_address1: Schema.optionalKey(
            Schema.String.annotate({
              description: "First line of the client's shipping address",
              jsonSchemaExamples: ['5 Wallaby Way'],
            }),
          ),
          shipping_address2: Schema.optionalKey(
            Schema.String.annotate({
              description: "Second line of the client's shipping address, if needed",
              jsonSchemaExamples: ['Suite 5'],
            }),
          ),
          shipping_city: Schema.optionalKey(
            Schema.String.annotate({
              description: "The city of the client's shipping address",
              jsonSchemaExamples: ['Perth'],
            }),
          ),
          shipping_state: Schema.optionalKey(
            Schema.String.annotate({
              description: "The state, province, or locality of the client's shipping address",
              jsonSchemaExamples: ['Western Australia'],
            }),
          ),
          shipping_postal_code: Schema.optionalKey(
            Schema.String.annotate({
              description: "The postal code or ZIP code of the client's shipping address",
              jsonSchemaExamples: ['6110'],
            }),
          ),
          shipping_country_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
              jsonSchemaExamples: [4],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean value indicating whether the client has been deleted or not',
              jsonSchemaExamples: [false],
              readOnly: true,
            }),
          ),
          group_settings_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The group settings assigned to the client',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          routing_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The routing address id for e-invoicing for this client',
              jsonSchemaExamples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'],
            }),
          ),
          is_tax_exempt: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag which defines if the client is exempt from taxes',
              jsonSchemaExamples: [false],
            }),
          ),
          has_valid_vat_number: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag which defines if the client has a valid VAT number',
              jsonSchemaExamples: [false],
            }),
          ),
          classification: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The classification of the client',
              jsonSchemaExamples: ['individual'],
            }),
          ),
          settings: Schema.optionalKey(ClientSettingsSchema),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ClientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          id: Schema.String,
          contacts: Schema.optionalKey(
            Schema.Array(ClientContactRequestSchema).annotate({
              description: 'A list of contacts associated with the client',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the client company or organization',
              jsonSchemaExamples: ['Bob & Co Housekeeping'],
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The website URL of the client company or organization',
              jsonSchemaExamples: ['https://www.boandco-housekeeping.com'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes that are only visible to the user who created the client',
              jsonSchemaExamples: ['Client prefers email communication over phone calls'],
            }),
          ),
          industry_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The unique identifier of the industry the client operates in',
              jsonSchemaExamples: [5],
            }),
          ),
          size_id: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The unique identifier for the size category of the client company or organization',
              jsonSchemaExamples: [2],
            }),
          ),
          address1: Schema.optionalKey(
            Schema.String.annotate({
              description: "First line of the client's address",
              jsonSchemaExamples: ['123 Main St'],
            }),
          ),
          address2: Schema.optionalKey(
            Schema.String.annotate({
              description: "Second line of the client's address, if needed",
              jsonSchemaExamples: ['Apt 4B'],
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The city the client is located in',
              jsonSchemaExamples: ['Beverly Hills'],
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The state, province, or locality the client is located in',
              jsonSchemaExamples: ['California'],
            }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The postal code or ZIP code of the client',
              jsonSchemaExamples: ['90210'],
            }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description: "The client's phone number",
              jsonSchemaExamples: ['555-3434-3434'],
            }),
          ),
          country_id: Schema.optionalKey(
            CountryTypeSchema.annotate({
              description:
                "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
              jsonSchemaExamples: [1],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field for storing additional information',
              jsonSchemaExamples: ['Preferred contact: Email'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field for storing additional information',
              jsonSchemaExamples: ['Account manager: John Doe'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field for storing additional information',
              jsonSchemaExamples: ['VIP client: Yes'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom field for storing additional information',
              jsonSchemaExamples: ['Annual contract value: $50,000'],
            }),
          ),
          vat_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "The client's VAT (Value Added Tax) number, if applicable",
              jsonSchemaExamples: ['VAT123456'],
            }),
          ),
          id_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique identification number for the client, such as a tax ID or business registration number',
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A system-assigned unique number for the client, typically used for invoicing purposes',
              jsonSchemaExamples: ['CL-0001'],
            }),
          ),
          shipping_address1: Schema.optionalKey(
            Schema.String.annotate({
              description: "First line of the client's shipping address",
              jsonSchemaExamples: ['5 Wallaby Way'],
            }),
          ),
          shipping_address2: Schema.optionalKey(
            Schema.String.annotate({
              description: "Second line of the client's shipping address, if needed",
              jsonSchemaExamples: ['Suite 5'],
            }),
          ),
          shipping_city: Schema.optionalKey(
            Schema.String.annotate({
              description: "The city of the client's shipping address",
              jsonSchemaExamples: ['Perth'],
            }),
          ),
          shipping_state: Schema.optionalKey(
            Schema.String.annotate({
              description: "The state, province, or locality of the client's shipping address",
              jsonSchemaExamples: ['Western Australia'],
            }),
          ),
          shipping_postal_code: Schema.optionalKey(
            Schema.String.annotate({
              description: "The postal code or ZIP code of the client's shipping address",
              jsonSchemaExamples: ['6110'],
            }),
          ),
          shipping_country_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
              jsonSchemaExamples: [4],
            }),
          ),
          is_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A boolean value indicating whether the client has been deleted or not',
              jsonSchemaExamples: [false],
              readOnly: true,
            }),
          ),
          group_settings_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The group settings assigned to the client',
              jsonSchemaExamples: ['Opnel5aKBz'],
            }),
          ),
          routing_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The routing address id for e-invoicing for this client',
              jsonSchemaExamples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'],
            }),
          ),
          is_tax_exempt: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag which defines if the client is exempt from taxes',
              jsonSchemaExamples: [false],
            }),
          ),
          has_valid_vat_number: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag which defines if the client has a valid VAT number',
              jsonSchemaExamples: [false],
            }),
          ),
          classification: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The classification of the client',
              jsonSchemaExamples: ['individual'],
            }),
          ),
          settings: Schema.optionalKey(ClientSettingsSchema),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ClientSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ClientSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdPurge: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdMergeableClientHashedIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          id: Schema.String,
          mergeable_client_hashed_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientStatement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          send_email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          start_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date of the statement period - format Y-m-d',
            }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date of the statement period - format Y-m-d',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The hashed ID of the client' }),
          ),
          show_payments_table: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag which determines if the payments table is shown',
            }),
          ),
          show_credits_table: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag which determines if the credits table is shown',
            }),
          ),
          show_aging_table: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag which determines if the aging table is shown',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReactivateEmailBounceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          bounce_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientUpdateTaxData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          include: Schema.optionalKey(Schema.String),
          client: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client: Schema.String,
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(DocumentSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientShowSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_settings: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          client_settings: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsClientVatStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ message: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['number|asc', 'date|desc']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(PurchaseOrderSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          vendor_id: Schema.String.annotate({
            description: 'The hashed ID of the vendor',
            jsonSchemaExamples: ['D2J234DFA'],
          }),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'Purchase order date', jsonSchemaExamples: ['2024-01-01'] }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Due date for the purchase order',
              jsonSchemaExamples: ['2024-01-31'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Private notes for the purchase order',
              jsonSchemaExamples: ['Internal notes about this purchase order'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Public notes for the purchase order',
              jsonSchemaExamples: ['Please deliver to our warehouse'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                quantity: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
                cost: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [25] })),
                product_key: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PROD_001'] }),
                ),
                notes: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Office supplies'] }),
                ),
                discount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
                is_amount_discount: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                ),
                tax_name1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Sales Tax'] }),
                ),
                tax_rate1: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [8.5] }),
                ),
                tax_name2: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                tax_rate2: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
                tax_name3: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                tax_rate3: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
                sort_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
                custom_value1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Department: IT'] }),
                ),
                custom_value2: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Priority: High'] }),
                ),
                custom_value3: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Approved by Manager'] }),
                ),
                custom_value4: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Budget Code: IT-2024'] }),
                ),
                type_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
                tax_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
              }),
            ).annotate({ description: 'Array of line items for the purchase order' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PurchaseOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          vendor_id: Schema.String.annotate({
            description: 'The hashed ID of the vendor',
            jsonSchemaExamples: ['D2J234DFA'],
          }),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'Purchase order date', jsonSchemaExamples: ['2024-01-01'] }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Due date for the purchase order',
              jsonSchemaExamples: ['2024-01-31'],
            }),
          ),
          private_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Private notes for the purchase order',
              jsonSchemaExamples: ['Internal notes about this purchase order'],
            }),
          ),
          public_notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Public notes for the purchase order',
              jsonSchemaExamples: ['Please deliver to our warehouse'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 1',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 2',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 3',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom field value 4',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                quantity: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
                cost: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [25] })),
                product_key: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PROD_001'] }),
                ),
                notes: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Office supplies'] }),
                ),
                discount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
                is_amount_discount: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                ),
                tax_name1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Sales Tax'] }),
                ),
                tax_rate1: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [8.5] }),
                ),
                tax_name2: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                tax_rate2: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
                tax_name3: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                tax_rate3: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
                sort_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
                custom_value1: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Department: IT'] }),
                ),
                custom_value2: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Priority: High'] }),
                ),
                custom_value3: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Approved by Manager'] }),
                ),
                custom_value4: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Budget Code: IT-2024'] }),
                ),
                type_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
                tax_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
              }),
            ).annotate({ description: 'Array of line items for the purchase order' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PurchaseOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrdersBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The action to perform ie. archive / restore / delete',
              jsonSchemaExamples: ['archive'],
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'string array of client hashed ids',
                jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(PurchaseOrderSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          action: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrdersIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(PurchaseOrderSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrderInvitationKeyDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          invitation_key: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsChartSummary: t.procedure
    .input(Schema.toStandardSchemaV1(ChartDateRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            start_date: Schema.optionalKey(Schema.String),
            end_date: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['start_date', 'end_date'].includes(key) ||
                Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsEntityTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.Literals([
            'clients',
            'invoices',
            'quotes',
            'credits',
            'payments',
            'recurring_invoices',
            'purchase_orders',
            'expenses',
            'recurring_expenses',
          ]).annotate({
            description:
              'clients: balance. invoices: balance of sent and partial invoices. quotes: amount of sent and approved quotes that are not converted or expired. credits: balance of sent and partial credits. payments: unapplied amount, less refunds of it, of completed and partially refunded payments. recurring_invoices: amount of active recurring invoices. purchase_orders: balance of sent and accepted purchase orders. expenses: amount with exclusive taxes of expenses to be invoiced that are not invoiced. recurring_expenses: amount with exclusive taxes of active recurring expenses with cycles remaining.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['123.45'] }),
                ),
                count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsAnalyticsSummary: t.procedure
    .input(Schema.toStandardSchemaV1(ChartDateRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            start_date: Schema.optionalKey(Schema.String),
            end_date: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['start_date', 'end_date'].includes(key) ||
                Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsAnalyticsTotals: t.procedure
    .input(Schema.toStandardSchemaV1(ChartDateRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            currencies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
            start_date: Schema.optionalKey(Schema.String),
            end_date: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['currencies', 'start_date', 'end_date'].includes(key) ||
                Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsCashflowForecast: t.procedure
    .input(Schema.toStandardSchemaV1(ChartForecastRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          bucket_type: Schema.optionalKey(Schema.String),
          buckets: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                period: Schema.optionalKey(Schema.String),
                period_start: Schema.optionalKey(Schema.String),
                period_end: Schema.optionalKey(Schema.String),
                inflows: Schema.optionalKey(Schema.Unknown),
                outflows: Schema.optionalKey(Schema.Unknown),
                net: Schema.optionalKey(Schema.Number),
                weighted_net: Schema.optionalKey(Schema.Number),
                confidence: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          totals: Schema.optionalKey(
            Schema.Struct({
              total_inflows: Schema.optionalKey(Schema.Number),
              weighted_inflows: Schema.optionalKey(Schema.Number),
              total_outflows: Schema.optionalKey(Schema.Number),
              net: Schema.optionalKey(Schema.Number),
              weighted_net: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsClientPaymentAnalytics: t.procedure
    .input(Schema.toStandardSchemaV1(ChartDateRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_summary: Schema.optionalKey(
            Schema.Struct({
              avg_payment_days: Schema.optionalKey(Schema.Number),
              stddev_payment_days: Schema.optionalKey(Schema.Number),
              total_invoices: Schema.optionalKey(Schema.Number),
              late_payment_ratio: Schema.optionalKey(Schema.Number),
            }),
          ),
          thresholds: Schema.optionalKey(
            Schema.Struct({
              avg_days: Schema.optionalKey(
                Schema.Struct({
                  green: Schema.optionalKey(Schema.Number),
                  yellow: Schema.optionalKey(Schema.Number),
                }),
              ),
              stddev: Schema.optionalKey(
                Schema.Struct({
                  green: Schema.optionalKey(Schema.Number),
                  yellow: Schema.optionalKey(Schema.Number),
                }),
              ),
              late_rate: Schema.optionalKey(
                Schema.Struct({
                  green: Schema.optionalKey(Schema.Number),
                  yellow: Schema.optionalKey(Schema.Number),
                }),
              ),
              data_points: Schema.optionalKey(
                Schema.Struct({
                  green: Schema.optionalKey(Schema.Number),
                  yellow: Schema.optionalKey(Schema.Number),
                }),
              ),
            }),
          ),
          clients: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsProjectAnalyticsProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          date_range: Schema.optionalKey(
            Schema.Literals([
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
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          include_drafts: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budget_summary: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                client_id: Schema.optionalKey(Schema.String),
                budgeted_hours: Schema.optionalKey(Schema.Number),
                current_hours: Schema.optionalKey(Schema.Number),
                task_rate: Schema.optionalKey(Schema.Number),
                due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                total_tasks: Schema.optionalKey(Schema.Number),
                invoiced_tasks: Schema.optionalKey(Schema.Number),
                uninvoiced_tasks: Schema.optionalKey(Schema.Number),
                running_tasks: Schema.optionalKey(Schema.Number),
                utilization: Schema.optionalKey(Schema.Number),
                hours_remaining: Schema.optionalKey(Schema.Number),
                budgeted_amount: Schema.optionalKey(Schema.Number),
                actual_amount: Schema.optionalKey(Schema.Number),
                remaining_budget: Schema.optionalKey(Schema.Number),
                budget_utilization: Schema.optionalKey(Schema.Number),
                currency_id: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          budget_vs_actual: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                budgeted_amount: Schema.optionalKey(Schema.Number),
                actual_amount: Schema.optionalKey(Schema.Number),
                labor_value: Schema.optionalKey(Schema.Number),
                expense_amount: Schema.optionalKey(Schema.Number),
                remaining_budget: Schema.optionalKey(Schema.Number),
                budget_utilization: Schema.optionalKey(Schema.Number),
                currency_id: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          estimated_vs_logged_hours: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                estimated_hours: Schema.optionalKey(Schema.Number),
                logged_hours: Schema.optionalKey(Schema.Number),
                billable_hours: Schema.optionalKey(Schema.Number),
                remaining_hours: Schema.optionalKey(Schema.Number),
                task_estimated_hours: Schema.optionalKey(Schema.Number),
                remaining_estimated_hours: Schema.optionalKey(Schema.Number),
                unestimated_active_task_count: Schema.optionalKey(Schema.Number),
                active_tasks_over_estimate_count: Schema.optionalKey(Schema.Number),
                utilization: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          invoice_progress: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                completion_percentage: Schema.optionalKey(Schema.Number),
                work_value: Schema.optionalKey(Schema.Number),
                invoiced_amount: Schema.optionalKey(Schema.Number),
                paid_amount: Schema.optionalKey(Schema.Number),
                outstanding_amount: Schema.optionalKey(Schema.Number),
                unbilled_amount: Schema.optionalKey(Schema.Number),
                invoice_progress: Schema.optionalKey(Schema.Number),
                paid_progress: Schema.optionalKey(Schema.Number),
                currency_id: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          forecast_completion: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                average_daily_velocity: Schema.optionalKey(Schema.Number),
                remaining_hours: Schema.optionalKey(Schema.Number),
                forecast_finish_date: Schema.optionalKey(Schema.String),
                due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                schedule_variance_days: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
              }),
            ),
          ),
          project_health: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                health_score: Schema.optionalKey(Schema.Number),
                health_status: Schema.optionalKey(Schema.String),
                indicators: Schema.optionalKey(Schema.Unknown),
              }),
            ),
          ),
          team_contribution: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                team_contribution: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              }),
            ),
          ),
          time_distribution: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                time_distribution: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              }),
            ),
          ),
          unbilled_hours: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                unbilled_hours: Schema.optionalKey(Schema.Number),
                unbilled_amount: Schema.optionalKey(Schema.Number),
                uninvoiced_tasks: Schema.optionalKey(Schema.Number),
                currency_id: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          velocity_trend: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                velocity_trend: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              }),
            ),
          ),
          timeline_variance: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                forecast_finish_date: Schema.optionalKey(Schema.String),
                completion_percentage: Schema.optionalKey(Schema.Number),
                ideal_progress_percentage: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                schedule_variance_days: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
              }),
            ),
          ),
          expense_breakdown: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                expense_breakdown: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              }),
            ),
          ),
          cumulative_spend: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                cumulative_spend: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              }),
            ),
          ),
          profitability: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                project_id: Schema.optionalKey(Schema.String),
                project_name: Schema.optionalKey(Schema.String),
                client_id: Schema.optionalKey(Schema.String),
                invoiced_amount: Schema.optionalKey(Schema.Number),
                expense_amount: Schema.optionalKey(Schema.Number),
                net_margin: Schema.optionalKey(Schema.Number),
                margin_ratio: Schema.optionalKey(Schema.Number),
                currency_id: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({
              project_count: Schema.optionalKey(Schema.Number),
              include_drafts: Schema.optionalKey(Schema.Boolean),
              generated_at: Schema.optionalKey(Schema.String),
              can_view_financials: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsProjectBurnupProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.String,
          date_range: Schema.optionalKey(Schema.Unknown),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          include_drafts: Schema.optionalKey(Schema.Boolean),
          bucket_type: Schema.Literals(['daily', 'weekly', 'monthly']).pipe(
            Schema.withDecodingDefault(Effect.succeed('daily')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          bucket_type: Schema.optionalKey(Schema.String),
          project: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              client_id: Schema.optionalKey(Schema.String),
              start_date: Schema.optionalKey(Schema.String),
              due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
              budgeted_hours: Schema.optionalKey(Schema.Number),
              task_estimated_hours: Schema.optionalKey(Schema.Number),
              task_rate: Schema.optionalKey(Schema.Number),
              budgeted_amount: Schema.optionalKey(Schema.Number),
              currency_id: Schema.optionalKey(Schema.String),
            }),
          ),
          markers: Schema.optionalKey(
            Schema.Struct({
              due_date: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
              budgeted_hours: Schema.optionalKey(Schema.Number),
              task_estimated_hours: Schema.optionalKey(Schema.Number),
              budgeted_amount: Schema.optionalKey(Schema.Number),
            }),
          ),
          series: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                period: Schema.optionalKey(Schema.String),
                date: Schema.optionalKey(Schema.String),
                period_start: Schema.optionalKey(Schema.String),
                period_end: Schema.optionalKey(Schema.String),
                logged_hours: Schema.optionalKey(Schema.Number),
                billable_hours: Schema.optionalKey(Schema.Number),
                task_value: Schema.optionalKey(Schema.Number),
                invoiced_amount: Schema.optionalKey(Schema.Number),
                paid_to_date: Schema.optionalKey(Schema.Number),
                outstanding_amount: Schema.optionalKey(Schema.Number),
                expense_amount: Schema.optionalKey(Schema.Number),
                net_invoiced_amount: Schema.optionalKey(Schema.Number),
                net_paid_amount: Schema.optionalKey(Schema.Number),
                task_log_count: Schema.optionalKey(Schema.Number),
                invoice_count: Schema.optionalKey(Schema.Number),
                expense_count: Schema.optionalKey(Schema.Number),
                cumulative_logged_hours: Schema.optionalKey(Schema.Number),
                cumulative_billable_hours: Schema.optionalKey(Schema.Number),
                cumulative_task_value: Schema.optionalKey(Schema.Number),
                cumulative_invoiced_amount: Schema.optionalKey(Schema.Number),
                cumulative_paid_to_date: Schema.optionalKey(Schema.Number),
                cumulative_outstanding_amount: Schema.optionalKey(Schema.Number),
                cumulative_expense_amount: Schema.optionalKey(Schema.Number),
                cumulative_net_invoiced_amount: Schema.optionalKey(Schema.Number),
                cumulative_net_paid_amount: Schema.optionalKey(Schema.Number),
                budgeted_hours: Schema.optionalKey(Schema.Number),
                task_estimated_hours: Schema.optionalKey(Schema.Number),
                budgeted_amount: Schema.optionalKey(Schema.Number),
                ideal_hours: Schema.optionalKey(Schema.Number),
                ideal_amount: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
          totals: Schema.optionalKey(
            Schema.Struct({
              logged_hours: Schema.optionalKey(Schema.Number),
              billable_hours: Schema.optionalKey(Schema.Number),
              task_value: Schema.optionalKey(Schema.Number),
              invoiced_amount: Schema.optionalKey(Schema.Number),
              paid_to_date: Schema.optionalKey(Schema.Number),
              outstanding_amount: Schema.optionalKey(Schema.Number),
              expense_amount: Schema.optionalKey(Schema.Number),
              net_invoiced_amount: Schema.optionalKey(Schema.Number),
              net_paid_amount: Schema.optionalKey(Schema.Number),
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({
              can_view_financials: Schema.optionalKey(Schema.Boolean),
              unestimated_task_count: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Products: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['product_key|asc', 'id|desc']],
            }),
          ),
          status: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_deleted: Schema.optionalKey(Schema.Boolean),
          filter_deleted_clients: Schema.optionalKey(Schema.String),
          vendor_id: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          product_key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(ProductSchema)),
          meta: Schema.optionalKey(MetaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Products: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed ID of the user assigned to this product.',
              jsonSchemaExamples: ['pR0j3'],
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed ID of the project that this product is associated with.',
              jsonSchemaExamples: ['pR0j3'],
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed ID of the vendor that this product is associated with.',
              jsonSchemaExamples: ['pR0j3'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom value field 1.',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom value field 2.',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom value field 3.',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom value field 4.',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          product_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The product key.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes about the product.',
              jsonSchemaExamples: ['These are some notes about the product.'],
            }),
          ),
          cost: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The cost of the product.',
              jsonSchemaExamples: [10],
            }),
          ),
          price: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The price of the product.',
              jsonSchemaExamples: [20],
            }),
          ),
          quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            description: 'The quantity of the product.',
            jsonSchemaExamples: [5],
          }),
          tax_name1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The default tax name associated with this product',
              jsonSchemaExamples: ['Tax 1'],
            }),
          ),
          tax_rate1: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The default tax rate for this product',
              jsonSchemaExamples: [10],
            }),
          ),
          tax_name2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The default tax name associated with this product',
              jsonSchemaExamples: ['Tax 2'],
            }),
          ),
          tax_rate2: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The default tax rate for this product',
              jsonSchemaExamples: [5],
            }),
          ),
          tax_name3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The default tax name associated with this product',
              jsonSchemaExamples: ['Tax 3'],
            }),
          ),
          tax_rate3: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The default tax rate for this product',
              jsonSchemaExamples: [0],
            }),
          ),
          in_stock_quantity: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
            }),
          stock_notification: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Indicates whether stock notifications are enabled for this product',
          }),
          stock_notification_threshold: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'The minimum quantity threshold for which stock notifications will be triggered',
            }),
          max_quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The maximum quantity that can be ordered for this product',
            }),
          ),
          product_image: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL of the product image' }),
          ),
          tax_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
            description:
              "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
            jsonSchemaExamples: ['1'],
          }),
          income_account_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
              jsonSchemaExamples: ['42'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
          assigned_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed ID of the user assigned to this product.',
              jsonSchemaExamples: ['pR0j3'],
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed ID of the project that this product is associated with.',
              jsonSchemaExamples: ['pR0j3'],
            }),
          ),
          vendor_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hashed ID of the vendor that this product is associated with.',
              jsonSchemaExamples: ['pR0j3'],
            }),
          ),
          custom_value1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom value field 1.',
              jsonSchemaExamples: ['Custom value 1'],
            }),
          ),
          custom_value2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom value field 2.',
              jsonSchemaExamples: ['Custom value 2'],
            }),
          ),
          custom_value3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom value field 3.',
              jsonSchemaExamples: ['Custom value 3'],
            }),
          ),
          custom_value4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom value field 4.',
              jsonSchemaExamples: ['Custom value 4'],
            }),
          ),
          product_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The product key.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes about the product.',
              jsonSchemaExamples: ['These are some notes about the product.'],
            }),
          ),
          cost: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The cost of the product.',
              jsonSchemaExamples: [10],
            }),
          ),
          price: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The price of the product.',
              jsonSchemaExamples: [20],
            }),
          ),
          quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
            description: 'The quantity of the product.',
            jsonSchemaExamples: [5],
          }),
          tax_name1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The default tax name associated with this product',
              jsonSchemaExamples: ['Tax 1'],
            }),
          ),
          tax_rate1: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The default tax rate for this product',
              jsonSchemaExamples: [10],
            }),
          ),
          tax_name2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The default tax name associated with this product',
              jsonSchemaExamples: ['Tax 2'],
            }),
          ),
          tax_rate2: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The default tax rate for this product',
              jsonSchemaExamples: [5],
            }),
          ),
          tax_name3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The default tax name associated with this product',
              jsonSchemaExamples: ['Tax 3'],
            }),
          ),
          tax_rate3: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The default tax rate for this product',
              jsonSchemaExamples: [0],
            }),
          ),
          in_stock_quantity: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
            }),
          stock_notification: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Indicates whether stock notifications are enabled for this product',
          }),
          stock_notification_threshold: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'The minimum quantity threshold for which stock notifications will be triggered',
            }),
          max_quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The maximum quantity that can be ordered for this product',
            }),
          ),
          product_image: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL of the product image' }),
          ),
          tax_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
            description:
              "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
            jsonSchemaExamples: ['1'],
          }),
          income_account_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The accounting income account identifier this product maps to (used by external accounting integrations such as QuickBooks).',
              jsonSchemaExamples: ['42'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Opnel5aKBz'] })).annotate({
              description:
                'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ProductsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['first_load'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
          action: Schema.String.annotate({
            description: 'The action to perform ie. archive / restore / delete / set_tax_id',
            jsonSchemaExamples: ['archive'],
          }),
          ids: Schema.Array(
            Schema.String.annotate({
              description: 'string array of client hashed ids',
              jsonSchemaExamples: ['2J234DFA,D2J234DFA,D2J234DFA'],
            }),
          ),
          tax_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The tax rate id to set on the list of products\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProductSchema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductsIdUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ include: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(ProductSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
