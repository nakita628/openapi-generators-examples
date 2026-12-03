import { initTRPC, TRPCError } from '@trpc/server'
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
    .output(v.partial(v.object({ data: v.array(CompanyUserSchema), meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Activities: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.string(),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ActivitySchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActivitiesDownloadEntityActivityId: t.procedure
    .input(v.object({ include: v.optional(v.string()), activity_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActivitiesEntity: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActivitiesNotes: t.procedure
    .input(v.object({}))
    .output(v.partial(v.object({ data: ActivitySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PasskeysLoginOptions: t.procedure
    .input(
      v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['demo@invoiceninja.com'] })) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SettingsPasskeys: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SettingsPasskeys: t.procedure
    .input(
      v.object({ challenge_token: v.string(), credential: v.any(), name: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SettingsPasskeysOptions: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SettingsPasskeysPasskey: t.procedure
    .input(v.object({ passkey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Refresh: t.procedure
    .input(
      v.partial(
        v.object({
          updated_at: v.number(),
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          include_static: v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
          clear_cache: v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CompanyUserSchema), meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1YodleeRefresh: t.procedure.output(CreditSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BankIntegrations: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.string(),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          rows: v.number(),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['id|desc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(BankIntegrationSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrations: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The bank integration hashed id'),
            v.metadata({ examples: ['AS3df3A'], readOnly: true }),
          ),
          bank_account_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The bank account id'),
            v.metadata({ examples: [1233434] }),
          ),
          bank_account_name: v.pipe(
            v.string(),
            v.description('The name of the account'),
            v.metadata({ examples: ['My Checking Acc'] }),
          ),
          bank_account_number: v.pipe(
            v.string(),
            v.description('The account number'),
            v.metadata({ examples: ['111 234 2332'] }),
          ),
          bank_account_status: v.pipe(
            v.string(),
            v.description('The status of the bank account'),
            v.metadata({ examples: ['ACTIVE'] }),
          ),
          bank_account_type: v.pipe(
            v.string(),
            v.description('The type of account'),
            v.metadata({ examples: ['CREDITCARD'] }),
          ),
          balance: v.pipe(
            v.number(),
            v.description('The current bank balance if available'),
            v.metadata({ examples: [1000000] }),
          ),
          currency: v.pipe(
            v.string(),
            v.description('iso_3166_3 code'),
            v.metadata({ examples: ['USD'] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank integration was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
          auto_sync: v.pipe(
            v.boolean(),
            v.description(
              'Stored only: the daily sync imports transactions for every bank integration regardless of this flag',
            ),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the bank integration was created, as a Unix timestamp in seconds'),
          ),
          disabled_upstream: v.pipe(
            v.boolean(),
            v.description(
              'Whether the bank connection was disabled by the provider and needs to be reconnected',
            ),
          ),
          from_date: v.pipe(
            v.string(),
            v.description(
              'The date transactions are imported from (YYYY-MM-DD), an empty string when not set',
            ),
          ),
          integration_type: v.pipe(
            v.string(),
            v.description('The integration provider, YODLEE or NORDIGEN'),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Whether the bank integration has been deleted'),
          ),
          nickname: v.pipe(
            v.string(),
            v.description(
              'The account owner name reported by the bank for Nordigen integrations, an empty string when not set',
            ),
          ),
          nordigen_institution_id: v.pipe(
            v.string(),
            v.description(
              'The Nordigen (GoCardless) id of the bank, an empty string for other integration types',
            ),
          ),
          provider_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The Yodlee provider account id the integration was created from, 0 when not set',
            ),
          ),
          provider_name: v.pipe(
            v.string(),
            v.description(
              'The name of the bank as reported by the bank data provider, an empty string when not set',
            ),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank integration was last changed, as a Unix timestamp in seconds',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankIntegrationsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: BankIntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankIntegrationsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankIntegrationsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: BankIntegrationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(BankIntegrationSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsRefreshAccounts: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(BankIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsRemoveAccountAccId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        acc_id: v.string(),
      }),
    )
    .output(BankIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankIntegrationsGetTransactionsAccId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        acc_id: v.string(),
      }),
    )
    .output(BankIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactions: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          rows: v.number(),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['date|desc', 'amount|asc']] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(BankTransactionSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactions: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The bank integration hashed id'),
            v.metadata({ examples: ['AS3df3A'], readOnly: true }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
          transaction_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the transaction rule'),
            v.metadata({ examples: [343434] }),
          ),
          amount: v.pipe(
            v.number(),
            v.description('The transaction amount'),
            v.metadata({ examples: [10] }),
          ),
          currency_id: v.pipe(
            v.string(),
            v.description('The currency ID of the currency'),
            v.metadata({ examples: ['1'] }),
          ),
          account_type: v.pipe(
            v.string(),
            v.description('The account type'),
            v.metadata({ examples: ['creditCard'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('The description of the transaction'),
            v.metadata({ examples: ['Potato purchases for kevin'] }),
          ),
          category_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The category id'),
            v.metadata({ examples: [1] }),
          ),
          category_type: v.pipe(
            v.string(),
            v.description('The category description'),
            v.metadata({ examples: ['Expenses'] }),
          ),
          base_type: v.pipe(
            v.string(),
            v.description('Either CREDIT or DEBIT'),
            v.metadata({ examples: ['CREDIT'] }),
          ),
          date: v.pipe(
            v.string(),
            v.description('The date of the transaction'),
            v.metadata({ examples: ['2022-09-01'] }),
          ),
          bank_account_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID number of the bank account'),
            v.metadata({ examples: [1] }),
          ),
          tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
          bank_integration_id: v.pipe(
            v.string(),
            v.description(
              'The hashed id of the bank account (bank integration) the transaction was imported from',
            ),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
          ninja_category_id: v.pipe(
            v.string(),
            v.description('The hashed id of the mapped Invoice Ninja expense category'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          status_id: v.pipe(
            v.string(),
            v.description('The bank transaction status id'),
            v.metadata({ examples: ['1'] }),
          ),
          participant: v.pipe(
            v.string(),
            v.description('The counterparty account identifier from the bank feed'),
            v.metadata({ examples: ['DE89370400440532013000'] }),
          ),
          participant_name: v.pipe(
            v.string(),
            v.description('The counterparty name from the bank feed'),
            v.metadata({ examples: ['ACME Supplies'] }),
          ),
          invoice_ids: v.pipe(
            v.string(),
            v.description('Comma-separated hashed invoice ids matched to this transaction'),
            v.metadata({ examples: ['JxboYBLegw,JxboYBLeXX'] }),
          ),
          expense_id: v.pipe(
            v.string(),
            v.description('The hashed expense id created from this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          payment_id: v.pipe(
            v.string(),
            v.description('The hashed payment id matched to this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          vendor_id: v.pipe(
            v.string(),
            v.description('The hashed vendor id matched to this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          bank_transaction_rule_id: v.pipe(
            v.string(),
            v.description('The hashed id of the rule that matched this transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Whether the bank transaction is deleted'),
            v.metadata({ examples: [false] }),
          ),
          nordigen_transaction_id: v.pipe(
            v.string(),
            v.description('The upstream Nordigen/GoCardless transaction id'),
            v.metadata({ examples: ['20220101-abc123'] }),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the bank transaction was created, as a Unix timestamp in seconds'),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction was last changed, as a Unix timestamp in seconds',
            ),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankTransactionsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: BankTransactionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankTransactionsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: BankTransactionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(BankTransactionSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionsMatch: t.procedure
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
    .output(v.partial(v.object({ data: v.array(BankTransactionSchema), meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRules: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          rows: v.number(),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['id|desc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(BankTransactionRuleSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionRules: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The bank transaction rules hashed id'),
            v.metadata({ examples: ['AS3df3A'], readOnly: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the transaction'),
            v.metadata({ examples: ['Rule 1'] }),
          ),
          rules: v.pipe(
            v.array(BTRulesSchema),
            v.description('A mapped collection of the sub rules for the BankTransactionRule'),
          ),
          auto_convert: v.pipe(
            v.boolean(),
            v.description('Flags whether the rule converts the transaction automatically'),
            v.metadata({ examples: [true] }),
          ),
          matches_on_all: v.pipe(
            v.boolean(),
            v.description('Flags whether all subrules are required for the match'),
            v.metadata({ examples: [true] }),
          ),
          applies_to: v.pipe(
            v.string(),
            v.description('Flags whether the rule applies to a CREDIT or DEBIT'),
            v.metadata({ examples: ['CREDIT'] }),
          ),
          client_id: v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
          vendor_id: v.pipe(
            v.string(),
            v.description('The vendor hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
          category_id: v.pipe(
            v.string(),
            v.description('The category hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction rule was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction rule was created, as a Unix timestamp in seconds',
            ),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Whether the bank transaction rule has been deleted'),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the bank transaction rule was last changed, as a Unix timestamp in seconds',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BankTransactionRulesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: BankTransactionRuleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BankTransactionRulesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BankTransactionRulesCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: BankTransactionRuleSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BankTransactionRulesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(BankTransactionRuleSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsTotals: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          rows: v.number(),
          date_range: v.pipe(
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
          start_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2026-01-01'] }),
          ),
          end_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2026-12-31'] }),
          ),
        }),
      ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsTotalsV2: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsChartSummaryV2: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsCalculatedFields: t.procedure
    .input(v.object({}))
    .output(v.number())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokens: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ClientGatewayTokenSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientGatewayTokens: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        body: ClientGatewayTokenRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ClientGatewayTokensId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
        body: ClientGatewayTokenRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientGatewayTokensId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientGatewayTokensCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: ClientGatewayTokenSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Companies: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CompanySchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Companies: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CompanyUserSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: CompanySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompaniesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
        body: CompanyRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CompaniesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesCompanyDefault: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        company: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesCurrent: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: CompanySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGateways: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['label|asc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CompanyGatewaySchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGateways: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The hashed id of the company gateway'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
          gateway_key: v.pipe(
            v.string(),
            v.description('The gateway key (hash)'),
            v.metadata({ examples: ['2'] }),
          ),
          gateway: v.pipe(
            GatewaySchema,
            v.description('The gateway provider details, when included'),
          ),
          accepted_credit_cards: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Bitmask representation of cards'),
            v.metadata({ examples: [32] }),
          ),
          require_billing_address: v.pipe(
            v.boolean(),
            v.description('Determines if the the billing address is required prior to payment.'),
            v.metadata({ examples: [true] }),
          ),
          require_shipping_address: v.pipe(
            v.boolean(),
            v.description('Determines if the the billing address is required prior to payment.'),
            v.metadata({ examples: [true] }),
          ),
          config: v.pipe(
            v.string(),
            v.description('The configuration map for the gateway'),
            v.metadata({ examples: ['dfadsfdsafsafd'] }),
          ),
          update_details: v.pipe(
            v.boolean(),
            v.description('Determines if the client details should be updated.'),
            v.metadata({ examples: [true] }),
          ),
          fees_and_limits: v.pipe(
            v.record(v.string(), FeesAndLimitsSchema),
            v.description(
              'The fees and limits for the configured gateway, keyed by gateway type id',
            ),
          ),
          always_show_required_fields: v.pipe(
            v.boolean(),
            v.description(
              "Whether the client portal shows the required fields form before payment even when the client's details already fill them",
            ),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the gateway was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the gateway was created, as a Unix timestamp in seconds'),
          ),
          custom_value1: v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 1 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
          custom_value2: v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 2 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
          custom_value3: v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 3 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
          custom_value4: v.pipe(
            v.string(),
            v.description(
              'Free-form custom value 4 stored on the gateway configuration. It is saved and returned as is; the payment drivers do not read it',
            ),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Whether the company gateway has been deleted'),
          ),
          label: v.pipe(
            v.string(),
            v.description("The name of this gateway configuration, defaults to the gateway's name"),
          ),
          require_client_name: v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the client name before paying with this gateway',
            ),
          ),
          require_client_phone: v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the client phone number before paying with this gateway',
            ),
          ),
          require_contact_email: v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the contact email before paying with this gateway',
            ),
          ),
          require_contact_name: v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter the contact name before paying with this gateway',
            ),
          ),
          require_custom_value1: v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 1 before paying with this gateway',
            ),
          ),
          require_custom_value2: v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 2 before paying with this gateway',
            ),
          ),
          require_custom_value3: v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 3 before paying with this gateway',
            ),
          ),
          require_custom_value4: v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must fill in client custom field 4 before paying with this gateway',
            ),
          ),
          require_cvv: v.pipe(
            v.boolean(),
            v.description("Whether the Authorize.net card form asks for the card's CVV"),
          ),
          require_postal_code: v.pipe(
            v.boolean(),
            v.description(
              'Whether the client must enter a postal code before paying with this gateway',
            ),
          ),
          require_zip: v.pipe(
            v.boolean(),
            v.description(
              'Legacy flag, not used by the payment flow. require_postal_code is used instead',
            ),
          ),
          settings: v.pipe(
            v.any(),
            v.description('Gateway settings that override the company settings'),
          ),
          show_billing_address: v.pipe(
            v.boolean(),
            v.description('Deprecated and not used. require_billing_address is used instead'),
          ),
          show_shipping_address: v.pipe(
            v.boolean(),
            v.description('Deprecated and not used. require_shipping_address is used instead'),
          ),
          test_mode: v.pipe(v.boolean(), v.description('Whether the gateway runs in test mode')),
          token_billing: v.pipe(
            v.string(),
            v.description('When card details are saved: always, optin, optout or off'),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the gateway was last changed, as a Unix timestamp in seconds'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyGatewaysId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
        gateway_key: v.optional(
          v.pipe(
            v.string(),
            v.description('The gateway key (hash)'),
            v.metadata({ examples: ['2'] }),
          ),
        ),
        gateway: v.optional(
          v.pipe(GatewaySchema, v.description('The gateway provider details, when included')),
        ),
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
    .output(v.partial(v.object({ data: CompanyGatewaySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CompanyGatewaysId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyGatewaysIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanyGatewaySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGatewaysBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CompanyGatewaySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyLedger: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CompanyLedgerSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ConnectedAccount: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          include_static: v.pipe(v.string(), v.metadata({ examples: ['include_static=true'] })),
          clear_cache: v.pipe(v.string(), v.metadata({ examples: ['clear_cache=true'] })),
        }),
      ),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Designs: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['name|asc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(DesignSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Designs: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The design hashed id'),
            v.metadata({ examples: ['AS3df3A'], readOnly: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The design name'),
            v.metadata({ examples: ['Beauty'] }),
          ),
          design: v.pipe(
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
          is_custom: v.pipe(
            v.boolean(),
            v.description('Flag to determine if the design is a custom user design'),
            v.metadata({ examples: [true] }),
          ),
          is_active: v.pipe(
            v.boolean(),
            v.description('Flag to determine if the design is available for use'),
            v.metadata({ examples: [true] }),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Flag to determine if the design is deleted'),
            v.metadata({ examples: [true] }),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the design was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
          entities: v.pipe(
            v.string(),
            v.description('A comma separated list of the entities the design can be used for'),
          ),
          is_free: v.pipe(
            v.boolean(),
            v.description('Whether the design is one of the built-in free designs (ids 1 to 4)'),
          ),
          is_template: v.pipe(
            v.boolean(),
            v.description(
              'Whether the design is a template (for statements, payment receipts and other template output) rather than an entity PDF design',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: DesignSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: DesignSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DesignsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: DesignSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DesignsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: DesignSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: DesignSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DesignsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: DesignSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DesignsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(DesignSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Documents: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['created_at|desc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(DocumentSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Emails: t.procedure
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
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategories: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['name|asc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ExpenseCategorySchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpenseCategories: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The expense hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The expense category name'),
            v.metadata({ examples: ['Accounting'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['XS987sD'] }),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Flag determining whether the expense category has been deleted'),
            v.metadata({ examples: [true] }),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The updated at timestamp'),
            v.metadata({ examples: [2] }),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The created at timestamp'),
            v.metadata({ examples: [2] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the expense category was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
          color: v.pipe(v.string(), v.description('The colour of the category as a hex code')),
        }),
      ),
    )
    .output(v.partial(v.object({ data: ExpenseCategorySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesCreate: t.procedure
    .output(v.partial(v.object({ data: ExpenseCategorySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ExpenseCategorySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExpenseCategoriesId: t.procedure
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
    .output(v.partial(v.object({ data: ExpenseCategorySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExpenseCategoriesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ExpenseCategorySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpenseCategoriesIdEdit: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ExpenseCategorySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpenseCategoriesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ExpenseCategorySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Expenses: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['date|desc', 'amount|asc']] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ExpenseSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Expenses: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        body: ExpenseRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExpensesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
        body: ExpenseRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExpensesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExpensesCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: ExpenseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpensesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ExpenseSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExpensesIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ExpenseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Export: t.procedure
    .output(v.partial(v.object({ message: v.string(), url: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettings: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['id|desc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(GroupSettingSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettings: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The group setting hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the group'),
            v.metadata({ examples: ['A groupies group'] }),
          ),
          settings: v.pipe(
            v.object({}),
            v.description('The settings object'),
            v.metadata({ examples: [{}] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the group setting was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the group setting was created, as a Unix timestamp in seconds'),
          ),
          documents: v.pipe(
            v.array(DocumentSchema),
            v.description('The documents attached to the group setting'),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Whether the group setting has been deleted'),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the group setting was last changed, as a Unix timestamp in seconds',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GroupSettingsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: GroupSettingSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GroupSettingsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupSettingsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettingsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(GroupSettingSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupSettingsIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: GroupSettingSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Preimport: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Import: t.procedure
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
        skip_header: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When true, the first row of the CSV is treated as a header row and skipped during import.',
          ),
          v.metadata({ examples: [true] }),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportJson: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ConfirmPurchase: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProcessWebhook: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClaimLicense: t.procedure
    .input(v.object({ license_key: v.string(), product_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Logout: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesPurgeCompany: t.procedure
    .input(v.object({ company: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompaniesPurgeSaveSettingsCompany: t.procedure
    .input(v.object({ company: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OneTimeToken: t.procedure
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
    .output(v.partial(v.object({ hash: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTerms: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['number_of_days|asc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(PaymentTermSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentTerms: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          num_days: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The payment term length in days'),
            v.metadata({ examples: [1] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The payment term length in string format'),
            v.metadata({ examples: ['NET 1'] }),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
          id: v.pipe(v.string(), v.description('The payment term hashed id')),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Whether the payment term has been deleted'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PaymentTermsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: PaymentTermSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PaymentTermsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentTermsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PaymentTermSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentTermsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(PaymentTermSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Ping: t.procedure
    .output(v.partial(v.object({ company_name: v.string(), user_name: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HealthCheck: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LastError: t.procedure
    .output(v.partial(v.object({ last_error: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PostmarkWebhook: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Preview: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PreviewPurchaseOrder: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpenses: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['next_send_date|asc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(RecurringExpenseSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpenses: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        body: RecurringExpenseRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringExpensesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
        body: RecurringExpenseRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringExpensesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringExpensesCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpensesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(RecurringExpenseSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringExpensesIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringExpenseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotes: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['number|asc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(RecurringQuoteSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotes: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The hashed id of the recurring quote'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          assigned_user_id: v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          client_id: v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          status_id: v.pipe(
            v.string(),
            v.description('The quote status variable'),
            v.metadata({ examples: ['4'] }),
          ),
          frequency_id: v.pipe(
            v.string(),
            v.description('The recurring quote frequency'),
            v.metadata({ examples: ['4'] }),
          ),
          remaining_cycles: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of quotes left to be generated'),
            v.metadata({ examples: [4] }),
          ),
          number: v.pipe(
            v.string(),
            v.description(
              'The recurringquote number - is a unique alpha numeric number per quote per company',
            ),
            v.metadata({ examples: ['INV_101'] }),
          ),
          po_number: v.pipe(
            v.string(),
            v.description('The purchase order associated with this recurring quote'),
            v.metadata({ examples: ['PO-1234'] }),
          ),
          terms: v.pipe(
            v.string(),
            v.description('The quote terms'),
            v.metadata({ examples: ['These are quote terms'] }),
          ),
          public_notes: v.pipe(
            v.string(),
            v.description('The public notes of the quote'),
            v.metadata({ examples: ['These are some public notes'] }),
          ),
          private_notes: v.pipe(
            v.string(),
            v.description('The private notes of the quote'),
            v.metadata({ examples: ['These are some private notes'] }),
          ),
          footer: v.pipe(
            v.string(),
            v.description('The quote footer notes'),
            v.metadata({ examples: [''] }),
          ),
          custom_value1: v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['2022-10-01'] }),
          ),
          custom_value2: v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: ['Something custom'] }),
          ),
          custom_value3: v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: [''] }),
          ),
          custom_value4: v.pipe(
            v.string(),
            v.description('A custom field value'),
            v.metadata({ examples: [''] }),
          ),
          tax_name1: v.pipe(
            v.string(),
            v.description('The tax name'),
            v.metadata({ examples: [''] }),
          ),
          tax_name2: v.pipe(
            v.string(),
            v.description('The tax name'),
            v.metadata({ examples: [''] }),
          ),
          tax_rate1: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [10] }),
          ),
          tax_rate2: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [10] }),
          ),
          tax_name3: v.pipe(
            v.string(),
            v.description('The tax name'),
            v.metadata({ examples: [''] }),
          ),
          tax_rate3: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The tax rate'),
            v.metadata({ examples: [10] }),
          ),
          total_taxes: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The total taxes for the quote'),
            v.metadata({ examples: [10] }),
          ),
          line_items: v.pipe(
            v.array(InvoiceItemSchema),
            v.description('An array of objects which define the line items of the quote'),
          ),
          amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The quote amount'),
            v.metadata({ examples: [10] }),
          ),
          balance: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The quote balance'),
            v.metadata({ examples: [10] }),
          ),
          paid_to_date: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The amount paid on the quote to date'),
            v.metadata({ examples: [10] }),
          ),
          discount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The quote discount, can be an amount or a percentage'),
            v.metadata({ examples: [10] }),
          ),
          partial: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The deposit/partial amount'),
            v.metadata({ examples: [10] }),
          ),
          is_amount_discount: v.pipe(
            v.boolean(),
            v.description('Flag determining if the discount is an amount or a percentage'),
            v.metadata({ examples: [true] }),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Defines if the quote has been deleted'),
            v.metadata({ examples: [true] }),
          ),
          uses_inclusive_taxes: v.pipe(
            v.boolean(),
            v.description('Defines the type of taxes used as either inclusive or exclusive'),
            v.metadata({ examples: [true] }),
          ),
          date: v.pipe(
            v.string(),
            v.description('The date of the recurring quote, an empty string when not set'),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
          last_sent_date: v.pipe(
            v.string(),
            v.description(
              'The date the last quote was generated and sent, an empty string when not set',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
          next_send_date: v.pipe(
            v.string(),
            v.description(
              'The date the next quote is generated (YYYY-MM-DD HH:MM:SS), an empty string when not set',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
          partial_due_date: v.pipe(
            v.string(),
            v.description(
              'The due date for the deposit/partial amount, an empty string when not set',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
          due_date: v.pipe(
            v.string(),
            v.description(
              'The due date of the recurring quote, an empty string when not set. The generated quotes get their due date from due_date_days',
            ),
            v.metadata({ examples: ['1994-07-30'] }),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
          custom_surcharge1: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('First Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
          custom_surcharge2: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Second Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
          custom_surcharge3: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Third Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
          custom_surcharge4: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Fourth Custom Surcharge'),
            v.metadata({ examples: [10] }),
          ),
          custom_surcharge_tax1: v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
          custom_surcharge_tax2: v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
          custom_surcharge_tax3: v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
          custom_surcharge_tax4: v.pipe(
            v.boolean(),
            v.description('Toggles charging taxes on custom surcharge amounts'),
            v.metadata({ examples: [true] }),
          ),
          auto_bill: v.pipe(
            v.string(),
            v.description(
              "The auto bill setting: always, optin, optout or off. Defaults to the client's auto_bill setting",
            ),
          ),
          auto_bill_enabled: v.pipe(
            v.boolean(),
            v.description('True when auto_bill is always or optout'),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the recurring quote was created, as a Unix timestamp in seconds'),
          ),
          design_id: v.pipe(
            v.string(),
            v.description(
              'The hashed id of the design used to render the quotes this recurring quote generates',
            ),
          ),
          documents: v.pipe(
            v.array(DocumentSchema),
            v.description('The documents attached to the recurring quote'),
          ),
          due_date_days: v.pipe(
            v.string(),
            v.description(
              "The day of the month the generated quotes are due, or terms to use the client's payment terms. An empty string when not set",
            ),
          ),
          entity_type: v.pipe(
            v.string(),
            v.description('The type of the record, always "recurringQuote"'),
          ),
          exchange_rate: v.pipe(
            v.number(),
            v.description('The exchange rate between the client currency and the company currency'),
          ),
          has_expenses: v.pipe(
            v.boolean(),
            v.description(
              'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
            ),
          ),
          has_tasks: v.pipe(
            v.boolean(),
            v.description(
              'Legacy flag that Invoice Ninja does not set or accept for recurring quotes, so it is false',
            ),
          ),
          invitations: v.pipe(
            v.array(v.object({})),
            v.description('The invitations of the recurring quote'),
          ),
          project_id: v.pipe(
            v.string(),
            v.description(
              'The hashed id of the project the recurring quote belongs to; empty if none',
            ),
          ),
          recurring_dates: v.pipe(
            v.array(v.object({})),
            v.description('The upcoming dates quotes are generated on'),
          ),
          subscription_id: v.pipe(
            v.string(),
            v.description('The hashed id of the subscription that created the recurring quote'),
          ),
          vendor_id: v.pipe(
            v.string(),
            v.description(
              'The hashed id of the vendor linked to the recurring quote; empty if none',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringQuotesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: RecurringQuoteSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringQuotesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringQuotesIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotesIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringQuoteSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringQuotesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(RecurringQuoteSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsContacts: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClients: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsCredits: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsExpenses: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsInvoiceItems: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsInvoices: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPayments: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProducts: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProductSales: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProfitloss: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsQuoteItems: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsQuotes: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsRecurringInvoices: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTasks: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          date_range: v.pipe(
            v.string(),
            v.description('The string representation of the date range of data to be returned'),
            v.metadata({ examples: ['last7'] }),
          ),
          date_key: v.pipe(
            v.string(),
            v.description('The date column to search between.'),
            v.metadata({ examples: ['created_at'] }),
          ),
          start_date: v.pipe(
            v.string(),
            v.description('The start date to search between'),
            v.metadata({ examples: ['2000-10-31'] }),
          ),
          end_date: v.pipe(
            v.string(),
            v.description('The end date to search between'),
            v.metadata({ examples: ['2'] }),
          ),
          report_keys: v.array(
            v.pipe(
              v.string(),
              v.description('Array of Keys to export'),
              v.metadata({ examples: ["['name','date']"] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsActivities: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientContacts: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsArDetailReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsArSummaryReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientBalanceReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientSalesReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTaxSummaryReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsTaxPeriodReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsUserSalesReport: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsProjects: t.procedure
    .input(GenericReportSchemaSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPreviewHash: t.procedure
    .input(v.object({ hash: v.string(), body: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExportsPreviewHash: t.procedure
    .input(v.object({ hash: v.string(), body: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SelfUpdate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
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
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Subscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['created_at|desc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(SubscriptionSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Subscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('Unique identifier for the subscription'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('Unique identifier for the user associated with the subscription'),
            v.metadata({ examples: ['Ua6Rw4pVbS'] }),
          ),
          frequency_id: v.pipe(
            v.string(),
            v.description('integer const representation of the frequency'),
            v.metadata({ examples: ['1'] }),
          ),
          auto_bill: v.pipe(
            v.string(),
            v.description('enum setting'),
            v.metadata({ examples: ['always'] }),
          ),
          promo_code: v.pipe(
            v.string(),
            v.description('Promotional code applied to the subscription'),
            v.metadata({ examples: ['PROMOCODE4U'] }),
          ),
          promo_discount: v.pipe(
            v.number(),
            v.description('Discount percentage or amount applied to the subscription'),
            v.metadata({ examples: [10] }),
          ),
          is_amount_discount: v.pipe(
            v.boolean(),
            v.description('Indicates whether the discount is a fixed amount'),
            v.metadata({ examples: [true] }),
          ),
          allow_cancellation: v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription can be cancelled'),
            v.metadata({ examples: [true] }),
          ),
          per_seat_enabled: v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription pricing is per seat'),
            v.metadata({ examples: [true] }),
          ),
          currency_id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the currency used in the subscription, an empty string when not set',
            ),
            v.metadata({ examples: ['1'] }),
          ),
          max_seats_limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of seats allowed for the subscription'),
            v.metadata({ examples: [100] }),
          ),
          trial_enabled: v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription has a trial period'),
            v.metadata({ examples: [true] }),
          ),
          trial_duration: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Duration of the trial period in days'),
            v.metadata({ examples: [14] }),
          ),
          allow_query_overrides: v.pipe(
            v.boolean(),
            v.description('Indicates whether query overrides are allowed for the subscription'),
            v.metadata({ examples: [true] }),
          ),
          allow_plan_changes: v.pipe(
            v.boolean(),
            v.description('Indicates whether plan changes are allowed for the subscription'),
            v.metadata({ examples: [true] }),
          ),
          refund_period: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of days within which refunds can be requested'),
            v.metadata({ examples: [30] }),
          ),
          webhook_configuration: v.pipe(
            v.any(),
            v.description(
              'The webhook called after a purchase: post_purchase_url, post_purchase_rest_method (post or put), post_purchase_headers and post_purchase_body',
            ),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Indicates whether the subscription has been deleted'),
            v.metadata({ examples: [false] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234] }),
          ),
          assigned_user_id: v.pipe(
            v.string(),
            v.description(
              'The hashed id of the user the subscription is assigned to; empty if none',
            ),
          ),
          company_id: v.pipe(
            v.string(),
            v.description('The hashed id of the company the subscription belongs to'),
          ),
          group_id: v.pipe(
            v.string(),
            v.description('The hashed id of the group settings applied to clients who subscribe'),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the subscription, shown in the billing portal'),
          ),
          optional_product_ids: v.pipe(
            v.string(),
            v.description('A comma separated list of the hashed ids of optional one-off products'),
          ),
          optional_recurring_product_ids: v.pipe(
            v.string(),
            v.description(
              'A comma separated list of the hashed ids of optional recurring products',
            ),
          ),
          plan_map: v.pipe(v.string(), v.description('Deprecated, always an empty string')),
          price: v.pipe(
            v.number(),
            v.description('The price charged in the billing portal when no promo code is applied'),
          ),
          product_ids: v.pipe(
            v.string(),
            v.description('A comma separated list of the hashed ids of one-off products'),
          ),
          promo_price: v.pipe(
            v.number(),
            v.description('The price charged in the billing portal once the promo_code is entered'),
          ),
          purchase_page: v.pipe(
            v.string(),
            v.description('The client portal URL to purchase the subscription'),
          ),
          recurring_product_ids: v.pipe(
            v.string(),
            v.description('A comma separated list of the hashed ids of recurring products'),
          ),
          registration_required: v.pipe(
            v.boolean(),
            v.description('Whether clients have to register before purchasing'),
          ),
          remaining_cycles: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of billing cycles, -1 for endless'),
          ),
          steps: v.pipe(
            v.string(),
            v.description(
              'A comma separated list of the billing portal purchase steps, in order (see /api/v1/subscriptions/steps)',
            ),
          ),
          use_inventory_management: v.pipe(
            v.boolean(),
            v.description(
              'Whether the billing portal checks product stock and blocks products that are out of stock',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubscriptionsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: SubscriptionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubscriptionsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(SubscriptionSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Scheduler: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SupportMessagesSend: t.procedure
    .input(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('The support message')) })),
    )
    .output(
      v.array(
        v.pipe(v.string(), v.description('Server response'), v.metadata({ examples: ['success'] })),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemLogs: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['created_at|desc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(SystemLogSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemLogsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(SystemLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulers: t.procedure
    .output(v.partial(v.object({ data: v.array(TaskSchedulerSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskSchedulers: t.procedure
    .input(TaskSchedulerSchemaSchema)
    .output(v.partial(v.object({ data: TaskSchedulerSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersCreate: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: TaskSchedulerSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaskSchedulerSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaskSchedulersId: t.procedure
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
    .output(v.partial(v.object({ data: TaskSchedulerSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaskSchedulersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaskSchedulerSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskSchedulersIdEdit: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaskSchedulerSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskSchedulersBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(TaskSchedulerSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatuses: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['sort_order|asc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(TaskStatusSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskStatuses: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The task status hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The task status name'),
            v.metadata({ examples: ['Backlog'] }),
          ),
          color: v.pipe(
            v.string(),
            v.description('The task status color - hex value'),
            v.metadata({ examples: ['#000000'] }),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234], readOnly: true }),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('A boolean flag determining if the task status has been deleted'),
            v.metadata({ examples: [true], readOnly: true }),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234], readOnly: true }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [134341234234], readOnly: true }),
          ),
          status_order: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The sort order of the status, null when the statuses have not been sorted',
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaskStatusesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: TaskStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaskStatusesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaskStatusesIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: TaskStatusSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaskStatusesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(TaskStatusSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRates: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['name|asc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(TaxRateSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaxRates: t.procedure
    .input(TaxRateRequestSchema)
    .output(v.partial(v.object({ data: TaxRateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesCreate: t.procedure
    .output(v.partial(v.object({ data: TaxRateSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaxRateSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TaxRatesId: t.procedure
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
    .output(v.partial(v.object({ data: TaxRateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TaxRatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaxRateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TaxRatesIdEdit: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TaxRateSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TaxRatesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(TaxRateSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Templates: t.procedure
    .input(
      v.partial(
        v.object({
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          subject: v.pipe(v.string(), v.description('The email template subject')),
          body: v.pipe(v.string(), v.description('The email template body')),
        }),
      ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TemplatesPreviewHash: t.procedure
    .input(v.object({ hash: v.string(), body: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Search: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tokens: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['name|asc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CompanyTokenSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tokens: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          name: v.pipe(
            v.string(),
            v.description('The token name'),
            v.metadata({ examples: ['Token Name'] }),
          ),
          token: v.pipe(
            v.string(),
            v.description('The token value'),
            v.metadata({ examples: ['AS3df3jUUH765fhfd9KJuidj3JShjA'] }),
          ),
          is_system: v.pipe(
            v.boolean(),
            v.description(
              'Determines whether the token is created by the system rather than a user',
            ),
            v.metadata({ examples: [true] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the API token was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the API token was created, as a Unix timestamp in seconds'),
          ),
          id: v.pipe(v.string(), v.description('The company token hashed id')),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Whether the company token has been deleted'),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the API token was last changed, as a Unix timestamp in seconds'),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The hashed id of the user the token belongs to'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TokensId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: CompanyTokenSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TokensId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TokensCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: CompanyTokenSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CompanyTokenSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['first_name|asc', 'email|asc']] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(UserSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        body: UserRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: UserSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: UserSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: UserSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
        body: UserRequestSchema,
      }),
    )
    .output(v.partial(v.object({ data: UserSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(UserSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserDetachFromCompany: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user: v.string(),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserInvite: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user: v.string(),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UserUserReconfirm: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user: v.string(),
      }),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Webhooks: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['created_at|desc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(WebhookSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Webhooks: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The subscription hashed id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
          event_id: v.pipe(
            v.string(),
            v.description('The subscription event id'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
          target_url: v.pipe(
            v.string(),
            v.description('The api endpoint'),
            v.metadata({ examples: ['AS3df3A'] }),
          ),
          format: v.pipe(
            v.string(),
            v.description('JSON or UBL'),
            v.metadata({ examples: ['JSON'] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When the webhook was archived, as a Unix timestamp in seconds; 0 when it is not archived',
            ),
          ),
          company_id: v.pipe(
            v.string(),
            v.description('The hashed id of the company the webhook belongs to'),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the webhook was created, as a Unix timestamp in seconds'),
          ),
          headers: v.pipe(
            v.union([v.record(v.string(), v.string()), v.pipe(v.array(v.any()), v.maxLength(0))]),
            v.description(
              'Additional HTTP headers sent with the webhook request, as a map of header name to value. An empty array when there are none',
            ),
            v.metadata({ examples: [{ 'X-Custom-Header': 'value' }] }),
          ),
          is_deleted: v.pipe(v.boolean(), v.description('Whether the webhook has been deleted')),
          rest_method: v.pipe(
            v.string(),
            v.description('The HTTP method used to call the target URL, post or put'),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the webhook was last changed, as a Unix timestamp in seconds'),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The hashed id of the user who created the webhook'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: WebhookSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WebhooksId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: WebhookSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WebhooksId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhooksCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: WebhookSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhooksBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(WebhookSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsVendors: t.procedure
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPurchaseOrders: t.procedure
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsPurchaseOrderItems: t.procedure
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsRecurringInvoiceItems: t.procedure
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsLocations: t.procedure
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportsClientLocations: t.procedure
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          report_keys: v.array(v.object({})),
          send_email: v.boolean(),
        }),
      ),
    )
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSteps: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RefreshReact: t.procedure
    .input(
      v.partial(
        v.object({
          created_at: v.pipe(v.number(), v.integer()),
          updated_at: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CompanyUserSchema), meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginPrecheck: t.procedure
    .input(v.partial(v.object({ email: v.string() })))
    .output(v.partial(v.object({ methods: v.array(v.string()), secret_required: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CompanyGatewaysCompanyGatewayClone: t.procedure
    .input(v.object({ company_gateway: v.string() }))
    .output(v.partial(v.object({ data: CompanyGatewaySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhooksWebhookRetry: t.procedure
    .input(
      v.object({
        webhook: v.string(),
        entity: v.optional(v.string()),
        entity_id: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FiltersEntity: t.procedure
    .input(v.object({ entity: v.string() }))
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LivePreview: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompaniesCompanyLogo: t.procedure.input(v.object({ company: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DocumentsDocumentDownload: t.procedure
    .input(v.object({ document: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyUsersUser: t.procedure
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
    .output(v.partial(v.object({ data: CompanyUserRefSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CompanyUsersUserFlutterSettings: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        user: v.string(),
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
    .output(v.partial(v.object({ data: UserSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Credits: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['number|asc', 'balance|desc']] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CreditSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Credits: t.procedure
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
    .output(v.partial(v.object({ data: CreditSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CreditsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: CreditSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CreditsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: CreditSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CreditsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(CreditSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditInvitationKeyDownload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        invitation_key: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CreditsIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: CreditSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CreditsCreditAction: t.procedure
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
    .output(v.partial(v.object({ data: CreditSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocument: t.procedure
    .input(v.object({ document: v.string() }))
    .output(v.partial(v.object({ data: DocumentSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DocumentsDocument: t.procedure
    .input(
      v.object({
        document: v.string(),
        name: v.optional(v.string()),
        is_public: v.optional(v.boolean()),
      }),
    )
    .output(v.partial(v.object({ data: DocumentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocument: t.procedure
    .input(v.object({ document: v.string() }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentEdit: t.procedure
    .input(v.object({ document: v.string() }))
    .output(v.partial(v.object({ data: DocumentSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsBulk: t.procedure
    .input(DocumentBulkRequestSchema)
    .output(
      v.union([
        v.object({ data: v.array(DocumentSchema), meta: v.optional(MetaSchema) }),
        v.object({ message: v.string() }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tags: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        per_page: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        ),
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        entity_type: v.picklist(['task', 'project']),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TagSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tags: t.procedure
    .input(TagRequestSchema)
    .output(v.partial(v.object({ data: TagSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsCreate: t.procedure.output(v.partial(v.object({ data: TagSchema }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1TagsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TagSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagsId: t.procedure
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
    .output(v.partial(v.object({ data: TagSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TagSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagsIdEdit: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: TagSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagsBulk: t.procedure
    .input(
      v.object({
        action: v.picklist(['archive', 'restore', 'delete']),
        ids: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
          v.description('Array of hashed tag IDs to action'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TagSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Locations: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['name|desc']] })),
          name: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(LocationSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Locations: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          name: v.pipe(
            v.string(),
            v.description('The location name'),
            v.metadata({ examples: ['Warehouse A'] }),
          ),
          address1: v.pipe(
            v.string(),
            v.description('The first line of the address'),
            v.metadata({ examples: ['123 Business Street'] }),
          ),
          address2: v.pipe(
            v.string(),
            v.description('The second line of the address'),
            v.metadata({ examples: ['Suite 100'] }),
          ),
          city: v.pipe(
            v.string(),
            v.description('The city name'),
            v.metadata({ examples: ['San Francisco'] }),
          ),
          state: v.pipe(
            v.string(),
            v.description('The state or region'),
            v.metadata({ examples: ['CA'] }),
          ),
          postal_code: v.pipe(
            v.string(),
            v.description('The postal or zip code'),
            v.metadata({ examples: ['94107'] }),
          ),
          country_id: v.pipe(
            v.string(),
            v.description('The ID of the associated country'),
            v.metadata({ examples: ['840'] }),
          ),
          custom_value1: v.pipe(v.nullable(v.string()), v.description('Custom field value 1')),
          custom_value2: v.pipe(v.nullable(v.string()), v.description('Custom field value 2')),
          custom_value3: v.pipe(v.nullable(v.string()), v.description('Custom field value 3')),
          custom_value4: v.pipe(v.nullable(v.string()), v.description('Custom field value 4')),
          is_shipping_location: v.pipe(
            v.boolean(),
            v.description('Indicates if this is a shipping location'),
            v.metadata({ examples: [true] }),
          ),
          assigned_user_id: v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          client_id: v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          vendor_id: v.pipe(
            v.string(),
            v.description('The vendor hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: LocationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsId: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: LocationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1LocationsId: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: LocationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1LocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: LocationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsIdEdit: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: LocationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsCreate: t.procedure
    .input(v.partial(v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })))
    .output(v.partial(v.object({ data: LocationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LocationsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(LocationSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoices: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['number|asc', 'next_send_date|desc']] }),
          ),
          client_id: v.string(),
          created_at: v.pipe(v.number(), v.integer()),
          updated_at: v.pipe(v.number(), v.integer()),
          is_deleted: v.boolean(),
          filter_deleted_clients: v.string(),
          vendor_id: v.string(),
          filter: v.string(),
          client_status: v.string(),
          number: v.string(),
          product_key: v.string(),
          next_send_between: v.string(),
          frequency_id: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(RecurringInvoiceSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoices: t.procedure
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
    .output(v.partial(v.object({ data: RecurringInvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RecurringInvoicesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: RecurringInvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RecurringInvoicesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecurringInvoicesCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoicesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description(
              'The action to be performed, options include:  \n- `start`  \n  Starts (or restarts) the recurring invoice. **note** if the recurring invoice has been stopped for a long time, it will attempt to catch back up firing a new Invoice every hour per interval that has been missed.  \n  If you do not wish to have the recurring invoice catch up, you should set the next_send_date to the correct date you wish the recurring invoice to commence from.\n- `stop`  \n  Stops the recurring invoice. \n- `send_now`  \n  Force sends the recurring invoice - this option is only available when the recurring invoice is in a draft state.  \n- `restore`  \n  Restores the recurring invoice from an archived or deleted state.\n- `archive`  \n  Archives the recurring invoice. The recurring invoice will not fire in this state.\n- `delete`  \n  Deletes a recurring invoice.  \n',
            ),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description(
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              ),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(RecurringInvoiceSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RecurringInvoicesIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: RecurringInvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Tasks: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['due_date|asc', 'id|desc']] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(TaskSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tasks: t.procedure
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
    .output(v.partial(v.object({ data: TaskSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TasksId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: TaskSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TasksId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TasksCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: TaskSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(TaskSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: TaskSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TasksSort: t.procedure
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
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DesignsSetDefault: t.procedure
    .input(DesignDefaultRequestSchema)
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Quotes: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['number|asc', 'id|desc']] })),
          status: v.string(),
          client_id: v.string(),
          created_at: v.pipe(v.number(), v.integer()),
          updated_at: v.pipe(v.number(), v.integer()),
          is_deleted: v.boolean(),
          filter_deleted_clients: v.string(),
          vendor_id: v.string(),
          filter: v.string(),
          client_status: v.string(),
          number: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(QuoteSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Quotes: t.procedure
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
    .output(v.partial(v.object({ data: QuoteSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QuotesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: QuoteSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QuotesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: QuoteSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QuotesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description(
              'The action to be performed, options include:  \n- `approve`  \n  Bulk approve an array of quotes  \n- `convert`  \n  Bulk convert an array of quotes to invoices  \n- `send_email`  \n  Bulk send an array of quotes as emails  \n- `mark_sent`  \n  Bulk mark an array of quotes as sent  \n- `restore`  \n  Restores an array of quotes  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n',
            ),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description(
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              ),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(QuoteSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuotesIdAction: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
        action: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QuoteInvitationKeyDownload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        invitation_key: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QuotesIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: QuoteSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Invoices: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['number|asc', 'balance|desc']] }),
          ),
          status: v.string(),
          client_id: v.string(),
          created_at: v.pipe(v.number(), v.integer()),
          updated_at: v.pipe(v.number(), v.integer()),
          is_deleted: v.boolean(),
          filter_deleted_clients: v.string(),
          vendor_id: v.string(),
          client_status: v.string(),
          number: v.string(),
          filter: v.string(),
          without_deleted_clients: v.string(),
          overdue: v.string(),
          payable: v.string(),
          private_notes: v.string(),
          date: v.string(),
          date_range: v.string(),
          status_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(InvoiceSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Invoices: t.procedure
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
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1InvoicesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InvoicesId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesCreate: t.procedure
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          email_type: v.pipe(
            v.string(),
            v.description(
              'The email type to be sent, when bulk emailing invoices options include:\n- `invoice` (default)\n- `quote`\n- `credit`\n- `payment`\n- `payment_partial`\n- `statement`\n- `reminder1`\n- `reminder2`\n- `reminder3`\n- `reminder_endless`\n- `custom1`\n- `custom2`\n- `custom3`\n- `purchase_order`\n- `email_quote_template_reminder1`\n',
            ),
          ),
          action: v.pipe(
            v.string(),
            v.description(
              'The action to be performed, options include:  \n- `bulk_download`  \n  Bulk download an array of invoice PDFs (These are sent to the admin via email.)  \n- `download`  \n  Download a single PDF. (Returns a single PDF object)  \n- `bulk_print`  \n  Merges an array of Invoice PDFs for easy one click printing.  \n- `auto_bill`  \n  Attempts to automatically bill the invoices with the payment method on file.  \n- `clone_to_invoice`  \n  Returns a clone of the invoice.  \n- `clone_to_quote`  \n  Returns a quote cloned using the properties of the given invoice.  \n- `mark_paid`  \n  Marks an array of invoices as paid.  \n- `mark_sent`  \n  Marks an array of invoices as sent.  \n- `restore`  \n  Restores an array of invoices  \n- `delete`  \n  Deletes an array of invoices  \n- `archive`  \n  Archives an array of invoices  \n- `cancel`  \n  Cancels an array of invoices  \n- `email`  \n  Emails an array of invoices  \n- `send_email`  \n  Emails an array of invoices. Requires additional properties to be sent. `email_type`  \n',
            ),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description(
                "Array of hashed IDs to be bulk 'actioned - ['D2J234DFA','D2J234DFA','D2J234DFA']",
              ),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(InvoiceSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdAction: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
        action: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoiceInvitationKeyDownload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        invitation_key: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InvoicesIdDownload: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InvoicesIdDeliveryNote: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesInvoicePaymentSchedule: t.procedure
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
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1InvoicesInvoicePaymentSchedule: t.procedure
    .input(v.object({ invoice: v.string() }))
    .output(v.partial(v.object({ data: InvoiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1InvoicesUpdateReminders: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Projects: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['name|asc', 'due_date|desc']] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ProjectSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Projects: t.procedure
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
    .output(v.partial(v.object({ data: ProjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ProjectsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: ProjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ProjectsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProjectsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: ProjectSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProjectsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ProjectSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProjectsIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ProjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Vendors: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(v.array(v.string()), v.metadata({ examples: [['name|asc', 'id|desc']] })),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(VendorSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Vendors: t.procedure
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
    .output(v.partial(v.object({ data: VendorSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VendorsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: VendorSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VendorsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VendorsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: VendorSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VendorsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(VendorSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VendorsIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: VendorSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Payments: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['date|desc', 'amount|asc']] }),
          ),
          status: v.string(),
          client_id: v.string(),
          created_at: v.pipe(v.number(), v.integer()),
          updated_at: v.pipe(v.number(), v.integer()),
          is_deleted: v.boolean(),
          filter_deleted_clients: v.string(),
          vendor_id: v.string(),
          filter: v.string(),
          number: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(PaymentSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Payments: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          email_receipt: v.boolean(),
          category_id: v.pipe(
            v.string(),
            v.description('The unique identifier of the payment category'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          idempotency_key: v.pipe(
            v.string(),
            v.description('Unique key to ensure idempotent payment processing'),
            v.metadata({ examples: ['key_1234567890abcdef'] }),
          ),
          client_id: v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          client_contact_id: v.pipe(
            v.string(),
            v.description('The client contact hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          type_id: PaymentTypeSchema,
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The Payment date'),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
          transaction_reference: v.pipe(
            v.string(),
            v.description('The transaction reference as defined by the payment gateway'),
            v.metadata({ examples: ['xcsSxcs124asd'] }),
          ),
          assigned_user_id: v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          private_notes: v.pipe(
            v.string(),
            v.description('The private notes of the payment'),
            v.metadata({ examples: ['The payment was refunded due to error'] }),
          ),
          amount: v.pipe(
            v.number(),
            v.description('The amount of this payment'),
            v.metadata({ examples: [10] }),
          ),
          invoices: v.pipe(v.array(InvoicePaymentableSchema), v.description('')),
          credits: v.pipe(v.array(CreditPaymentableSchema), v.description('')),
          number: v.pipe(
            v.string(),
            v.description(
              'The payment number - is a unique alpha numeric number per payment per company',
            ),
            v.metadata({ examples: ['PAY_101'] }),
          ),
          tags: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: PaymentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PaymentsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: PaymentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PaymentsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PaymentsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: PaymentSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsRefund: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          id: v.pipe(
            v.string(),
            v.description('The payment hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
          client_id: v.pipe(
            v.string(),
            v.description('The client hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          invitation_id: v.pipe(
            v.string(),
            v.description('The invitation hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          client_contact_id: v.pipe(
            v.string(),
            v.description('The client contact hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          type_id: v.pipe(
            v.string(),
            v.description(
              'The payment type id (see PaymentType for the values), an empty string when not set',
            ),
            v.metadata({ examples: ['1'] }),
          ),
          date: v.pipe(
            v.string(),
            v.description('The Payment date'),
            v.metadata({ examples: ['1-1-2014'] }),
          ),
          transaction_reference: v.pipe(
            v.string(),
            v.description('The transaction reference as defined by the payment gateway'),
            v.metadata({ examples: ['xcsSxcs124asd'] }),
          ),
          assigned_user_id: v.pipe(
            v.string(),
            v.description('The assigned user hashed id'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          private_notes: v.pipe(
            v.string(),
            v.description('The private notes of the payment'),
            v.metadata({ examples: ['The payment was refunded due to error'] }),
          ),
          is_manual: v.pipe(
            v.boolean(),
            v.description('Flags whether the payment was made manually or processed via a gateway'),
            v.metadata({ examples: [true] }),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('Defines if the payment has been deleted'),
            v.metadata({ examples: [true] }),
          ),
          amount: v.pipe(
            v.number(),
            v.description('The amount of this payment'),
            v.metadata({ examples: [10] }),
          ),
          refunded: v.pipe(
            v.number(),
            v.description('The refunded amount of this payment'),
            v.metadata({ examples: [10] }),
          ),
          updated_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
          archived_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp'),
            v.metadata({ examples: [1434342123] }),
          ),
          company_gateway_id: v.pipe(
            v.string(),
            v.description('The company gateway id'),
            v.metadata({ examples: ['3'] }),
          ),
          paymentables: v.pipe(
            v.array(PaymentableSchema),
            v.description('The invoices and credits this payment is applied to'),
          ),
          invoices: v.pipe(v.array(InvoicePaymentableSchema), v.description('')),
          credits: v.pipe(v.array(CreditPaymentableSchema), v.description('')),
          number: v.pipe(
            v.string(),
            v.description(
              'The payment number - is a unique alpha numeric number per payment per company',
            ),
            v.metadata({ examples: ['PAY_101'] }),
          ),
          custom_value1: v.pipe(
            v.string(),
            v.description('Custom field for storing additional information'),
            v.metadata({ examples: ['Payment reference 123'] }),
          ),
          custom_value2: v.pipe(
            v.string(),
            v.description('Custom field for storing additional information'),
            v.metadata({ examples: ['Approved by John'] }),
          ),
          custom_value3: v.pipe(
            v.string(),
            v.description('Custom field for storing additional information'),
            v.metadata({ examples: ['Urgent payment'] }),
          ),
          custom_value4: v.pipe(
            v.string(),
            v.description('Custom field for storing additional information'),
            v.metadata({ examples: ['Q1 2024'] }),
          ),
          exchange_currency_id: v.pipe(
            v.string(),
            v.description('The unique identifier of the exchange currency'),
            v.metadata({ examples: ['2'] }),
          ),
          exchange_rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The exchange rate used for currency conversion'),
            v.metadata({ examples: [1] }),
          ),
          tags: v.pipe(v.array(TagAssignmentSchema), v.description('Tags assigned to this entity')),
          applied: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The amount of this payment already applied to invoices or credits'),
            v.metadata({ examples: [50], readOnly: true }),
          ),
          transaction_id: v.pipe(
            v.string(),
            v.description('The hashed id of the related bank transaction'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the payment was created, as a Unix timestamp in seconds'),
            v.metadata({ examples: [1434342123], readOnly: true }),
          ),
          gateway_type_id: v.pipe(
            v.string(),
            v.description('The payment gateway type id'),
            v.metadata({ examples: ['1'] }),
          ),
          status_id: v.pipe(
            v.string(),
            v.description('The payment status id'),
            v.metadata({ examples: ['4'] }),
          ),
          project_id: v.pipe(
            v.string(),
            v.description('The project associated with this payment'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          vendor_id: v.pipe(
            v.string(),
            v.description('The vendor associated with this payment'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          currency_id: v.pipe(
            v.string(),
            v.description('The currency id of the payment'),
            v.metadata({ examples: ['1'] }),
          ),
          documents: v.pipe(
            v.array(DocumentSchema),
            v.description('The documents attached to the payment'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: PaymentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(PaymentSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PaymentsIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PaymentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailsClientHistoryClient: t.procedure
    .input(v.object({ client: v.string() }))
    .output(v.array(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmailsEntityHistory: t.procedure
    .input(EntityEmailHistoryRequestSchema)
    .output(v.array(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Clients: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.string(),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['name|desc', 'balance|asc']] }),
          ),
          status: v.string(),
          created_at: v.pipe(v.number(), v.integer()),
          updated_at: v.pipe(v.number(), v.integer()),
          is_deleted: v.boolean(),
          filter_deleted_clients: v.string(),
          name: v.string(),
          balance: v.string(),
          between_balance: v.string(),
          email: v.string(),
          id_number: v.string(),
          number: v.string(),
          filter: v.string(),
          group: v.string(),
          client_id: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ClientSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Clients: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the client'),
            v.metadata({ examples: ['Opnel5aKBz'], readOnly: true }),
          ),
          contacts: v.pipe(
            v.array(ClientContactRequestSchema),
            v.description('A list of contacts associated with the client'),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the client company or organization'),
            v.metadata({ examples: ['Bob & Co Housekeeping'] }),
          ),
          website: v.pipe(
            v.string(),
            v.description('The website URL of the client company or organization'),
            v.metadata({ examples: ['https://www.boandco-housekeeping.com'] }),
          ),
          private_notes: v.pipe(
            v.string(),
            v.description('Notes that are only visible to the user who created the client'),
            v.metadata({ examples: ['Client prefers email communication over phone calls'] }),
          ),
          industry_id: v.pipe(
            v.number(),
            v.description('The unique identifier of the industry the client operates in'),
            v.metadata({ examples: [5] }),
          ),
          size_id: v.pipe(
            v.number(),
            v.description(
              'The unique identifier for the size category of the client company or organization',
            ),
            v.metadata({ examples: [2] }),
          ),
          address1: v.pipe(
            v.string(),
            v.description("First line of the client's address"),
            v.metadata({ examples: ['123 Main St'] }),
          ),
          address2: v.pipe(
            v.string(),
            v.description("Second line of the client's address, if needed"),
            v.metadata({ examples: ['Apt 4B'] }),
          ),
          city: v.pipe(
            v.string(),
            v.description('The city the client is located in'),
            v.metadata({ examples: ['Beverly Hills'] }),
          ),
          state: v.pipe(
            v.string(),
            v.description('The state, province, or locality the client is located in'),
            v.metadata({ examples: ['California'] }),
          ),
          postal_code: v.pipe(
            v.string(),
            v.description('The postal code or ZIP code of the client'),
            v.metadata({ examples: ['90210'] }),
          ),
          phone: v.pipe(
            v.string(),
            v.description("The client's phone number"),
            v.metadata({ examples: ['555-3434-3434'] }),
          ),
          country_id: v.pipe(
            CountryTypeSchema,
            v.description(
              "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
            ),
            v.metadata({ examples: [1] }),
          ),
          custom_value1: v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['Preferred contact: Email'] }),
          ),
          custom_value2: v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['Account manager: John Doe'] }),
          ),
          custom_value3: v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['VIP client: Yes'] }),
          ),
          custom_value4: v.pipe(
            v.string(),
            v.description('A custom field for storing additional information'),
            v.metadata({ examples: ['Annual contract value: $50,000'] }),
          ),
          vat_number: v.pipe(
            v.string(),
            v.description("The client's VAT (Value Added Tax) number, if applicable"),
            v.metadata({ examples: ['VAT123456'] }),
          ),
          id_number: v.pipe(
            v.string(),
            v.description(
              'A unique identification number for the client, such as a tax ID or business registration number',
            ),
          ),
          number: v.pipe(
            v.string(),
            v.description(
              'A system-assigned unique number for the client, typically used for invoicing purposes',
            ),
            v.metadata({ examples: ['CL-0001'] }),
          ),
          shipping_address1: v.pipe(
            v.string(),
            v.description("First line of the client's shipping address"),
            v.metadata({ examples: ['5 Wallaby Way'] }),
          ),
          shipping_address2: v.pipe(
            v.string(),
            v.description("Second line of the client's shipping address, if needed"),
            v.metadata({ examples: ['Suite 5'] }),
          ),
          shipping_city: v.pipe(
            v.string(),
            v.description("The city of the client's shipping address"),
            v.metadata({ examples: ['Perth'] }),
          ),
          shipping_state: v.pipe(
            v.string(),
            v.description("The state, province, or locality of the client's shipping address"),
            v.metadata({ examples: ['Western Australia'] }),
          ),
          shipping_postal_code: v.pipe(
            v.string(),
            v.description("The postal code or ZIP code of the client's shipping address"),
            v.metadata({ examples: ['6110'] }),
          ),
          shipping_country_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The unique identifier of the client's shipping country expressed by the countries ISO number.\n\nOptionally, instead of the shipping_country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the shipping_country_code property.\n",
            ),
            v.metadata({ examples: [4] }),
          ),
          is_deleted: v.pipe(
            v.boolean(),
            v.description('A boolean value indicating whether the client has been deleted or not'),
            v.metadata({ examples: [false], readOnly: true }),
          ),
          group_settings_id: v.pipe(
            v.string(),
            v.description('The group settings assigned to the client'),
            v.metadata({ examples: ['Opnel5aKBz'] }),
          ),
          routing_id: v.pipe(
            v.string(),
            v.description('The routing address id for e-invoicing for this client'),
            v.metadata({ examples: ['Opnel5aKBz3489-dfkiu-2239-sdsd'] }),
          ),
          is_tax_exempt: v.pipe(
            v.boolean(),
            v.description('Flag which defines if the client is exempt from taxes'),
            v.metadata({ examples: [false] }),
          ),
          has_valid_vat_number: v.pipe(
            v.boolean(),
            v.description('Flag which defines if the client has a valid VAT number'),
            v.metadata({ examples: [false] }),
          ),
          classification: v.pipe(
            v.string(),
            v.description('The classification of the client'),
            v.metadata({ examples: ['individual'] }),
          ),
          settings: ClientSettingsSchema,
          tags: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Opnel5aKBz'] }))),
            v.description(
              'Full sync array of hashed tag IDs. Omit to leave existing tags unchanged; send [] to detach all tags.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: ClientSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsId: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ClientsId: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        id: v.string(),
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
        country_id: v.optional(
          v.pipe(
            CountryTypeSchema,
            v.description(
              "The unique identifier of the client's country expressed by the countries ISO number.\n\nOptionally, instead of the country_id you can pass either the iso_3166_2 or iso_3166_3 country code into the country_code property.\n",
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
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
    .output(v.partial(v.object({ data: ClientSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClientsId: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsIdEdit: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsCreate: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: ClientSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          include: v.string(),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ClientSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdUpload: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ClientSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdPurge: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsIdMergeableClientHashedIdMerge: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        id: v.string(),
        mergeable_client_hashed_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientStatement: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        send_email: v.optional(v.boolean(), false),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReactivateEmailBounceId: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        bounce_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientUpdateTaxData: t.procedure
    .input(
      v.object({
        index: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        include: v.optional(v.string()),
        client: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientDocuments: t.procedure
    .input(
      v.object({
        client: v.string(),
        per_page: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        ),
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(DocumentSchema), meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientsClientShowSettings: t.procedure
    .input(v.object({ client: v.string() }))
    .output(
      v.partial(
        v.object({ group_settings: v.array(v.object({})), client_settings: v.array(v.object({})) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClientsClientVatStatus: t.procedure
    .input(v.object({ client: v.string() }))
    .output(v.partial(v.object({ message: v.nullable(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrders: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['number|asc', 'date|desc']] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(PurchaseOrderSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrders: t.procedure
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
    .output(v.partial(v.object({ data: PurchaseOrderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PurchaseOrdersId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
    .output(v.partial(v.object({ data: PurchaseOrderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PurchaseOrdersId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrdersBulk: t.procedure
    .input(
      v.partial(
        v.object({
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          action: v.pipe(
            v.string(),
            v.description('The action to perform ie. archive / restore / delete'),
            v.metadata({ examples: ['archive'] }),
          ),
          ids: v.array(
            v.pipe(
              v.string(),
              v.description('string array of client hashed ids'),
              v.metadata({ examples: ['2J234DFA,D2J234DFA,D2J234DFA'] }),
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(PurchaseOrderSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrdersIdAction: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
        action: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PurchaseOrdersIdUpload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: PurchaseOrderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PurchaseOrderInvitationKeyDownload: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        invitation_key: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsChartSummary: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsEntityTotals: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsAnalyticsSummary: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsAnalyticsTotals: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsCashflowForecast: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsClientPaymentAnalytics: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsProjectAnalyticsProject: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartsProjectBurnupProject: t.procedure
    .input(
      v.object({
        project: v.string(),
        date_range: v.optional(v.unknown()),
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
        bucket_type: v.optional(v.picklist(['daily', 'weekly', 'monthly']), 'daily'),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Products: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })),
          index: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          sort: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['product_key|asc', 'id|desc']] }),
          ),
          status: v.string(),
          client_id: v.string(),
          created_at: v.pipe(v.number(), v.integer()),
          updated_at: v.pipe(v.number(), v.integer()),
          is_deleted: v.boolean(),
          filter_deleted_clients: v.string(),
          vendor_id: v.string(),
          filter: v.string(),
          product_key: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(ProductSchema), meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Products: t.procedure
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
        quantity: v.pipe(
          v.optional(v.number(), 1),
          v.description('The quantity of the product.'),
          v.metadata({ examples: [5] }),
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
        in_stock_quantity: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description(
            'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
          ),
        ),
        stock_notification: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Indicates whether stock notifications are enabled for this product'),
        ),
        stock_notification_threshold: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description(
            'The minimum quantity threshold for which stock notifications will be triggered',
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
        tax_id: v.pipe(
          v.optional(v.string(), '1'),
          v.description(
            "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
          ),
          v.metadata({ examples: ['1'] }),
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
    .output(v.partial(v.object({ data: ProductSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ProductSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ProductsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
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
        quantity: v.pipe(
          v.optional(v.number(), 1),
          v.description('The quantity of the product.'),
          v.metadata({ examples: [5] }),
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
        in_stock_quantity: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description(
            'The quantity of the product that is currently in stock. \n\n**note** this field is not mutable without passing an extra query parameter which will allow modification of this value.\n\nThe query parameter ?update_in_stock_quantity=true **MUST** be passed if you wish to update this value manually.\n',
          ),
        ),
        stock_notification: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Indicates whether stock notifications are enabled for this product'),
        ),
        stock_notification_threshold: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description(
            'The minimum quantity threshold for which stock notifications will be triggered',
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
        tax_id: v.pipe(
          v.optional(v.string(), '1'),
          v.description(
            "The tax category id for this product.'\n\nThe following constants are available (default = '1')\n\n```\nPRODUCT_TYPE_PHYSICAL = '1'\nPRODUCT_TYPE_SERVICE = '2'\nPRODUCT_TYPE_DIGITAL = '3'\nPRODUCT_TYPE_SHIPPING = '4'\nPRODUCT_TYPE_EXEMPT = '5'\nPRODUCT_TYPE_REDUCED_TAX = '6'\nPRODUCT_TYPE_OVERRIDE_TAX = '7'\nPRODUCT_TYPE_ZERO_RATED = '8'\nPRODUCT_TYPE_REVERSE_TAX = '9'\n```\n",
          ),
          v.metadata({ examples: ['1'] }),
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
    .output(v.partial(v.object({ data: ProductSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ProductsId: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ProductSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsIdEdit: t.procedure
    .input(
      v.object({
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_load'] }))),
        id: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: ProductSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProductsCreate: t.procedure
    .input(
      v.partial(
        v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['first_load'] })) }),
      ),
    )
    .output(v.partial(v.object({ data: ProductSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductsBulk: t.procedure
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
    .output(v.partial(v.object({ data: v.array(ProductSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ProductsIdUpload: t.procedure
    .input(v.object({ include: v.optional(v.string()), id: v.string() }))
    .output(v.partial(v.object({ data: ProductSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
