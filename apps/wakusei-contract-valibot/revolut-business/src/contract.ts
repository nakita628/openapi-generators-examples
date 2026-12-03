import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountBankDetailsItemsSchema,
  AccountSchema,
  AccountingCategoryResponseSchema,
  AccountsSchema,
  AnalyticsCashflowResponseSchema,
  AnalyticsCashflowSearchRequestSchema,
  AnalyticsIncomeBreakdownResponseSchema,
  AnalyticsIncomeBreakdownSearchRequestSchema,
  AnalyticsIncomeSearchRequestSchema,
  AnalyticsIncomeSearchResponseSchema,
  AnalyticsSpendingBreakdownResponseSchema,
  AnalyticsSpendingBreakdownSearchRequestSchema,
  AnalyticsSpendingSearchRequestSchema,
  AnalyticsSpendingSearchResponseSchema,
  AnalyticsTotalWealthBreakdownResponseSchema,
  AnalyticsTotalWealthBreakdownSearchRequestSchema,
  AnalyticsTotalWealthSearchRequestSchema,
  AnalyticsTotalWealthSearchResponseSchema,
  BankCountryCodeSchema,
  BusinessMerchantCategorySchema,
  CardContactsSchema,
  CardCreatedResponseSchema,
  CardInvitationCreatedResponseSchema,
  CardInvitationResponseSchema,
  CardInvitationStateSchema,
  CardInvitationUpdatedResponseSchema,
  CardInvitationsResponseSchema,
  CardReferencesSchema,
  CardResponseSchema,
  CardResponseWithTerminatedSchema,
  CardsResponseSchema,
  CounterpartiesSchema,
  CounterpartyCountriesResponseSchema,
  CounterpartyRequirementsResponseSchema,
  CounterpartySchema,
  CreateAccountingCategoryRequestSchema,
  CreateCounterpartyRequestSchema,
  CreateLabelGroupRequestSchema,
  CreatePaymentDraftPaymentResponseSchema,
  CreatePaymentDraftRequestSchema,
  CreatePaymentDraftResponseSchema,
  CreatePayoutLinkRequestSchema,
  CreateTaxRateRequestSchema,
  CreateWebhookRequestSchema,
  CurrencySchema,
  DepartmentSchema,
  ExchangeRateResponseSchema,
  ExchangeReasonsSchema,
  ExchangeRequestSchema,
  ExchangeResponseSchema,
  ExpenseSchema,
  ExpensesSchema,
  IndicativeQuoteRequestSchema,
  IndicativeQuoteResponseSchema,
  LabelGroupResponseSchema,
  LabelResponseSchema,
  MccControlsSchemaSchema,
  MerchantControlsSchemaSchema,
  PageTokenSchema,
  PaymentDraftResponseSchema,
  PaymentDraftsResponseSchema,
  PaymentReceiverSchema,
  PaymentRequirementsRequestSchema,
  PaymentRequirementsResponseSchema,
  PayoutLinkInitialPropsSchema,
  PayoutLinkSchema,
  PayoutLinkStateSchema,
  PayoutLinksSchema,
  ResourceCreatedResponseSchema,
  RoleSchema,
  SpendingLimitsSchemaSchema,
  SpendingPeriodSchemaSchema,
  TaxRateResponseSchema,
  TeamMemberSchema,
  TransactionPaymentRequestSchema,
  TransactionSchema,
  TransactionTypeSchema,
  TransactionsSchema,
  TransferReasonCodeSchema,
  TransferReasonsSchema,
  TransferRequestSchema,
  TransferResponseSchema,
  UpdateCounterpartyPaymentMethodAddressSchema,
  UrlSchema,
  ValidateAccountNameRequestSchema,
  ValidateAccountNameResponseSchema,
  WebhookEventTypeSchema,
  WebhookEventsSchema,
  WebhookV1Schema,
  WebhookV2BasicSchema,
  WebhookV2Schema,
  WebhooksSchema,
} from './components'

export const contract = {
  getAccountingCategories: oc
    .route({
      method: 'GET',
      path: '/accounting-categories',
      tags: ['Accounting', 'Accounting categories'],
      summary: 'Retrieve a list of accounting categories',
      description:
        "Get available accounting categories based on the provided query criteria.\n\n:::note\nThe API returns a maximum of 500 accounting categories per request. \nThe default page size is 100.\n:::\n\nThe accounting categories are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\nThe page size, that is, the maximum number of accounting categories returned per page is specified by the `limit` parameter. \n- If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`.        \n  To get the next page of results, make a new request using that `next_page_token` value in `page_token`.\n- If the number of results is smaller than the page size, `next_page_token` is not returned.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Read | `accounting-categories:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription:
        'List of accounting categories and the next page token if the number of results exceeds the page size',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ examples: [10], default: 100 }),
          ),
        ),
        page_token: v.optional(PageTokenSchema),
      }),
    )
    .output(
      v.object({
        next_page_token: v.optional(PageTokenSchema),
        accounting_categories: v.pipe(
          v.array(AccountingCategoryResponseSchema),
          v.description('The list of accounting categories.'),
        ),
      }),
    ),
  postAccountingCategories: oc
    .route({
      method: 'POST',
      path: '/accounting-categories',
      tags: ['Accounting', 'Accounting categories'],
      summary: 'Create an accounting category',
      description:
        'Add a new accounting category to the list of accounting categories that can be assigned to your financial records, such as expenses.\n\n:::note\nThis operation is not supported for [externally managed accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Write | `accounting-categories:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 201,
      successDescription:
        'Resource created\n\nOn successful creation, the response returns only the ID of the new resource, even if the resource has more properties.\nTo get all details, use the returned resource ID with a GET request.',
    })
    .input(CreateAccountingCategoryRequestSchema)
    .output(ResourceCreatedResponseSchema),
  getAccountingCategoriesAccountingCategoryId: oc
    .route({
      method: 'GET',
      path: '/accounting-categories/{accounting_category_id}',
      tags: ['Accounting', 'Accounting categories'],
      summary: 'Retrieve accounting category details',
      description:
        'Get the details of a specific accounting category based on its ID.\n\nThe details include the accounting category name, code, and default tax rate, as well as when the accounting category was added to your settings, and when it was last updated.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Read | `accounting-categories:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Accounting category details',
    })
    .input(
      v.object({
        accounting_category_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
        ),
      }),
    )
    .output(AccountingCategoryResponseSchema),
  deleteAccountingCategoriesAccountingCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/accounting-categories/{accounting_category_id}',
      tags: ['Accounting', 'Accounting categories'],
      summary: 'Delete an accounting category',
      description:
        "Delete a specific accounting category, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings).\n:::\n\nOnce the accounting category is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to assign it to new financial records (e.g. expenses). \n- Existing records assigned to this category that have not been completed will be marked as invalid, and you'll need to reassign them to another category.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Write | `accounting-categories:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Accounting category deleted',
    })
    .input(
      v.object({
        accounting_category_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
        ),
      }),
    ),
  patchAccountingCategoriesAccountingCategoryId: oc
    .route({
      method: 'PATCH',
      path: '/accounting-categories/{accounting_category_id}',
      tags: ['Accounting', 'Accounting categories'],
      summary: 'Update accounting category settings',
      description:
        'Update settings for a specific accounting category, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Write | `accounting-categories:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Accounting category updated',
    })
    .input(
      v.object({
        accounting_category_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60)),
            v.description('The new full name for the accounting category.'),
            v.metadata({ examples: ['Work From Home equipment'] }),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The new code name for the accounting category.'),
            v.metadata({ examples: ['WFH'] }),
          ),
        ),
        default_tax_rate_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
            ),
            v.metadata({ examples: ['f93f6c3e-bf95-4b58-bfcd-e642c4fc098e'] }),
          ),
        ),
      }),
    ),
  postAccountNameValidation: oc
    .route({
      method: 'POST',
      path: '/account-name-validation',
      tags: ['Counterparties'],
      summary: 'Validate an account name (CoP/VoP)',
      description:
        "Validate a counterparty's account name against their account details when [adding a counterparty](https://developer.revolut.com/docs/api/business#add-counterparty) or [making a transfer](https://developer.revolut.com/docs/api/business#create-payment) to a new or existing counterparty.\n\n:::warning\nThe CoP check is **not** a complete fraud-prevention tool, and it does **not** guarantee the person is who they claim to be.\nIt only confirms that the name and account details your provide match the bank's records.\n\nEven if the counterparty's details match, you should still exercise due caution when transferring funds.\n:::\n\n:::note[Availability & Sandbox behaviour]\n- This feature is only available to businesses in the [supported regions](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services).\n  Additionally, to get access to CoP in the UK, eligible businesses must contact [Revolut API Support](mailto:api-requests@revolut.com).\n- In Sandbox, this feature is only available for **testing**.\n  While **incomplete or invalid requests** will return production-like error responses, **complete and valid requests** in Sandbox do **not** undergo real validation and will always return `cannot_be_checked`.\n:::\n\nThe validation relies on different underlying services, depending on the recipient's payment scheme (region and currency).\nThese factors determine which fields you must provide and what response you get.\n- For examples, refer to the request body samples.\n- For more information, see the guides: [Validate an account name (CoP/VoP)](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription:
        'Account name validation result\n\n:::note\n- The actual results returned in the response come from the CoP services, not from Revolut.\n  The Business API passes them on as received.\n\n  Because of this, the descriptions below should be treated as an approximation rather than complete documentation.\n- The responses differ depending on the CoP service, even when the schema appears the same.\n  Make sure that you refer to the appropriate response variant.\n:::',
    })
    .input(ValidateAccountNameRequestSchema)
    .output(ValidateAccountNameResponseSchema),
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['Accounts'],
      summary: 'Retrieve all accounts',
      description:
        'Get a list of all your accounts.\n\nFor more information, see the guides: [Get your account details](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Accounts | Read | `accounts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'List of business accounts',
    })
    .output(AccountsSchema),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}',
      tags: ['Accounts'],
      summary: 'Retrieve an account',
      description:
        'Get the information about one of your accounts.\nSpecify the account by its ID.\n\nFor more information, see the guides: [Get your account details](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Accounts | Read | `accounts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The information about a specific account',
    })
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountSchema),
  getAccountsAccountIdBankDetails: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}/bank-details',
      tags: ['Accounts'],
      summary: "Retrieve account's full bank details",
      description:
        'Get all the bank details of one of your accounts.\nSpecify the account by its ID.\n\nFor more information, see the guides: [Get your account details](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/manage-your-accounts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Accounts | Read | `accounts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The bank details of a specific account',
    })
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountBankDetailsItemsSchema),
  postAnalyticsSpendingSearch: oc
    .route({
      method: 'POST',
      path: '/analytics/spending/search',
      tags: ['Analytics'],
      summary: 'Search spending reports',
      description:
        'Get business spending as a time series over the requested period.\n\nThe results can be filtered. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Spending report for the requested period',
    })
    .input(AnalyticsSpendingSearchRequestSchema)
    .output(AnalyticsSpendingSearchResponseSchema),
  postAnalyticsSpendingBreakdownSearch: oc
    .route({
      method: 'POST',
      path: '/analytics/spending/breakdown/search',
      tags: ['Analytics'],
      summary: 'Search spending breakdown reports',
      description:
        "Get business spending over the requested period grouped by a dimension of your choice: transaction type, merchant category, merchant country, merchant group, team member, currency, or spend program.\n\nTotals are in the business's base currency.\n\nThe results can be filtered and are paginated. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Spending grouped by the requested dimension',
    })
    .input(AnalyticsSpendingBreakdownSearchRequestSchema)
    .output(AnalyticsSpendingBreakdownResponseSchema),
  postAnalyticsIncomeSearch: oc
    .route({
      method: 'POST',
      path: '/analytics/income/search',
      tags: ['Analytics'],
      summary: 'Search income reports',
      description:
        'Get business income as a time series over the requested period.\n\nThe results can be filtered. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Income report for the requested period',
    })
    .input(AnalyticsIncomeSearchRequestSchema)
    .output(AnalyticsIncomeSearchResponseSchema),
  postAnalyticsIncomeBreakdownSearch: oc
    .route({
      method: 'POST',
      path: '/analytics/income/breakdown/search',
      tags: ['Analytics'],
      summary: 'Search income breakdown reports',
      description:
        "Get business income over the requested period grouped by transaction type or currency.\n\nTotals are converted to the business's base currency.\n\nThe results can be filtered and are paginated. See the request body for the full list of filters.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Income grouped by the requested dimension',
    })
    .input(AnalyticsIncomeBreakdownSearchRequestSchema)
    .output(AnalyticsIncomeBreakdownResponseSchema),
  postAnalyticsCashflowSearch: oc
    .route({
      method: 'POST',
      path: '/analytics/cashflow/search',
      tags: ['Analytics'],
      summary: 'Search cashflow reports',
      description:
        'Get business cashflow over the requested period as income and spending time series, together with the period totals.\n\nThe results can be filtered by accounts.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Cashflow report for the requested period',
    })
    .input(AnalyticsCashflowSearchRequestSchema)
    .output(AnalyticsCashflowResponseSchema),
  postAnalyticsTotalWealthSearch: oc
    .route({
      method: 'POST',
      path: '/analytics/total-wealth/search',
      tags: ['Analytics'],
      summary: 'Search total wealth reports',
      description:
        'Get the total wealth of the business as a time series over the requested period.\n\nThe response always contains daily data points. Can be filtered by asset type.\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Total wealth report for the requested period',
    })
    .input(AnalyticsTotalWealthSearchRequestSchema)
    .output(AnalyticsTotalWealthSearchResponseSchema),
  postAnalyticsTotalWealthBreakdownSearch: oc
    .route({
      method: 'POST',
      path: '/analytics/total-wealth/breakdown/search',
      tags: ['Analytics'],
      summary: 'Search total wealth breakdown reports',
      description:
        'Get the total wealth of the business grouped by asset type (e.g. cash, savings deposits, savings money market funds, merchant, or crypto) or asset group (e.g. cash, treasury, or merchant).\n\n:::info\nThe Analytics endpoints are read-only.\nThe search requests are safe to retry and do not require an `Idempotency-Key`.\n:::\n\nFor more information, see the guide: [Analytics](https://developer.revolut.com/docs/guides/manage-accounts/analytics).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Analytics** | Analytics | Read | `analytics:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Total wealth grouped by the requested dimension',
    })
    .input(AnalyticsTotalWealthBreakdownSearchRequestSchema)
    .output(AnalyticsTotalWealthBreakdownResponseSchema),
  getCardInvitations: oc
    .route({
      method: 'GET',
      path: '/card-invitations',
      tags: ['Card invitations'],
      summary: 'Retrieve a list of card invitations',
      description:
        "Get the list of all card invitations in your organisation.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage card invitations](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card invitations | Read | `card-invitations:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'The list of card invitations for your business',
    })
    .input(
      v.object({
        created_before: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            'the date-time at which the request is made',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CardInvitationStateSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(v.array(CardInvitationsResponseSchema)),
  postCardInvitations: oc
    .route({
      method: 'POST',
      path: '/card-invitations',
      tags: ['Card invitations'],
      summary: 'Create a card invitation',
      description:
        "Create an invitation for a virtual [team member card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) for a new, not-yet-onboarded team member.\nWhen the team member completes onboarding before the invitation's expiry date, the invitation will automatically be claimed, and the card will then be issued for the team member immediately.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage card invitations](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card invitations | Write | `card-invitations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Successfully created card invitation',
    })
    .input(
      v.object({
        request_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description(
            'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card invitation.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\n:::\nFor more information, see the guides: [Manage card invitations - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations#idempotency).',
          ),
        ),
        expiry_period: v.pipe(
          v.optional(v.pipe(v.string(), v.regex(/^P\d+D$/)), 'P90D'),
          v.description(
            "The period after which the card invitation expires if it hasn't been claimed or cancelled. \nMust be specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) duration format.\nThe duration is counted from the card invitation creation.\n- **Minimum duration:** 1 day (`P1D`)\n- **Maximum duration:** 90 days (`P90D`)\n- **Default duration:** 90 days (`P90D`)",
          ),
          v.metadata({ examples: ['P3D'] }),
        ),
        holder_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            "The ID of the team member who will be assigned as the holder of the card after the invitation is claimed.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::",
          ),
        ),
        virtual: v.pipe(
          v.literal(true),
          v.description(
            'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create physical cards, use the [Revolut Business app](https://business.revolut.com).\n:::',
          ),
        ),
        label: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)), 'Virtual'),
          v.description(
            "The label for the card to be issued, displayed in the UI to help distinguish between cards.\nIf not specified, the default label will be set according to the card's type.\nFor card invitations created via API, it's always `Virtual`.",
          ),
        ),
        spending_limits: v.optional(
          v.pipe(
            SpendingLimitsSchemaSchema,
            v.description(
              'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
            ),
          ),
        ),
        spending_period: v.optional(
          v.pipe(
            SpendingPeriodSchemaSchema,
            v.description(
              "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
            ),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(BusinessMerchantCategorySchema),
            v.description(
              'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
            ),
          ),
        ),
        merchant_controls: v.optional(
          v.pipe(
            MerchantControlsSchemaSchema,
            v.description(
              'The merchant-level controls for card spending.\nThey let you block or allow the card to only transact with specific merchants.',
            ),
          ),
        ),
        mcc_controls: v.optional(
          v.pipe(
            MccControlsSchemaSchema,
            v.description(
              'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
            ),
          ),
        ),
        countries: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] })),
            ),
            v.description(
              'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
            ),
          ),
        ),
        accounts: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
            ),
          ),
        ),
      }),
    )
    .output(CardInvitationCreatedResponseSchema),
  getCardInvitationsCardInvitationId: oc
    .route({
      method: 'GET',
      path: '/card-invitations/{card_invitation_id}',
      tags: ['Card invitations'],
      summary: 'Retrieve card invitation details',
      description:
        "Get the details of a specific card invitation, based on its ID.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage card invitations](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card invitations | Read | `card-invitations:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Information about the card invitation',
    })
    .input(
      v.object({
        card_invitation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CardInvitationResponseSchema),
  patchCardInvitationsCardInvitationId: oc
    .route({
      method: 'PATCH',
      path: '/card-invitations/{card_invitation_id}',
      tags: ['Card invitations'],
      summary: 'Update card invitation settings',
      description:
        "Update settings for a specific card invitation, based on its ID.\nYou can update successfully created invitations that have not been claimed yet (`state=created`).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage card invitations](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card invitations | Write | `card-invitations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Information about the updated card invitation',
    })
    .input(
      v.object({
        card_invitation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        label: v.optional(
          v.pipe(
            v.optional(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
              "Default label according to card's type",
            ),
            v.description(
              "The label of the card.\n\nCards without labels are not allowed.\nIf set to `null`, the default label will be set according to the card's type.\n\n:::tip[Default labels]\nFor virtual cards, the default label is `Virtual`.\nFor physical cards, depending on the type, it can be, for example, `Standard` or `Metal`. \n\nAs these values depend on available card types, they are subject to change over time.\n:::",
            ),
          ),
        ),
        spending_limits: v.optional(SpendingLimitsSchemaSchema),
        spending_period: v.optional(
          v.pipe(
            SpendingPeriodSchemaSchema,
            v.description(
              "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card should become available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2026-03-31`, the card will become active on that day.\n- If you set the `end_date` to `2027-12-31`, the card will be active through that day, and will be locked/terminated starting on 1st Jan 2028.\n\n:::note\nYou can update the spending period settings in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, provide `spending_period` set to `null`.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
            ),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(BusinessMerchantCategorySchema),
            v.description(
              'The list of merchant categories to be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
            ),
          ),
        ),
        merchant_controls: v.optional(MerchantControlsSchemaSchema),
        mcc_controls: v.optional(
          v.pipe(
            v.nullable(MccControlsSchemaSchema),
            v.description(
              'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
            ),
          ),
        ),
        countries: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] })),
            ),
            v.description(
              'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
            ),
          ),
        ),
        accounts: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
            ),
          ),
        ),
      }),
    )
    .output(CardInvitationUpdatedResponseSchema),
  postCardInvitationsCardInvitationIdCancel: oc
    .route({
      method: 'POST',
      path: '/card-invitations/{cardInvitationId}/cancel',
      tags: ['Card invitations'],
      summary: 'Cancel a card invitation',
      description:
        "Cancel a specific card invitation, based on its ID.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nYou can cancel successfully created invitations that have not been claimed yet (`state=created`).\n\nOnce the card invitation is cancelled, it cannot be claimed or reactivated.\n\nA successful response does not get any content in return.\n\nFor more information, see the guides: [Manage card invitations](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-card-invitations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card invitations | Write | `card-invitations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Card invitation successfully cancelled',
    })
    .input(
      v.object({
        card_invitation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getCards: oc
    .route({
      method: 'GET',
      path: '/cards',
      tags: ['Cards'],
      summary: 'Retrieve a list of cards',
      description:
        "Get the list of all cards in your organisation.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\nTerminated cards are not included in the list.\nTo check the status of a specific terminated card, [retrieve it by its ID](https://developer.revolut.com/docs/api/business#get-card).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Read | `cards:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'List of cards of the business',
    })
    .input(
      v.object({
        created_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_before: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            'the date-time at which the request is made',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(CardsResponseSchema),
  postCards: oc
    .route({
      method: 'POST',
      path: '/cards',
      tags: ['Cards'],
      summary: 'Create a card',
      description:
        "Create a new [team member card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards), [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards), or [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).\n\nWhen using the API, you can create only virtual cards.\nTo create a physical card, use the [Revolut Business app](https://business.revolut.com).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Information about the created card',
    })
    .input(
      v.object({
        request_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description(
            'A unique ID of the request that you provide.\n\nThere is no strict requirement on the format of this ID, but we suggest using v4 UUIDs.\n\n:::warning\nThis ID is used to prevent duplicate card creation requests in case of a lost connection or client error, so make sure you use the same `request_id` for requests related to the same card.\nThe deduplication is limited to 24 hours counting from the first request using a given ID.\nFor more information, see the guides: [Manage cards - Idempotency](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#idempotency).\n:::',
          ),
        ),
        holder_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "The ID of the team member to assign as the holder of the card.\n\n:::tip\nTo retrieve a team member's ID, use the [`GET /team-members` operation](https://developer.revolut.com/docs/api/business#get-team-members).\n:::\n\nFor virtual cards (`virtual=true`), this field is optional.                    \nIf not provided, the type of the issued card depends on `contact_ids`:\n  - `contact_ids` provided → [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)\n  - `contact_ids` not specified → [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)",
            ),
          ),
        ),
        contact_ids: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.minLength(1),
              v.maxLength(5),
            ),
            v.description(
              'The list of [contacts](https://help.revolut.com/business/help/cards/more-on-cards/company-cards/) for the card.\nUp to 5 team members sharing the card, much like co-holders.\nCan be [edited](https://developer.revolut.com/docs/api/business#update-card-contacts).\n\nAllowed only for [company cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`virtual=true`, `holder_id` not specified).',
            ),
          ),
        ),
        product: v.optional(
          v.pipe(
            v.object({
              code: v.pipe(
                v.string(),
                v.description('The code of the card product.'),
                v.metadata({ examples: ['MBJ'] }),
              ),
            }),
            v.description(
              'The card product offered by the card provider for this card.\nIn other words, the program that the card is issued under.\n\nProvided only for virtual cards with no holder ID (`virtual=true`, and `holder_id` not specified):\n- **Required** for [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`contact_ids` not specified)\n- Optional for [company cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`contact_ids` specified)\n\nNot allowed for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (`holder_id` present).\n\n:::note\nThis property is only available to travel intermediaries using our travel solution.\nTo use it, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::',
            ),
          ),
        ),
        virtual: v.pipe(
          v.literal(true),
          v.description(
            'Specifies the type of the card. \nMust be set to `true`, as with the API, you can create only virtual cards.\n\n:::tip\nTo create a physical card, use the [Revolut Business app](https://business.revolut.com).\n:::',
          ),
        ),
        label: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(30)),
            v.description(
              'The label for the issued card, displayed in the UI to help distinguish between cards.\nIf not specified, no label will be added.',
            ),
          ),
        ),
        references: v.optional(
          v.pipe(
            CardReferencesSchema,
            v.description(
              'References for the card.\nUp to 5 name-value pairs assigned to the card for tracking.\n\n:::info\nEach time the card is used, the references are recorded in the [transaction details](https://developer.revolut.com/docs/api/business#get-transaction#response) (`card.references`), helping track transactions made with this card.\n:::\n\nThe names must be unique.\nThe references can be [amended](https://developer.revolut.com/docs/api/business#update-card-references) up to 10 times.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey are **not** supported for [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\n:::note\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions. \nExisting transaction are not affected.\n:::',
            ),
          ),
        ),
        spending_limits: v.optional(
          v.pipe(
            SpendingLimitsSchemaSchema,
            v.description(
              'All spending limits set for the card.\n\nYou can have at most 1 periodic (day/week/month/quarter/all-time) and 1 non-periodic (single transaction) limit at a time.\nIf you try to specify 2 periodic limits at a time, it will result in an error.',
            ),
          ),
        ),
        spending_period: v.optional(
          v.pipe(
            SpendingPeriodSchemaSchema,
            v.description(
              "The controls for the card's spending period.\n\nThey let you set the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe dates provided must be in the future.",
            ),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(BusinessMerchantCategorySchema),
            v.description(
              'The list of merchant categories to be available for card spending.\nIf not specified, all categories will be allowed.',
            ),
          ),
        ),
        merchant_controls: v.optional(
          v.pipe(
            MerchantControlsSchemaSchema,
            v.description(
              'The merchant-level controls for card spending.\n\nThey let you block or allow the card to only transact with specific merchants.',
            ),
          ),
        ),
        mcc_controls: v.optional(
          v.pipe(
            MccControlsSchemaSchema,
            v.description(
              'Restricts card spending to merchants with the specified [ISO 18245](https://en.wikipedia.org/wiki/ISO_18245) merchant category codes (MCCs).\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
            ),
          ),
        ),
        countries: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] })),
            ),
            v.description(
              'Restricts card use to specified countries, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
            ),
          ),
        ),
        accounts: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
            ),
          ),
        ),
      }),
    )
    .output(CardCreatedResponseSchema),
  getCardsCardId: oc
    .route({
      method: 'GET',
      path: '/cards/{card_id}',
      tags: ['Cards'],
      summary: 'Retrieve card details',
      description:
        "Get the details of a specific card, based on its ID.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Read | `cards:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Information about the card',
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CardResponseWithTerminatedSchema),
  deleteCardsCardId: oc
    .route({
      method: 'DELETE',
      path: '/cards/{card_id}',
      tags: ['Cards'],
      summary: 'Terminate a card',
      description:
        "Terminate a specific card, based on its ID.\n\nOnce the card is terminated, its state changes to `terminated`.\nTerminated cards are not returned when listing cards, but you can still retrieve a terminated card by its ID using the [`GET /cards/{card_id}` endpoint](https://developer.revolut.com/docs/api/business#get-card).\n\nA successful response does not get any content in return.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Card successfully terminated',
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchCardsCardId: oc
    .route({
      method: 'PATCH',
      path: '/cards/{card_id}',
      tags: ['Cards'],
      summary: 'Update card settings',
      description:
        "Update settings for a specific card, based on its ID.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription:
        "Information about the updated card\n\n:::note\nIf you modify the card's spending period in the request, the card's `state` returned in the response might not yet reflect those changes.\nThis is because these spending period locks are applied to the card asynchronously, which might result in a slight delay in the card's state update.\n\nTo re-check the state, [fetch the card's details](https://developer.revolut.com/docs/api/business#get-card).\n:::",
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        label: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.description('The label of the card.')),
        ),
        spending_limits: v.optional(SpendingLimitsSchemaSchema),
        spending_period: v.optional(
          v.pipe(
            SpendingPeriodSchemaSchema,
            v.description(
              "The controls for the card's spending period.\n\nThey let you set or modify the dates when the card becomes available or unavailable for spending, and define what happens after the end date.\n\nIf specified, you must provide at least one of these:\n- `start_date`\n- `end_date` together with `end_date_action`\n\nThe spending period dates must be in the future.\n\nThe dates are inclusive.\nThis means that:\n- If you set the `start_date` to `2025-12-31`, the card will become active on that day.\n- If you set the `end_date` to `2026-06-01`, the card will be active through that day, and will be locked/terminated starting on 2nd June 2026.\n\n:::note []\nIf you wish to unlock a card with a spending period starting in the future and make it available for spending right away, you can do it in a few ways, depending on your use case:\n- To remove the start date, but keep the end date settings, provide the current `spending_period` settings without the `start_date`.\n- To remove the start date when no end date is set, provide the `spending_period.start_date` set to `null`.\n- To remove **all** spending period settings, either provide `spending_period` set to `null`, or use the dedicated endpoint to [unlock](https://developer.revolut.com/docs/api/business#unlock-card) the card.\n\nIf you wish to erase a spending period end date, you can do this in a similar way, applying the steps to `spending_period.end_date` and `spending_period.end_date_action`.\n:::",
            ),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(BusinessMerchantCategorySchema),
            v.description(
              'The list of merchant categories that will be available for card spending.\nUse `null` to erase the value and reset to empty (all categories will be allowed).',
            ),
          ),
        ),
        merchant_controls: v.optional(MerchantControlsSchemaSchema),
        mcc_controls: v.optional(
          v.pipe(
            v.nullable(MccControlsSchemaSchema),
            v.description(
              'The MCC controls for card spending.\nSet to `null` to remove MCC controls.\n:::tip\nMCCs are 4-digit codes used by payment card networks to classify businesses by the type of goods or services they provide — for example, `5411` for grocery stores or `7011` for hotels.\n:::',
            ),
          ),
        ),
        countries: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), v.metadata({ examples: ['GB'] })),
            ),
            v.description(
              'The list of countries where the card can be used, provided as 2-letter [ISO 3166](https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes) codes.',
            ),
          ),
        ),
        accounts: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The list of accounts to link to the card.\nIf not specified, all accounts will be linked.\nTo retrieve account IDs, use the [`GET /accounts` operation](https://developer.revolut.com/docs/api/business#get-accounts).',
            ),
          ),
        ),
      }),
    )
    .output(CardResponseSchema),
  putCardsCardIdContacts: oc
    .route({
      method: 'PUT',
      path: '/cards/{card_id}/contacts',
      tags: ['Cards'],
      summary: 'Update card contacts',
      description:
        "Update the list of card contacts (`contact_ids`) for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nYou can only update cards with existing contacts.\nIf a card does not have any contacts assigned, this operation is not allowed.\n\nOn success, the updated list of contacts is returned.\n\n:::warning\nThis operation **overrides** the existing contacts.\nThis means that it removes the current list completely, and replaces it with the new one provided in this request.\n\nIf you want to add new contacts for the card instead of replacing the existing ones, make sure that you [fetch](https://developer.revolut.com/docs/api/business#get-card) the existing contacts first, and include them in your request.\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Updated list of contacts',
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CardContactsSchema),
  putCardsCardIdReferences: oc
    .route({
      method: 'PUT',
      path: '/cards/{card_id}/references',
      tags: ['Cards'],
      summary: 'Update card references',
      description:
        "Update the list of [references (`references`)](https://developer.revolut.com/docs/api/business#get-card#response) for a [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nReferences can be amended up to 10 times.\nReference names must be unique.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey can't be added to [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions.\nExisting transaction are not affected.\n\nOn success, the updated list of references is returned.\n\n:::warning\nThis operation **overrides** the existing references.\nThis means that it removes the current list completely, and replaces it with the new one provided in this request.\n\nIf you want to add references to the card instead of replacing the existing ones, make sure that you [fetch](https://developer.revolut.com/docs/api/business#get-card) the existing references first, and include them in your request.\n\nTo delete existing references without adding new ones, simply provide an empty list.\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription:
        'Updated list of references.             \nUp to 5 name-value pairs assigned to the card for tracking.',
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CardReferencesSchema),
  postCardsCardIdFreeze: oc
    .route({
      method: 'POST',
      path: '/cards/{card_id}/freeze',
      tags: ['Cards'],
      summary: 'Freeze a card',
      description:
        "Freeze a card to make it temporarily unavailable for spending.\nYou can only freeze a card that is in the state `active`.\n\nA successful freeze changes the card's state to `frozen`, and no content is returned in the response.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Card successfully frozen',
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postCardsCardIdUnfreeze: oc
    .route({
      method: 'POST',
      path: '/cards/{card_id}/unfreeze',
      tags: ['Cards'],
      summary: 'Unfreeze a card',
      description:
        "Unfreeze a card to re-enable spending for that card.\nYou can only unfreeze a card that is in the state `frozen`.\n\nA successful unfreeze changes the card's state back to `active`, and no content is returned in the response.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Card successfully unfrozen',
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postCardsCardIdLock: oc
    .route({
      method: 'POST',
      path: '/cards/{card_id}/lock',
      tags: ['Cards'],
      summary: 'Lock a card',
      description:
        "Apply an admin lock to a card to make it temporarily unavailable for spending.\n\nA successful lock changes the card's state to `locked`, and no content is returned in the response.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Card successfully locked',
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postCardsCardIdUnlock: oc
    .route({
      method: 'POST',
      path: '/cards/{card_id}/unlock',
      tags: ['Cards'],
      summary: 'Unlock a card',
      description:
        "Unlock a card locked with an admin lock or spending period settings to make it available for spending again.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\n:::warning\nIf a card has a `spending_period` set and is locked due to being outside of that period, unlocking the card removes this spending period completely, including the end date.\n\nIf you want to unlock such a card but keep its spending period end date:\n1. [Fetch](https://developer.revolut.com/docs/api/business#get-card) the card's details.\n2. Save the `spending_period.end_date` and `spending_period.end_date_action` settings.\n3. [Unlock](https://developer.revolut.com/docs/api/business#unlock-card) the card.\n4. [Update](https://developer.revolut.com/docs/api/business#update-card) the card's `spending_period` by re-adding the saved settings.\n\n:::tip\nIf both start and end dates for the spending period are provided, and the card is locked due to those dates, to unlock such a card, [update](https://developer.revolut.com/docs/api/business#update-card) its `spending_period` settings instead.\n:::\n\nA successful unlock changes the card's state to `active`, and no content is returned in the response.\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Card successfully unlocked',
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getCardsCardIdSensitiveDetails: oc
    .route({
      method: 'GET',
      path: '/cards/{card_id}/sensitive-details',
      tags: ['Cards'],
      summary: 'Retrieve sensitive card details',
      description:
        "Get sensitive details of a specific card, based on its ID.\n\nRequires the `READ_SENSITIVE_CARD_DATA` token scope. For more information, see the **Authorization** section.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card sensitive details | Read | `card-sensitive-details:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Sensitive details of the card',
    })
    .input(
      v.object({
        card_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.object({
        pan: v.pipe(v.string(), v.description('The PAN (Primary Account Number) of the card.')),
        cvv: v.pipe(v.string(), v.description('The CVV (Card Verification Value) of the card.')),
        expiry: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{2}\/[0-9]{4}$/)),
          v.description('The card expiration date.'),
        ),
      }),
    ),
  getCounterparties: oc
    .route({
      method: 'GET',
      path: '/counterparties',
      tags: ['Counterparties'],
      summary: 'Retrieve a list of counterparties',
      description:
        'Get all the counterparties that you have created, or use the query parameters to filter the results. \n\nThe counterparties are sorted by the `created_at` date in reverse chronological order.\n\nThe returned counterparties are **paginated**. \nThe maximum number of counterparties returned per page is specified by the `limit` parameter.\nTo get to the next page, make a new request and use the `created_at` date of the last counterparty returned in the previous response.\n\nFor more information, see the guides: [Retrieve counterparties](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/retrieve-counterparties).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'List of your counterparties',
    })
    .input(
      v.object({
        name: v.optional(v.string()),
        account_no: v.optional(v.string()),
        sort_code: v.optional(v.string()),
        iban: v.optional(v.string()),
        bic: v.optional(v.string()),
        created_before: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            'the date-time at which the request is made',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(CounterpartiesSchema),
  postCounterparty: oc
    .route({
      method: 'POST',
      path: '/counterparty',
      tags: ['Counterparties'],
      summary: 'Create a counterparty',
      description:
        "Create a new counterparty to transact with.\n\n### Revtags in Sandbox\n\nIn the Sandbox environment, you cannot add real people and businesses as Revolut counterparties.\nTo help you simulate adding counterparties using Revtag, we created some test accounts of profile type `personal` that you can use.\n\n<details id='test-accounts-for-sandbox'>\n  <summary> \n  <b>Test accounts for Sandbox</b>\n  </summary>\n\n  To add a counterparty via Revtag, use one of these pairs for the `name` and `revtag` fields respectively:\n  - `Test User 1` & `john1pvki`\n  - `Test User 2` & `john2pvki`\n  -    ...\n  - `Test User 9` & `john9pvki`\n\n</details>\n\n### Address field recommendations\n\nSome payment rails may have stricter requirements regarding the `address` field – for example, by also requiring the `region` field.  \nThis is why we recommend that you use **all** available address fields (including `street_line1`, `region` and `city`) when creating a counterparty.\n\nThis significantly reduces the risk of any disruption to payments made via the API.\n\n### Multiple counterparties with the same details\n\nYou cannot create multiple counterparties with the same Revtag.\nThis restriction does not apply to other details. \nFor example:\n- **Revtag**: If you've already added `johnsmith` as a Revolut counterparty, you can't add another counterparty with the `johnsmith` Revtag.\n  If you try to do so, you'll get an error.\n- **Other details**: If you've added John Smith as an individual UK counterparty using GBP with `sort_code=54-01-05` and `account_no=12345678`, you can still use the same details to create another counterparty.\n\n### Counterparty name\n\nWhen creating a counterparty, ensure that you use the correct field to define the counterparty's name.\n\n<table>\n  <thead>\n    <tr>\n      <th rowSpan=\"2\"> Counterparty type</th>\n      <th colSpan=\"2\">Name field to use when added with:</th>\n    </tr>\n    <tr>\n      <th>Revtag</th>\n      <th>Other details</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th>Individual</th>\n      <td><code>name</code> (string)</td>\n      <td><code>individual_name</code> (<b>object</b> with string subfields for first and last name)</td>\n    </tr>\n    <tr>\n      <th>Company</th>\n      <td><code>name</code> (string)</td>\n      <td><code>company_name</code> (string)</td>\n    </tr>\n  </tbody>\n</table>\n\n---\n\nFor more information, see the guides: [Create a counterparty](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Added counterparty',
    })
    .input(CreateCounterpartyRequestSchema)
    .output(CounterpartySchema),
  getCounterpartiesCountries: oc
    .route({
      method: 'GET',
      path: '/counterparties/countries',
      tags: ['Counterparties'],
      summary: 'Check supported countries and currencies',
      description:
        'Retrieve all supported bank countries and their available currencies for counterparty creation.\n\n:::note [Note]\nThis feature is not available in Sandbox.\n:::\n\nUse this endpoint to discover which country and currency combinations are supported before checking field requirements with the [Check counterparty field requirements endpoint](https://developer.revolut.com/docs/api/business#get-counterparty-requirements).\n\nFor more details, see the guide: **Check supported counterparty countries and currencies** section in [Create a counterparty](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty#check-supported-counterparty-countries-and-currencies).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The list of supported bank countries and their available currencies',
    })
    .output(CounterpartyCountriesResponseSchema),
  getCounterpartiesFields: oc
    .route({
      method: 'GET',
      path: '/counterparties/fields',
      tags: ['Counterparties'],
      summary: 'Check counterparty field requirements',
      description:
        "Retrieve the list of conditionally required or applicable fields for creating a counterparty together with their constraints.\n\n:::note [Note]\nThis feature is not available in Sandbox.\n:::\n\nWhen creating a counterparty via the [Create a counterparty endpoint](https://developer.revolut.com/docs/api/business#add-counterparty), certain fields (such as `first_name`, `last_name`, `company_name`, `tax_id`, `route`, or `account_type`) become required depending on the counterparty's bank country, currency, and profile type.\nThis read-only endpoint allows you to discover these contextual fields dynamically, along with their validation rules and available options.\n\nOnly the fields relevant to the specific context are returned.\nThe input parameters (`country`, `currency`, and `recipient_type`) are intentionally excluded from the response.\n\nFor more details, see the guide: **Check counterparty field requirements** section in [Create a counterparty](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/create-a-counterparty#check-counterparty-field-requirements).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription:
        'The applicable and conditionally required fields for creating the counterparty',
    })
    .input(
      v.object({
        country: BankCountryCodeSchema,
        currency: CurrencySchema,
        recipient_type: v.picklist(['personal', 'business']),
        route: v.optional(v.string()),
      }),
    )
    .output(CounterpartyRequirementsResponseSchema),
  getCounterpartyCounterpartyId: oc
    .route({
      method: 'GET',
      path: '/counterparty/{counterparty_id}',
      tags: ['Counterparties'],
      summary: 'Retrieve a counterparty',
      description:
        'Get the information about a specific counterparty by ID.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Read | `counterparties:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The information about a specific counterparty',
    })
    .input(
      v.object({
        counterparty_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CounterpartySchema),
  deleteCounterpartyCounterpartyId: oc
    .route({
      method: 'DELETE',
      path: '/counterparty/{counterparty_id}',
      tags: ['Counterparties'],
      summary: 'Delete a counterparty',
      description:
        'Delete a counterparty with the given ID. When a counterparty is deleted, you cannot make any payments to the counterparty.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'The counterparty deleted',
    })
    .input(
      v.object({
        counterparty_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodId: oc
    .route({
      method: 'PATCH',
      path: '/counterparties/{counterparty_id}/payment-methods/{payment_method_id}',
      tags: ['Counterparties'],
      summary: "Update a counterparty's payment method",
      description:
        "Update the **address** of a counterparty's payment method.\n\n:::tip [What is a payment method?]\nA payment method is an individual account or card linked to a counterparty. When you [retrieve a counterparty](https://developer.revolut.com/docs/api/business#get-counterparty), the response includes an `accounts` array and a `cards` array — each entry in these arrays is a payment method with its own `id`.\n:::\n\nAs only bank account payment methods have an address, you can use this endpoint to update the address of a counterparty's bank account.\n\nTo get the `payment_method_id` for the bank account, [retrieve the counterparty](https://developer.revolut.com/docs/api/business#get-counterparty) and use the `id` from the `accounts` array in the response.\n\nYou must provide the full address object — all required address fields must be present in the request.\nOmitted optional fields will retain their existing values.\n\nFor more information, see the guide: [Update a counterparty's payment method](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/update-counterparty-payment-method).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'The address was updated',
    })
    .input(
      v.object({
        counterparty_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_method_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        address: UpdateCounterpartyPaymentMethodAddressSchema,
      }),
    ),
  getRate: oc
    .route({
      method: 'GET',
      path: '/rate',
      tags: ['Foreign exchange'],
      summary: 'Get an exchange rate',
      description:
        'Get the sell exchange rate between two currencies.\n\nYou can check the [currencies supported in Production](https://help.revolut.com/business/help/receiving-payments/currency-exchanges/which-currencies-can-i-exchange-and-keep-in-my-account/) in the Revolut Help Centre.\nSome of these currencies might not be available in Sandbox.\n\nFor more information, see the guides: [Exchange money](https://developer.revolut.com/docs/guides/manage-accounts/exchange-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Foreign exchange** | Exchange | Read | `exchange:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The exchange rate information',
    })
    .input(
      v.object({
        from: CurrencySchema,
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        to: CurrencySchema,
      }),
    )
    .output(ExchangeRateResponseSchema),
  postExchange: oc
    .route({
      method: 'POST',
      path: '/exchange',
      tags: ['Foreign exchange'],
      summary: 'Exchange money',
      description:
        'Exchange money using one of these methods: \n\n- **Sell currency**: You know the amount of currency to sell. \n  For example, you want to exchange 135.5 USD to some EUR. \n\n  Specify the amount in the `from` object.\n- **Buy currency**: You know the amount of currency to buy. \n  For example, you want to exchange some USD to 200 EUR. \n\n  Specify the amount in the `to` object.\n\n:::note\nYou must specify the `amount` field only once, either in the `from` object or in the `to` object.\n:::\n\nYou can check the [currencies supported in Production](https://help.revolut.com/business/help/receiving-payments/currency-exchanges/which-currencies-can-i-exchange-and-keep-in-my-account/) in the Revolut Help Centre.\nSome of these currencies might not be available in Sandbox.\n\nFor more information, see the guides: [Exchange money](https://developer.revolut.com/docs/guides/manage-accounts/exchange-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Foreign exchange** | Exchange | Write | `exchange:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Exchange operation details',
    })
    .input(ExchangeRequestSchema)
    .output(ExchangeResponseSchema),
  getExchangeReasons: oc
    .route({
      method: 'GET',
      path: '/exchange-reasons',
      tags: ['Foreign exchange', 'Transfers'],
      summary: 'Get exchange reasons',
      description:
        'Depending on the country and the amount of funds to be exchanged, you might be required to provide an exchange reason. \nWith this endpoint, you can retrieve all exchange reasons available to your business account.\n\nAfter you retrieve the results, use the appropriate reason code in the `exchange_reason_code` field when [exchanging money](https://developer.revolut.com/docs/api/business#exchange-money) or [making a payment](https://developer.revolut.com/docs/api/business#create-payment) that involves foreign currency exchange.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Foreign exchange** | Exchange reasons | Read | `exchange-reasons:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'List of exchange reasons',
    })
    .output(ExchangeReasonsSchema),
  getExpenses: oc
    .route({
      method: 'GET',
      path: '/expenses',
      tags: ['Expenses'],
      summary: 'Retrieve a list of expenses',
      description:
        "Get all your expenses, or use the query parameters to filter the results.\n\nThe expenses are sorted by the `expense_date` value in reverse chronological order, and they're **paginated**.\nThe maximum number of expenses returned per page is specified by the `count` parameter.\nTo get the next page of results, make a new request and use the `expense_date` value from the last item of the previous page as the value for the `to` parameter.\n\nThe data enriched by the user, for example, VAT and cost centre, is returned under `splits[].tax_rate` and `splits[].labels`, respectively.\n\n:::note\n- The API returns a maximum of 500 expenses per request.\n- This feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'List of expenses',
    })
    .input(
      v.object({
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        state: v.optional(
          v.picklist([
            'missing_info',
            'awaiting_review',
            'reverted',
            'pending_reimbursement',
            'refund_requested',
            'refunded',
            'approved',
            'rejected',
          ]),
        ),
        transaction_type: v.optional(
          v.picklist([
            'atm',
            'card_payment',
            'fee',
            'transfer',
            'external',
            'mileage_reimbursement',
            'rev_payment',
          ]),
        ),
      }),
    )
    .output(ExpensesSchema),
  getExpensesExpenseId: oc
    .route({
      method: 'GET',
      path: '/expenses/{expense_id}',
      tags: ['Expenses'],
      summary: 'Retrieve an expense',
      description:
        'Get the information about a specific expense by ID.\n\nThe data enriched by the user, for example, VAT and cost centre, is returned under `splits[].tax_rate` and `splits[].labels`, respectively.\n\n:::note\nThis feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Expense',
    })
    .input(
      v.object({
        expense_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ExpenseSchema),
  getExpensesExpenseIdReceiptsReceiptIdContent: oc
    .route({
      method: 'GET',
      path: '/expenses/{expense_id}/receipts/{receipt_id}/content',
      tags: ['Expenses'],
      summary: 'Retrieve a receipt related to an expense',
      description:
        "Get the receipt related to an expense by providing the receipt's ID.\n\n:::note\nThis feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'Receipt content. The exact format depends on the receipt.',
    })
    .input(
      v.object({
        expense_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        receipt_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getLabelGroups: oc
    .route({
      method: 'GET',
      path: '/label-groups',
      tags: ['Accounting', 'Labels'],
      summary: 'Retrieve a list of label groups',
      description:
        "Get available label groups based on the provided query criteria.\n\nThe label groups are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Read | `labels:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'List of label groups',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ examples: [10], default: 100 }),
          ),
        ),
        page_token: v.optional(PageTokenSchema),
      }),
    )
    .output(
      v.object({
        next_page_token: v.optional(PageTokenSchema),
        label_groups: v.pipe(
          v.array(LabelGroupResponseSchema),
          v.description('List of label groups.'),
        ),
      }),
    ),
  postLabelGroups: oc
    .route({
      method: 'POST',
      path: '/label-groups',
      tags: ['Accounting', 'Labels'],
      summary: 'Create a new label group',
      description:
        'Add a new group of labels that can be applied to your financial records, such as expenses.\n\n:::note\n- This operation is not supported for [externally managed label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n- You can have up to 5 label groups at a time per business.\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 201,
      successDescription:
        'Resource created\n\nOn successful creation, the response returns only the ID of the new resource, even if the resource has more properties.\nTo get all details, use the returned resource ID with a GET request.',
    })
    .input(CreateLabelGroupRequestSchema)
    .output(ResourceCreatedResponseSchema),
  getLabelGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/label-groups/{group_id}',
      tags: ['Accounting', 'Labels'],
      summary: 'Retrieve label group details',
      description:
        'Get the details of a specific label group based on the label group ID.\n\nThe details include the label group name, as well as when the label group was added to your settings, and when it was last updated.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Read | `labels:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Label group details',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        ),
      }),
    )
    .output(LabelGroupResponseSchema),
  deleteLabelGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/label-groups/{group_id}',
      tags: ['Accounting', 'Labels'],
      summary: 'Delete a label group',
      description:
        "Delete a specific label group, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nOnce the label group is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to apply labels from the group to new financial records (e.g. expenses). \n- Existing records that have not been completed and that contain labels from this group will be marked as invalid, and you'll need to update them to use different labels.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Label group deleted',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        ),
      }),
    ),
  patchLabelGroupsGroupId: oc
    .route({
      method: 'PATCH',
      path: '/label-groups/{group_id}',
      tags: ['Accounting', 'Labels'],
      summary: 'Update label group settings',
      description:
        'Update the name for a specific label group, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Label group updated',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The new name for the label group.'),
        ),
      }),
    ),
  getLabelGroupsGroupIdLabels: oc
    .route({
      method: 'GET',
      path: '/label-groups/{group_id}/labels',
      tags: ['Accounting', 'Labels'],
      summary: 'Retrieve a list of labels from a label group',
      description:
        "Get labels from a specific label group based on the provided query criteria.\n\n:::note\nThe API returns a maximum of 500 labels per request. \nThe default page size is 100.\n:::\n\nThe labels are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\nThe page size, that is, the maximum number of labels returned per page is specified by the `limit` parameter. \n- If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`.        \n  To get the next page of results, make a new request using that `next_page_token` value in `page_token`.\n- If the number of results is smaller than the page size, `next_page_token` is not returned.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Read | `labels:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'List of labels',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ examples: [10], default: 100 }),
          ),
        ),
        page_token: v.optional(PageTokenSchema),
      }),
    )
    .output(
      v.object({
        next_page_token: v.optional(PageTokenSchema),
        labels: v.pipe(
          v.array(LabelResponseSchema),
          v.description('List of labels in the specified group'),
        ),
      }),
    ),
  postLabelGroupsGroupIdLabels: oc
    .route({
      method: 'POST',
      path: '/label-groups/{group_id}/labels',
      tags: ['Accounting', 'Labels'],
      summary: 'Create a new label',
      description:
        'Add a new label to a label group. \n\n:::note\nThis operation is not supported for [externally managed labels](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nThe labels are used for accounting and can be applied to your financial records, such as expenses.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 201,
      successDescription:
        'Resource created\n\nOn successful creation, the response returns only the ID of the new resource, even if the resource has more properties.\nTo get all details, use the returned resource ID with a GET request.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name for the new label.'),
        ),
      }),
    )
    .output(ResourceCreatedResponseSchema),
  deleteLabelGroupsGroupIdLabelsLabelId: oc
    .route({
      method: 'DELETE',
      path: '/label-groups/{group_id}/labels/{label_id}',
      tags: ['Accounting', 'Labels'],
      summary: 'Delete a label',
      description:
        "Delete a specific label, based on the IDs of the label and its label group.\n\n:::note\nThis operation is not supported for [externally managed labels](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups#externally-managed-settings).\n:::\n\nOnce the label is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to apply it to new financial records (e.g. expenses). \n- Existing records with this label that have not been completed will be marked as invalid, and you'll need to update them to use a different label.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Label deleted',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        ),
        label_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'] }),
        ),
      }),
    ),
  patchLabelGroupsGroupIdLabelsLabelId: oc
    .route({
      method: 'PATCH',
      path: '/label-groups/{group_id}/labels/{label_id}',
      tags: ['Accounting', 'Labels'],
      summary: 'Update a label',
      description:
        'Update the name for a specific label, based on the IDs of the label and its label group.\n\n:::note\nThis operation is not supported for [externally managed labels]/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups(#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage labels and label groups](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-labels-and-label-groups).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Labels | Write | `labels:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Label updated',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        ),
        label_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['33279b4f-97ac-4a6f-8932-c6a3b0974060'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The new name for the label.'),
        ),
      }),
    ),
  getPaymentDrafts: oc
    .route({
      method: 'GET',
      path: '/payment-drafts',
      tags: ['Payment drafts'],
      summary: 'Retrieve a list of payment drafts',
      description:
        "Get the list of payment drafts that haven't been [sent for processing](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing).\n\nBy default, only payment drafts created with the API (including [Draft payment](https://developer.revolut.com/docs/api/open-banking#tag-draft-payment) endpoints) are returned. To retrieve drafts from other sources, use the `source` parameter.\n\nThe response lists the drafts with their details, such as the number of payments included in the draft, but not the payment details.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Read | `payment-drafts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'List of payment drafts',
    })
    .input(v.object({ source: v.optional(v.picklist(['api', 'integration', 'email', 'all'])) }))
    .output(PaymentDraftsResponseSchema),
  postPaymentDrafts: oc
    .route({
      method: 'POST',
      path: '/payment-drafts',
      tags: ['Payment drafts'],
      summary: 'Create a payment draft',
      description:
        "Create a payment draft.\n\nWhen you create a payment draft, it stays a draft until you [send it for processing as payment](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing) in the [Revolut Business app](https://business.revolut.com/).\n\nUntil then, you can [delete](https://developer.revolut.com/docs/api/business#delete-payment-draft) the draft if you no longer wish to proceed with it.\n\n:::note\nIf you or the payment you're making is subject to an [approval process](https://help.revolut.com/business/help/managing-my-business/users-and-employees/how-can-i-set-payment-approval-rules/), when you send the draft for processing, the payment goes into the `Pending review` state.\nBefore it can be processed, the business owner, administrator, or another team member designated as an approver must approve it in the Revolut Business app.\n:::\n\nFor more information on use cases and other details, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 201,
      successDescription: 'The ID of the payment draft that was created',
    })
    .input(CreatePaymentDraftRequestSchema)
    .output(CreatePaymentDraftResponseSchema),
  getPaymentDraftsPaymentDraftId: oc
    .route({
      method: 'GET',
      path: '/payment-drafts/{payment_draft_id}',
      tags: ['Payment drafts'],
      summary: 'Retrieve a payment draft',
      description:
        'Get the information about a specific payment draft by ID.\n\nReturns drafts created with the API or via the [Revolut Business app](https://business.revolut.com/).\n\nThe response lists the details of the payment(s) included in the draft, as well as the draft details.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Read | `payment-drafts:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The information about a specific payment draft',
    })
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PaymentDraftResponseSchema),
  deletePaymentDraftsPaymentDraftId: oc
    .route({
      method: 'DELETE',
      path: '/payment-drafts/{payment_draft_id}',
      tags: ['Payment drafts'],
      summary: 'Delete a payment draft',
      description:
        "Delete a payment draft with the given ID.\n\nYou can delete a payment draft only if it hasn't been [sent for processing](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#send-drafts-for-processing).\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'The payment draft was successfully deleted',
    })
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchPaymentDraftsPaymentDraftId: oc
    .route({
      method: 'PATCH',
      path: '/payment-drafts/{payment_draft_id}',
      tags: ['Payment drafts'],
      summary: 'Update a payment draft',
      description:
        'Update the metadata of a payment draft (`title` and/or `schedule_for`).\n\n:::note\n- You can update drafts created with the API or via the Revolut Business app.\n- The `schedule_for` date must be in the future.\n:::\n\nAll fields are optional — omitting a field leaves it unchanged.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'The payment draft was successfully updated',
    })
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        title: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            v.description('The title of the payment draft. To clear the title, provide `null`.'),
          ),
        ),
        schedule_for: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
            ),
          ),
        ),
      }),
    ),
  postPaymentDraftsPaymentDraftIdPayments: oc
    .route({
      method: 'POST',
      path: '/payment-drafts/{payment_draft_id}/payments',
      tags: ['Payment drafts'],
      summary: 'Add a payment to a payment draft',
      description:
        'Add a new payment to an existing payment draft.\n\n:::note\nYou can add payments to drafts created with the API or via the Revolut Business app.\n:::\n\nThe payment uses the same shape as the payments in the [create payment draft](#create-payment-draft) request.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 201,
      successDescription: 'The ID of the payment that was added to the draft',
    })
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
          ),
        ),
        receiver: PaymentReceiverSchema,
        amount: v.pipe(
          v.pipe(v.number(), v.gtValue(0)),
          v.description('The amount of the payment.'),
        ),
        currency: CurrencySchema,
        reference: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
          ),
        ),
        charge_bearer: v.optional(
          v.pipe(
            v.picklist(['shared', 'debtor']),
            v.description(
              'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
            ),
          ),
        ),
        transfer_reason_code: v.optional(TransferReasonCodeSchema),
      }),
    )
    .output(CreatePaymentDraftPaymentResponseSchema),
  deletePaymentDraftsPaymentDraftIdPaymentsPaymentId: oc
    .route({
      method: 'DELETE',
      path: '/payment-drafts/{payment_draft_id}/payments/{payment_id}',
      tags: ['Payment drafts'],
      summary: 'Delete a payment from a payment draft',
      description:
        'Delete a single payment from a payment draft. Other payments in the draft are unaffected.\n\n:::note\nYou can delete payments from drafts created with the API or via the Revolut Business app.\n:::\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'The payment was successfully removed from the draft',
    })
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchPaymentDraftsPaymentDraftIdPaymentsPaymentId: oc
    .route({
      method: 'PATCH',
      path: '/payment-drafts/{payment_draft_id}/payments/{payment_id}',
      tags: ['Payment drafts'],
      summary: 'Update a payment in a payment draft',
      description:
        'Update the fields of a single payment within a payment draft.\n\n:::note\nYou can update payments in drafts created with the API or via the Revolut Business app.\n:::\n\nAll fields are optional — omit what should not change. Other payments in the draft are unaffected.\n\nFor more information, see the guides: [Payment drafts](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payment drafts | Write | `payment-drafts:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'The payment was successfully updated',
    })
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        receiver: v.optional(PaymentReceiverSchema),
        amount: v.optional(
          v.pipe(v.pipe(v.number(), v.gtValue(0)), v.description('The amount of the payment.')),
        ),
        currency: v.optional(CurrencySchema),
        reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
            ),
          ),
        ),
        charge_bearer: v.optional(
          v.pipe(
            v.nullable(v.picklist(['shared', 'debtor'])),
            v.description(
              'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
            ),
          ),
        ),
        transfer_reason_code: v.optional(TransferReasonCodeSchema),
      }),
    ),
  getPayoutLinks: oc
    .route({
      method: 'GET',
      path: '/payout-links',
      tags: ['Payout links'],
      summary: 'Retrieve a list of payout links',
      description:
        'Get all the links that you have created, or use the query parameters to filter the results.\n\nThe links are sorted by the `created_at` date in reverse chronological order.\n\nThe returned links are **paginated**. \nThe maximum number of payout links returned per page is specified by the `limit` parameter.\nTo get to the next page, make a new request and use the `created_at` date of the last payout link returned in the previous response.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::        \n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Read | `payout-links:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'List of your payout links',
    })
    .input(
      v.object({
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PayoutLinkStateSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        created_before: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            'the date-time at which the request is made',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(PayoutLinksSchema),
  postPayoutLinks: oc
    .route({
      method: 'POST',
      path: '/payout-links',
      tags: ['Payout links'],
      summary: 'Create a payout link',
      description:
        "Create a payout link to send money even when you don't have the full banking details of the counterparty.  \nAfter you have created the link, send it to the recipient so that they can claim the payment.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::\n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Write | `payout-links:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 201,
      successDescription: 'Created payout link details',
    })
    .input(CreatePayoutLinkRequestSchema)
    .output(PayoutLinkInitialPropsSchema),
  getPayoutLinksPayoutLinkId: oc
    .route({
      method: 'GET',
      path: '/payout-links/{payout_link_id}',
      tags: ['Payout links'],
      summary: 'Retrieve a payout link',
      description:
        'Get the information about a specific link by its ID.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::\n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Read | `payout-links:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The information about a specific link',
    })
    .input(
      v.object({
        payout_link_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PayoutLinkSchema),
  postPayoutLinksPayoutLinkIdCancel: oc
    .route({
      method: 'POST',
      path: '/payout-links/{payout_link_id}/cancel',
      tags: ['Payout links'],
      summary: 'Cancel a payout link',
      description:
        "Cancel a payout link. You can only cancel a link that hasn't been claimed yet. \nA successful request does not get any content in response.\n\n:::note\nThis feature is available in the UK, the EEA, AU, and SG.\n:::\n\nFor more information, see the guides: [Send money via payout link](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payout-links).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payout links | Write | `payout-links:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Payout link has been cancelled',
    })
    .input(
      v.object({
        payout_link_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postSandboxTransactionsIdAction: oc
    .route({
      method: 'POST',
      path: '/sandbox/transactions/{id}/{action}',
      tags: ['Simulations'],
      summary: 'Simulate a transfer state update (Sandbox only)',
      description:
        'Simulate a transfer state change in the Sandbox environment. \n\nFor example, after you make a transfer in Sandbox, you can change its state to `completed`. The resulting state is final and cannot be changed.\n\nFor more information, see the guides: [Test your flows with simulations (Sandbox only)](https://developer.revolut.com/docs/guides/manage-accounts/api-usage-and-testing/test-flows-with-simulations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Sandbox simulations** | Simulations | Write | `simulations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Information about the updated transfer state',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        action: v.pipe(
          v.picklist(['complete', 'revert', 'decline', 'fail']),
          v.description(
            'Indicates the transaction state update. Possible values:\n- `complete` - Transaction is successfully processed.\n- `revert` - Transaction is reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `decline` - Transaction is declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `fail` - Transaction fails during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the transfer whose state was updated.'),
        ),
        state: v.pipe(
          v.picklist(['completed', 'reverted', 'declined', 'failed']),
          v.description(
            'Indicates the simulated transaction state. Possible values:\n- `completed` - Transaction was successfully processed.\n- `reverted` - Transaction was reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `declined` - Transaction was declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `failed` - Transaction failed during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
          ),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time the transfer was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
          ),
        ),
        completed_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the transfer was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
            ),
          ),
        ),
      }),
    ),
  postSandboxTopup: oc
    .route({
      method: 'POST',
      path: '/sandbox/topup',
      tags: ['Simulations'],
      summary: 'Simulate an account top-up (Sandbox only)',
      description:
        'Simulate a top-up of your account in the Sandbox environment. \n\nThis is useful during testing, when you run out of money in your test account and need to add more.\n\nFor more information, see the guides: [Test your flows with simulations (Sandbox only)](https://developer.revolut.com/docs/guides/manage-accounts/api-usage-and-testing/test-flows-with-simulations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Sandbox simulations** | Simulations | Write | `simulations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Information about the top-up state',
    })
    .input(
      v.object({
        account_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the account that you want to top up.'),
        ),
        amount: v.pipe(
          v.pipe(v.number(), v.maxValue(10000)),
          v.description('The amount with which you want to top up the account.'),
        ),
        currency: v.pipe(
          CurrencySchema,
          v.description('The currency of the account that you want to top up.'),
        ),
        reference: v.pipe(
          v.optional(v.string(), 'Test Top-up'),
          v.description('A short description for your top up.'),
        ),
        state: v.pipe(
          v.optional(v.picklist(['pending', 'completed', 'reverted', 'failed']), 'completed'),
          v.description('The state to which you want to set the top-up transaction.'),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the account that was topped up.'),
        ),
        state: v.pipe(
          v.picklist(['pending', 'completed', 'reverted', 'failed']),
          v.description('The state of the top-up transaction.'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time the transaction was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
          ),
        ),
        completed_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the transaction was completed in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
            ),
          ),
        ),
      }),
    ),
  getTaxRates: oc
    .route({
      method: 'GET',
      path: '/tax-rates',
      tags: ['Accounting', 'Tax rates'],
      summary: 'Retrieve a list of tax rates',
      description:
        "Get available tax rates based on the provided query criteria.\n\n:::note\nThe API returns a maximum of 500 tax rates per request. \nThe default page size is 100.\n:::\n\nThe tax rates are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\nThe page size, that is, the maximum number of tax rates returned per page is specified by the `limit` parameter. \n- If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`.        \n  To get the next page of results, make a new request using that `next_page_token` value in `page_token`.\n- If the number of results is smaller than the page size, `next_page_token` is not returned.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Read | `tax-rates:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'List of tax rates',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ examples: [10], default: 100 }),
          ),
        ),
        page_token: v.optional(PageTokenSchema),
      }),
    )
    .output(
      v.object({
        next_page_token: v.optional(PageTokenSchema),
        tax_rates: v.array(TaxRateResponseSchema),
      }),
    ),
  postTaxRates: oc
    .route({
      method: 'POST',
      path: '/tax-rates',
      tags: ['Accounting', 'Tax rates'],
      summary: 'Create a new tax rate',
      description:
        'Add a new tax rate to the list of tax rates that can be applied to your financial records, such as expenses.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 201,
      successDescription:
        'Resource created\n\nOn successful creation, the response returns only the ID of the new resource, even if the resource has more properties.\nTo get all details, use the returned resource ID with a GET request.',
    })
    .input(CreateTaxRateRequestSchema)
    .output(ResourceCreatedResponseSchema),
  getTaxRatesTaxRateId: oc
    .route({
      method: 'GET',
      path: '/tax-rates/{tax_rate_id}',
      tags: ['Accounting', 'Tax rates'],
      summary: 'Retrieve tax rate details',
      description:
        'Get the details of a specific tax rate based on the tax rate ID.\n\nThe details include the tax rate name and percentage, as well as when the tax rate was added to your settings, and when it was last updated.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Read | `tax-rates:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Tax rate details',
    })
    .input(
      v.object({
        tax_rate_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        ),
      }),
    )
    .output(TaxRateResponseSchema),
  deleteTaxRatesTaxRateId: oc
    .route({
      method: 'DELETE',
      path: '/tax-rates/{tax_rate_id}',
      tags: ['Accounting', 'Tax rates'],
      summary: 'Delete a tax rate',
      description:
        "Delete a specific tax rate, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nOnce the tax rate is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to apply it to new financial records (e.g. expenses). \n- Existing records with this tax rate that have not been completed will be marked as invalid, and you'll need to update them to use a different tax rate.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successStatus: 204,
      successDescription: 'Tax rate deleted',
    })
    .input(
      v.object({
        tax_rate_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        ),
      }),
    ),
  patchTaxRatesTaxRateId: oc
    .route({
      method: 'PATCH',
      path: '/tax-rates/{tax_rate_id}',
      tags: ['Accounting', 'Tax rates'],
      summary: 'Update tax rate settings',
      description:
        'Update settings for a specific tax rate, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage tax rates](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-tax-rates).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Tax rates | Write | `tax-rates:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Tax rate updated',
    })
    .input(
      v.object({
        tax_rate_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['09ad1ad3-a1c0-4c09-b8f8-24b439e72690'] }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
            v.description('The new name for the tax rate.'),
          ),
        ),
      }),
    ),
  getTeamMembers: oc
    .route({
      method: 'GET',
      path: '/team-members',
      tags: ['Teams'],
      summary: 'Retrieve a list of team members',
      description:
        'Get information about all the team members of your business.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Information about team members of the business',
    })
    .input(
      v.object({
        created_before: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            'the date-time at which the request is made',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(v.array(TeamMemberSchema)),
  postTeamMembers: oc
    .route({
      method: 'POST',
      path: '/team-members',
      tags: ['Teams'],
      summary: 'Invite a new member to your business',
      description:
        'Invite a new member to your business account.\n\nWhen you invite a new team member to your business account, an invitation is sent to their email address that you provided in this request.\nTo join your business account, the new team member has to accept this invitation.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 201,
      successDescription: 'Information about the new member',
    })
    .input(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address of the invited member.'),
        ),
        role_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address of the invited member.'),
        ),
        id: v.pipe(v.string(), v.description('The ID of the invited member.')),
        role_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
          ),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the member was created.'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the member was last updated.'),
        ),
      }),
    ),
  getTeamMembersTeamMemberId: oc
    .route({
      method: 'GET',
      path: '/team-members/{team_member_id}',
      tags: ['Teams'],
      summary: 'Retrieve a team member',
      description:
        'Get information about a specific team member by their ID.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Team member details',
    })
    .input(
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    )
    .output(TeamMemberSchema),
  deleteTeamMembersTeamMemberId: oc
    .route({
      method: 'DELETE',
      path: '/team-members/{team_member_id}',
      tags: ['Teams'],
      summary: 'Delete a team member',
      description:
        'Delete a specific member of your team.\n\n:::note\nThis action does not delete the person’s Revolut Business user account – it only removes them from your team.\nThey will lose access to your Revolut Business account and team but can still log in to Revolut Business.\nTheir user account will remain linked to any other teams and accounts it’s associated with.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Team member was deleted',
    })
    .input(
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
  putTeamMembersTeamMemberIdDepartment: oc
    .route({
      method: 'PUT',
      path: '/team-members/{team_member_id}/department',
      tags: ['Teams'],
      summary: 'Assign a department to a team member',
      description:
        'Assign a department to a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members) and [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Department was assigned to the team member.',
    })
    .input(
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
        department_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the department to assign to the team member.'),
        ),
      }),
    ),
  deleteTeamMembersTeamMemberIdDepartment: oc
    .route({
      method: 'DELETE',
      path: '/team-members/{team_member_id}/department',
      tags: ['Teams'],
      summary: 'Remove department from a team member',
      description:
        'Remove the department assignment from a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Department was unassigned from the team member.',
    })
    .input(
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
  putTeamMembersTeamMemberIdManager: oc
    .route({
      method: 'PUT',
      path: '/team-members/{team_member_id}/manager',
      tags: ['Teams'],
      summary: 'Assign a manager to a team member',
      description:
        'Assign a manager to a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Manager was assigned to the team member.',
    })
    .input(
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
        manager_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the manager to assign to the team member.'),
        ),
      }),
    ),
  deleteTeamMembersTeamMemberIdManager: oc
    .route({
      method: 'DELETE',
      path: '/team-members/{team_member_id}/manager',
      tags: ['Teams'],
      summary: 'Remove manager from a team member',
      description:
        'Remove the manager assignment from a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Manager was unassigned from the team member.',
    })
    .input(
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
  putTeamMembersTeamMemberIdRole: oc
    .route({
      method: 'PUT',
      path: '/team-members/{team_member_id}/role',
      tags: ['Teams'],
      summary: "Update a team member's role",
      description:
        'Update the role assigned to a specific team member.\n\n:::note\nYou cannot modify the business owner or assign the owner role to another team member.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Role was updated.',
    })
    .input(
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
        role_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description(
            'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
          ),
        ),
      }),
    ),
  postTeamMembersTeamMemberIdSuspend: oc
    .route({
      method: 'POST',
      path: '/team-members/{team_member_id}/suspend',
      tags: ['Teams'],
      summary: 'Suspend a team member',
      description:
        'Suspend a specific team member, preventing them from accessing the business.\n\nTo restore access, use the [Unsuspend a team member](#unsuspend-team-member) operation.\n\n:::note\nYou cannot suspend the business owner.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Team member was suspended.',
    })
    .input(
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
  postTeamMembersTeamMemberIdUnsuspend: oc
    .route({
      method: 'POST',
      path: '/team-members/{team_member_id}/unsuspend',
      tags: ['Teams'],
      summary: 'Unsuspend a team member',
      description:
        'Unsuspend a [suspended](#suspend-team-member) team member, restoring their access to the business.\n\n:::note\nYou cannot unsuspend the business owner (the owner cannot be suspended).\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Team member was unsuspended.',
    })
    .input(
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
  getRoles: oc
    .route({
      method: 'GET',
      path: '/roles',
      tags: ['Teams'],
      summary: 'Retrieve team roles',
      description:
        'Get the list of roles for your business.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Information about roles of the business',
    })
    .input(
      v.object({
        created_before: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            'the date-time at which the request is made',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(v.array(RoleSchema)),
  getDepartments: oc
    .route({
      method: 'GET',
      path: '/departments',
      tags: ['Teams'],
      summary: 'Retrieve a list of departments',
      description:
        'Get a paginated list of all departments in your business.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Read | `departments:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'A paginated list of departments.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page_token: v.optional(PageTokenSchema),
      }),
    )
    .output(
      v.object({
        departments: v.array(DepartmentSchema),
        next_page_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Token to fetch the next page.\n\nOmitted when there are no more results.',
            ),
          ),
        ),
      }),
    ),
  postDepartments: oc
    .route({
      method: 'POST',
      path: '/departments',
      tags: ['Teams'],
      summary: 'Create a department',
      description:
        'Create a new department in your business.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 201,
      successDescription: 'Department created.',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the department.'),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the created department.'),
        ),
      }),
    ),
  getDepartmentsDepartmentId: oc
    .route({
      method: 'GET',
      path: '/departments/{department_id}',
      tags: ['Teams'],
      summary: 'Retrieve a department',
      description:
        'Get details of a specific department by its ID.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Read | `departments:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'Information about the department.',
    })
    .input(
      v.object({
        department_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
        ),
      }),
    )
    .output(DepartmentSchema),
  deleteDepartmentsDepartmentId: oc
    .route({
      method: 'DELETE',
      path: '/departments/{department_id}',
      tags: ['Teams'],
      summary: 'Delete a department',
      description:
        'Delete a specific department from your business.\n\n:::note\nDeleting a department does not delete the team members assigned to it.\nThe department assignment is simply removed from the team members.\n:::\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Department was deleted.',
    })
    .input(
      v.object({
        department_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
        ),
      }),
    ),
  patchDepartmentsDepartmentId: oc
    .route({
      method: 'PATCH',
      path: '/departments/{department_id}',
      tags: ['Teams'],
      summary: 'Update a department',
      description:
        'Update the name of a specific department.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'Department was updated.',
    })
    .input(
      v.object({
        department_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The new name for the department.'),
        ),
      }),
    ),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'Retrieve a list of transactions',
      description:
        "Retrieve the historical transactions based on the provided query criteria.\n\nThe transactions are sorted by the `created_at` date in reverse chronological order, and they're **paginated**. \nThe maximum number of transactions returned per page is specified by the `count` parameter. \nTo get the next page of results, make a new request and use the `created_at` date from the last item of the previous page as the value for the `to` parameter.\n\n:::note\nThe API returns a maximum of 1,000 transactions per request.\n:::\n\nFor more details, see the guides: [Retrieve transactions](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Transactions | Read | `transactions:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'List of historical transactions retrieved',
    })
    .input(
      v.object({
        from: v.optional(v.string()),
        to: v.optional(v.optional(v.string(), 'the date-time at which the request is made')),
        account: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        type: v.optional(TransactionTypeSchema),
        request_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['invoice00912345'] }))),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['created', 'pending', 'completed', 'declined', 'failed', 'reverted']),
            ),
          ),
        ),
      }),
    )
    .output(TransactionsSchema),
  getTransactionId: oc
    .route({
      method: 'GET',
      path: '/transaction/{id}',
      tags: ['Transactions'],
      summary: 'Retrieve a transaction',
      description:
        "Retrieve the details of a specific transaction by the transaction's ID.\nThe details can include, for example, cardholder details for card payments.\n\n:::tip [Retrieve by request_id instead]\nAlternatively, you can retrieve a transaction by the **request ID** that was provided for this transaction at the time of its creation, for example, when you [created a payment](https://developer.revolut.com/docs/api/business#create-payment).\n\nTo do that, use the `GET /transactions` endpoint to [retrieve a list of transactions](https://developer.revolut.com/docs/api/business#get-transactions) and provide the `request_id` and appropriate `from`/`to` values as filters.\n:::\n\nFor more details, see the guides: [Retrieve transactions](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-transactions).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounts** | Transactions | Read | `transactions:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'The information about a specific transaction',
    })
    .input(v.object({ id: v.string(), id_type: v.optional(v.literal('request_id')) }))
    .output(TransactionSchema),
  postPay: oc
    .route({
      method: 'POST',
      path: '/pay',
      tags: ['Transfers'],
      summary: 'Create a transfer to another account or card',
      description:
        'Make a payment to a counterparty. You can choose either a bank transfer or a card transfer. The resulting transaction has the type `transfer`.\n\nIf you make the payment to another Revolut account, either business or personal, the transaction is executed instantly.\n\nIf the counterparty has multiple payment methods available, for example, 2 accounts, or 1 account and 1 card, you **must specify the account or card** to which you want to transfer the money (`receiver.account_id` or `receiver.card_id` respectively).\n\nFor more details, see the guides: [Send money via bank transfer](https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers) and [Card transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payments | Write | `payments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The information about the created transfer',
    })
    .input(TransactionPaymentRequestSchema)
    .output(TransferResponseSchema),
  postPayIndicativeQuote: oc
    .route({
      method: 'POST',
      path: '/pay/indicative-quote',
      tags: ['Transfers'],
      summary: 'Get an indicative quote for a transfer',
      description:
        'Get a non-binding estimate of fees, the exchange rate, and the expected delivery time for a potential [transfer](https://developer.revolut.com/docs/api/business#create-payment).\nNo money is moved and no resource is created.\n\nThe request mirrors the [`/pay` endpoint](https://developer.revolut.com/docs/api/business#create-payment) that is used to initiate a transfer, but it excludes irrelevant fields that do not affect pricing or delivery time, such as the request ID or reference.\n\nIf the counterparty has multiple payment methods available, for example, 2 accounts, or 1 account and 1 card, you **must specify the account or card** to which you want to transfer the money (`receiver.account_id` or `receiver.card_id` respectively).\nNote that in a single request, you can specify either an account or a card, but not both.\n\n:::note[Sandbox behaviour]\nIn Sandbox, this feature is only available for testing.\nWhile **incomplete** or **invalid requests** will return production-like error responses, **complete and valid requests** in Sandbox do not return real values and `estimated_arrival` will always return `instant`.\n:::\n\nFor more details, see the guides: **Check costs and delivery time before paying** section in [Bank transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers#check-costs-and-delivery-time-before-paying) or [Card transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers#check-costs-and-delivery-time-before-paying).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payments | Write | `payments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The expected processing attributes for the potential transfer',
    })
    .input(IndicativeQuoteRequestSchema)
    .output(IndicativeQuoteResponseSchema),
  postPayFields: oc
    .route({
      method: 'POST',
      path: '/pay/fields',
      tags: ['Transfers'],
      summary: 'Check transfer field requirements',
      description:
        'Retrieve the list of conditionally required or applicable fields for a specific transfer destination together with their constraints.\n\n:::note [Note]\nThis feature is not available in Sandbox.\n:::\n\nWhen creating a payment via the [`/pay` endpoint](https://developer.revolut.com/docs/api/business#create-payment), certain fields (such as `transfer_reason_code`, `charge_bearer`, or `exchange_reason_code`) become required or applicable depending on the source account, destination corridor, and business profile.\nThis read-only endpoint allows you to discover these contextual fields dynamically, along with their validation rules and available options.\n\n:::tip\nA **destination corridor** is a specific combination of bank country and currency representing a supported payment destination (e.g. GBP to GB, USD to US).\n:::\n\nOnly the fields relevant to the specific context are returned.\nUniversally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response.\n\nFor more details, see the guides: **Check transfer field requirements** section in [Bank transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers#check-transfer-field-requirements) or [Card transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers#check-transfer-field-requirements).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payments | Write | `payments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription:
        'The applicable and conditionally required fields for the specified transfer destination',
    })
    .input(PaymentRequirementsRequestSchema)
    .output(PaymentRequirementsResponseSchema),
  postTransfer: oc
    .route({
      method: 'POST',
      path: '/transfer',
      tags: ['Transfers'],
      summary: 'Move money between your accounts',
      description:
        'Move money between the Revolut accounts of the business in the same currency.\n\nThe resulting transaction has the type `transfer`.\n\nFor more information, see the guides: [Send money](https://developer.revolut.com/docs/guides/manage-accounts/transfers/send-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Transfers | Write | `transfers:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The information about the transfer created',
    })
    .input(TransferRequestSchema)
    .output(TransferResponseSchema),
  getTransferReasons: oc
    .route({
      method: 'GET',
      path: '/transfer-reasons',
      tags: ['Transfers', 'Payout links'],
      summary: 'Get transfer reasons',
      description:
        'In order to initiate a transfer in certain currencies and countries, you must provide a transfer reason. \nWith this endpoint you can retrieve all transfer reasons available to your business account per country and currency.\n\nAfter you retrieve the results, use the appropriate reason code in the `transfer_reason_code` field when [making a transfer to a counterparty](https://developer.revolut.com/docs/api/business#create-payment) or [creating a payout link](https://developer.revolut.com/docs/api/business#create-payout-link).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Transfer reasons | Read | `transfer-reasons:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'List of transfer reasons',
    })
    .output(TransferReasonsSchema),
  getWebhook: oc
    .route({
      method: 'GET',
      path: '/webhook',
      tags: ['Webhooks (v1) (deprecated)'],
      summary: 'Retrieve a webhook',
      description:
        'Get your webhook URL.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Read | `webhooks:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      deprecated: true,
      successDescription: 'The existing webhook',
    })
    .output(WebhookV1Schema),
  postWebhook: oc
    .route({
      method: 'POST',
      path: '/webhook',
      tags: ['Webhooks (v1) (deprecated)'],
      summary: 'Set a webhook',
      description:
        'Set up a webhook URL so that event notifications are pushed to the specified URL. Only HTTPS URLs are supported.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      deprecated: true,
      successStatus: 204,
      successDescription: 'The webhook has been set up',
    })
    .input(WebhookV1Schema),
  deleteWebhook: oc.route({
    method: 'DELETE',
    path: '/webhook',
    tags: ['Webhooks (v1) (deprecated)'],
    summary: 'Delete a webhook',
    description:
      'Delete a webhook so that events are not sent to the specified URL any more.\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    deprecated: true,
    successStatus: 204,
    successDescription: 'The webhook has been deleted',
  }),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Webhooks (v2)'],
      summary: 'Retrieve a list of webhooks',
      description:
        'Get the list of all your existing webhooks and their details.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#retrieve-a-list-of-webhooks).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Read | `webhooks:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The list of all your existing webhooks',
    })
    .output(WebhooksSchema),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks (v2)'],
      summary: 'Create a new webhook',
      description:
        'Create a new webhook to receive event notifications to the specified URL. Provide a list of event types that you want to subscribe to and a URL for the webhook.\nOnly HTTPS URLs are supported.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#create-a-webhook).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 201,
      successDescription: 'The successfully created webhook',
    })
    .input(CreateWebhookRequestSchema)
    .output(WebhookV2Schema),
  getWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks (v2)'],
      summary: 'Retrieve a webhook',
      description:
        'Get the information about a specific webhook by ID.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#retrieve-a-specific-webhook).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Read | `webhooks:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The information about the webhook',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WebhookV2Schema),
  deleteWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks (v2)'],
      summary: 'Delete a webhook',
      description:
        'Delete a specific webhook.\n\nA successful response does not get any content in return.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#delete-a-webhook).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successStatus: 204,
      successDescription: 'The webhook has been deleted',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchWebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks (v2)'],
      summary: 'Update a webhook',
      description:
        "Update an existing webhook. Change the URL to which event notifications are sent or the list of event types to be notified about.\n\nYou must specify at least one of these two. The fields that you don't specify are not updated.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#update-a-webhook).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      successDescription: 'The successfully updated webhook',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        url: v.optional(UrlSchema),
        events: v.optional(
          v.pipe(
            v.array(WebhookEventTypeSchema),
            v.description('A list of event types to subscribe to.'),
          ),
        ),
      }),
    )
    .output(WebhookV2BasicSchema),
  postWebhooksWebhookIdRotateSigningSecret: oc
    .route({
      method: 'POST',
      path: '/webhooks/{webhook_id}/rotate-signing-secret',
      tags: ['Webhooks (v2)'],
      summary: 'Rotate a webhook signing secret',
      description:
        'Rotate a signing secret for a specific webhook.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#rotate-a-webhook-signing-secret).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Write | `webhooks:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The details of the webhook for which you rotated the signing secret',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        expiration_period: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                ),
              ),
              'P0D',
            ),
            v.description(
              'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
            ),
            v.metadata({ examples: ['PT5H30M'] }),
          ),
        ),
      }),
    )
    .output(WebhookV2Schema),
  getWebhooksWebhookIdFailedEvents: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}/failed-events',
      tags: ['Webhooks (v2)'],
      summary: 'Retrieve a list of failed webhook events',
      description:
        'Get the list of all your failed webhook events, or use the query parameters to filter the results.\n\nThe events are sorted by the `created_at` date in reverse chronological order.\n\nThe returned failed events are **paginated**. \nThe maximum number of events returned per page is specified by the `limit` parameter.\nTo get to the next page, make a new request and use the `created_at` date of the last event returned in the previous response.\n\nFor more information, see the guides: [About webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/about-webhooks) and [Manage webhooks](https://developer.revolut.com/docs/guides/manage-accounts/webhooks/manage-webhooks#retrieve-a-list-of-failed-webhook-events).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Webhooks** | Webhooks | Read | `webhooks:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      successDescription: 'The list of all your existing failed webhook events',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        created_before: v.optional(
          v.optional(v.string(), 'the date-time at which the request is made'),
        ),
      }),
    )
    .output(WebhookEventsSchema),
}
