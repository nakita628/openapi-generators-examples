import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountCurrencySchema,
  AddressSchema,
  AmountNullableSchema,
  AmountSchema,
  BalanceReportGroupingSchema,
  BalanceTokenSchema,
  BillingAddressSchema,
  BusinessAccountTokenSchema,
  BusinessAccountTransactionTokenSchema,
  BusinessAccountTransferTokenSchema,
  CancelUrlSchema,
  CaptureStatusSchema,
  CaptureTokenSchema,
  ChargebackTokenSchema,
  ClientLinkRequestSchema,
  ConnectBalanceTransferTokenSchema,
  ConnectRouteTokenSchema,
  CreateDraftTransferRequestSchema,
  CreateReportRequestSchema,
  CreatedAtSchema,
  CreditDebitIndicatorSchema,
  CurrenciesSchema,
  CustomerTokenSchema,
  DescriptionSchema,
  DisputeDefenseTokenSchema,
  DisputeEmbedSchema,
  DisputeSortResponseDueBeforeSchema,
  DisputeSortUpdatedAtSchema,
  DisputeStatusSchema,
  DisputeTokenSchema,
  DraftTransferStatusSchema,
  DraftTransferTokenSchema,
  DueDateSchema,
  EntityBalanceTransferSchema,
  EntityCustomerSchema,
  EvidenceTypeSchema,
  FilePurposeSchema,
  FileTokenSchema,
  InvoiceTokenSchema,
  IssuerSchema,
  LineCategoriesSchema,
  Locale2Schema,
  LocaleSchema,
  MandateScopesSchema,
  MandateTokenSchema,
  MetadataSchema,
  MethodIdSchema,
  MethodIdWithIssuerSchema,
  MethodIncludeWalletsParameterSchema,
  MethodRequestSchema,
  MethodResourceParameterSchema,
  ModeSchema,
  OauthGrantTypeSchema,
  OauthTestmodeCreateSchema,
  OauthTestmodeSchema,
  OauthTokenTypeHintSchema,
  OnboardingVatRegulationSchema,
  OrganizationTokenSchema,
  PaymentAddressSchema,
  PaymentLineItemSchema,
  PaymentLinkMethodsSchema,
  PaymentLinkSequenceTypeSchema,
  PaymentLinkTokenSchema,
  PaymentTokenSchema,
  PayoutRequestSchema,
  PermissionTokenSchema,
  ProfileIdSchema,
  ProfileRequestSchema,
  ProfileTokenSchema,
  RedirectUrlSchema,
  RefundTokenSchema,
  ReportTokenSchema,
  ResolutionTypeSchema,
  RestrictPaymentMethodsToCountrySchema,
  RouteDestinationTypeSchema,
  SalesInvoiceRequestSchema,
  SalesInvoiceTokenSchema,
  SequenceTypeSchema,
  SessionRequestSchema,
  SessionTokenSchema,
  SettlementTokenSchema,
  ShipmentTokenSchema,
  ShippingAddressSchema,
  SortingSchema,
  SubscriptionMethodSchema,
  SubscriptionStatusSchema,
  SubscriptionTokenSchema,
  TerminalPairingCodeTokenSchema,
  TerminalTokenSchema,
  TestmodeCreateSchema,
  TestmodePatchSchema,
  TestmodeSchema,
  TransferRequestSchema,
  UnmatchedCreditTransferTokenSchema,
  UrlNullableSchema,
  UrlSchema,
  VerificationOfPayeeRequestSchema,
  WebhookEventTokenSchema,
  WebhookEventTypesSchema,
  WebhookTokenSchema,
  WebhookUrlSchema,
} from './components'

export const contract = {
  postOauth2Tokens: oc
    .route({
      method: 'POST',
      path: '/oauth2/tokens',
      tags: ['OAuth API'],
      summary: 'Generate tokens',
      description:
        "Exchange the authorization code you received from the [Authorize endpoint](oauth-authorize) for an 'access token'\nAPI credential, with which you can communicate with the Mollie API on behalf of the consenting merchant.\n\nThis endpoint can only be accessed using **OAuth client credentials**.",
      successDescription: 'The newly generated access token and refresh token.',
    })
    .input(
      v.object({
        grant_type: v.pipe(
          OauthGrantTypeSchema,
          v.description(
            'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
          ),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
            ),
            v.metadata({ examples: ['auth_...'] }),
          ),
        ),
        refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
            ),
            v.metadata({ examples: ['refresh_...'] }),
          ),
        ),
        redirect_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
            ),
            v.metadata({ examples: ['https://example.com/redirect'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          access_token: v.pipe(
            v.string(),
            v.description(
              "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
            ),
            v.metadata({ examples: ['access_...'] }),
          ),
          refresh_token: v.pipe(
            v.string(),
            v.description(
              'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
            ),
            v.metadata({ examples: ['refresh_...'] }),
          ),
          expires_in: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
            ),
            v.metadata({ examples: [3600] }),
          ),
          token_type: v.pipe(
            v.string(),
            v.description(
              'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
            ),
            v.metadata({ examples: ['bearer'] }),
          ),
          scope: v.pipe(
            v.string(),
            v.description(
              'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
            ),
            v.metadata({ examples: ['payments.read'] }),
          ),
        }),
      ),
    ),
  deleteOauth2Tokens: oc
    .route({
      method: 'DELETE',
      path: '/oauth2/tokens',
      tags: ['OAuth API'],
      summary: 'Revoke tokens',
      description:
        'Revoke an access token or refresh token. Once revoked, the token can no longer be used.\n\nRevoking a refresh token revokes all access tokens that were created using the same authorization.\n\nThis endpoint can only be accessed using **OAuth client credentials**.',
      successStatus: 204,
      successDescription: 'An empty response.',
    })
    .input(
      v.object({
        token_type_hint: v.pipe(
          OauthTokenTypeHintSchema,
          v.description('The type of token you want to revoke.'),
        ),
        token: v.pipe(
          v.string(),
          v.description('The token you want to revoke.'),
          v.metadata({ examples: ['access_...'] }),
        ),
      }),
    ),
  getV2Balances: oc
    .route({
      method: 'GET',
      path: '/v2/balances',
      tags: ['Balances API'],
      summary: 'List balances',
      description:
        "Retrieve a list of the organization's balances, including the primary balance.\n\nThe results are paginated.",
      successDescription:
        'A list of balance objects. For a complete reference of the balance\nobject, refer to the [Get balance endpoint](get-balance) documentation.',
    })
    .input(
      v.object({
        currency: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['EUR'] }))),
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2BalancesBalanceId: oc
    .route({
      method: 'GET',
      path: '/v2/balances/{balanceId}',
      tags: ['Balances API'],
      summary: 'Get balance',
      description:
        'When processing payments with Mollie, we put all pending funds — usually\nminus Mollie fees — on a balance. Once you have linked a bank account to your Mollie account, we can pay out your\nbalance towards this bank account.\n\nWith the Balances API you can retrieve your current balance. The response\nincludes two amounts:\n\n* The *pending amount*. These are payments that have been marked as `paid`,\nbut are not yet available on your balance.\n* The *available amount*. This is the amount that you can get paid out to\nyour bank account, or use for refunds.\n\nWith instant payment methods like iDEAL, payments are moved to the available\nbalance instantly. With slower payment methods, like credit card for example, it can take a few days before the\nfunds are available on your balance. These funds will be shown under the *pending amount* in the meanwhile.',
      successDescription: 'The balance object.',
    })
    .input(
      v.object({
        balanceId: BalanceTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2BalancesPrimary: oc.route({
    method: 'GET',
    path: '/v2/balances/primary',
    tags: ['Balances API'],
    summary: 'Get primary balance',
    description:
      "Retrieve the primary balance. This is the balance of your account's primary\ncurrency, where all payments are settled to by default.\n\nThis endpoint is a convenient alias of the [Get balance](get-balance)\nendpoint.",
    successDescription: 'The primary balance object.',
  }),
  getV2BalancesBalanceIdReport: oc
    .route({
      method: 'GET',
      path: '/v2/balances/{balanceId}/report',
      tags: ['Balances API'],
      summary: 'Get balance report',
      description:
        "Retrieve a summarized report for all transactions on a given balance within a given timeframe.\n\nThe API also provides a detailed report on all 'prepayments' for Mollie fees that were deducted from your balance\nduring the reported period, ahead of your Mollie invoice.\n\nThe alias `primary` can be used instead of the balance ID to refer to the\norganization's primary balance.",
      successDescription: 'The balance report object.',
    })
    .input(
      v.object({
        balanceId: BalanceTokenSchema,
        from: v.pipe(v.string(), v.metadata({ examples: ['2024-01-01'] })),
        until: v.pipe(v.string(), v.metadata({ examples: ['2024-02-01'] })),
        grouping: v.optional(BalanceReportGroupingSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2BalancesBalanceIdTransactions: oc
    .route({
      method: 'GET',
      path: '/v2/balances/{balanceId}/transactions',
      tags: ['Balances API'],
      summary: 'List balance transactions',
      description:
        "Retrieve a list of all balance transactions. Transactions include for\nexample payments, refunds, chargebacks, and settlements.\n\nFor an aggregated report of these balance transactions, refer to the [Get\nbalance report](get-balance-report) endpoint.\n\nThe alias `primary` can be used instead of the balance ID to refer to the\norganization's primary balance.\n\nThe results are paginated.",
      successDescription: 'A list of balance transaction objects.',
    })
    .input(
      v.object({
        balanceId: BalanceTokenSchema,
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2Reports: oc
    .route({
      method: 'POST',
      path: '/v2/reports',
      tags: ['Reports API'],
      summary: 'Create report',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change. To\n> join the beta program, reach out to [partners@mollie.com](mailto:partners@mollie.com).\n\nCreate a report. Mollie generates it in the background, so you get a `pending` status back right away.\n\nPoll [Get report](get-report) to check on progress, and grab a download link once it's ready.\n\nCreating a report with the exact same parameters while one is already pending or completed doesn't create\na new one. You get the existing report back instead, whatever status it currently has.",
      successStatus: 202,
      successDescription:
        "The report was accepted. Returns `pending` for a new report, or the existing report's status when\ndeduplicated.",
    })
    .input(CreateReportRequestSchema),
  getV2ReportsReportId: oc
    .route({
      method: 'GET',
      path: '/v2/reports/{reportId}',
      tags: ['Reports API'],
      summary: 'Get report',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change. To\n> join the beta program, reach out to [partners@mollie.com](mailto:partners@mollie.com).\n\nRetrieve a single report by its ID. Poll this to check on a report you created, and to grab a download\nlink once it's ready.\n\nThe download link is pre-signed and freshly generated on every call, and expires 15 minutes after you get\nit. If it expires before you download the file, just call this endpoint again for a new one. Expiry of\nthe link doesn't affect the report itself.",
      successDescription: 'The report object.',
    })
    .input(v.object({ reportId: ReportTokenSchema })),
  getV2Settlements: oc
    .route({
      method: 'GET',
      path: '/v2/settlements',
      tags: ['Settlements API'],
      summary: 'List settlements',
      description: 'Retrieve a list of all your settlements.\n\nThe results are paginated.',
      successDescription:
        'A list of settlement objects. For a complete reference of the settlement\nobject, refer to the [Get settlement endpoint](get-settlement) documentation.',
    })
    .input(
      v.object({
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        balanceId: v.optional(v.nullable(BalanceTokenSchema)),
        year: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2025'] }))),
        month: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1'] }))),
        currencies: v.optional(
          v.pipe(v.nullable(CurrenciesSchema), v.metadata({ examples: ['EUR', 'EUR,GBP'] })),
        ),
      }),
    ),
  getV2SettlementsSettlementId: oc
    .route({
      method: 'GET',
      path: '/v2/settlements/{settlementId}',
      tags: ['Settlements API'],
      summary: 'Get settlement',
      description:
        'Retrieve a single settlement by its ID.\n\nTo lookup settlements by their bank reference, replace the ID in the URL by\na reference. For example: `1234567.2404.03`.\n\nA settlement represents a transfer of your balance funds to your external bank account.\n\nSettlements will typically include a report that details what balance transactions have taken place between this\nsettlement and the previous one.\n\nFor more accurate bookkeeping, refer to the [balance report](get-balance-report) endpoint or the\n[balance transactions](list-balance-transactions) endpoint.',
      successDescription: 'The settlement object.',
    })
    .input(v.object({ settlementId: SettlementTokenSchema })),
  getV2SettlementsOpen: oc.route({
    method: 'GET',
    path: '/v2/settlements/open',
    tags: ['Settlements API'],
    summary: 'Get open settlement',
    description:
      "Retrieve the details of the open balance of the organization. This will return a settlement object representing your\norganization's balance.\n\nFor a complete reference of the settlement object, refer to the [Get settlement endpoint](get-settlement)\ndocumentation.\n\nFor more accurate bookkeeping, refer to the [balance report](get-balance-report) endpoint or the\n[balance transactions](list-balance-transactions) endpoint.",
    successDescription:
      'A settlement object describing your current balance. For a complete reference of the settlement object, refer to\nthe [Get settlement](get-settlement) endpoint documentation.',
  }),
  getV2SettlementsNext: oc.route({
    method: 'GET',
    path: '/v2/settlements/next',
    tags: ['Settlements API'],
    summary: 'Get next settlement',
    description:
      'Retrieve the details of the current settlement, that has not yet been paid out.\n\nFor a complete reference of the settlement object, refer to the [Get settlement endpoint](get-settlement)\ndocumentation.\n\nFor more accurate bookkeeping, refer to the [balance report](get-balance-report) endpoint or the\n[balance transactions](list-balance-transactions) endpoint.',
    successDescription:
      'The next settlement object. For a complete reference of the settlement object, refer to the\n[Get settlement](get-settlement) endpoint documentation.',
  }),
  getV2SettlementsSettlementIdPayments: oc
    .route({
      method: 'GET',
      path: '/v2/settlements/{settlementId}/payments',
      tags: ['Settlements API'],
      summary: 'List settlement payments',
      description:
        'Retrieve all payments included in the given settlement.\n\nThe response is in the same format as the response of the [List payments endpoint](list-payments).\n\nFor capture-based payment methods such as Klarna, the payments are not listed here. Refer to the\n[List captures endpoint](list-captures) endpoint instead.',
      successDescription: 'A list of payment objects.',
    })
    .input(
      v.object({
        settlementId: SettlementTokenSchema,
        from: v.optional(PaymentTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        profileId: v.optional(ProfileTokenSchema),
      }),
    ),
  getV2SettlementsSettlementIdCaptures: oc
    .route({
      method: 'GET',
      path: '/v2/settlements/{settlementId}/captures',
      tags: ['Settlements API'],
      summary: 'List settlement captures',
      description:
        'Retrieve all captures included in the given settlement.\n\nThe response is in the same format as the response of the [List captures endpoint](list-captures).',
      successDescription: 'A list of capture objects.',
    })
    .input(
      v.object({
        settlementId: SettlementTokenSchema,
        from: v.optional(CaptureTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
      }),
    ),
  getV2SettlementsSettlementIdRefunds: oc
    .route({
      method: 'GET',
      path: '/v2/settlements/{settlementId}/refunds',
      tags: ['Settlements API'],
      summary: 'List settlement refunds',
      description:
        "Retrieve all refunds 'deducted' from the given settlement.\n\nThe response is in the same format as the response of the [List refunds endpoint](list-refunds).",
      successDescription: 'A list of refund objects.',
    })
    .input(
      v.object({
        settlementId: SettlementTokenSchema,
        from: v.optional(RefundTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
      }),
    ),
  getV2SettlementsSettlementIdChargebacks: oc
    .route({
      method: 'GET',
      path: '/v2/settlements/{settlementId}/chargebacks',
      tags: ['Settlements API'],
      summary: 'List settlement chargebacks',
      description:
        "Retrieve all chargebacks 'deducted' from the given settlement.\n\nThe response is in the same format as the response of the [List chargebacks endpoint](list-chargebacks).",
      successDescription: 'A list of chargeback objects.',
    })
    .input(
      v.object({
        settlementId: SettlementTokenSchema,
        from: v.optional(ChargebackTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2Invoices: oc
    .route({
      method: 'GET',
      path: '/v2/invoices',
      tags: ['Invoices API'],
      summary: 'List invoices',
      description:
        'Retrieve a list of all your invoices, optionally filtered by year or by\ninvoice reference.\n\nThe results are paginated.',
      successDescription:
        'A list of invoice objects. For a complete reference of the invoice\nobject, refer to the [Get invoice endpoint](get-invoice) documentation.',
    })
    .input(
      v.object({
        reference: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2024.10000'] })),
        ),
        year: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: [2024] }))),
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
      }),
    ),
  getV2InvoicesInvoiceId: oc
    .route({
      method: 'GET',
      path: '/v2/invoices/{invoiceId}',
      tags: ['Invoices API'],
      summary: 'Get invoice',
      description:
        'Retrieve a single invoice by its ID.\n\nIf you want to retrieve the details of an invoice by its invoice number,\ncall the [List invoices](list-invoices) endpoint with the `reference` parameter.',
      successDescription: 'The invoice object.',
    })
    .input(v.object({ invoiceId: InvoiceTokenSchema })),
  getV2Permissions: oc.route({
    method: 'GET',
    path: '/v2/permissions',
    tags: ['Permissions API'],
    summary: 'List permissions',
    description:
      'Retrieve a list of all permissions available to the current access token.\n\nThe results are **not** paginated.',
    successDescription: 'A list of permission objects.',
  }),
  getV2PermissionsPermissionId: oc
    .route({
      method: 'GET',
      path: '/v2/permissions/{permissionId}',
      tags: ['Permissions API'],
      summary: 'Get permission',
      description:
        'Retrieve a single permission by its ID, and see if the permission is granted to the current access token.',
      successDescription: 'The permission object.',
    })
    .input(
      v.object({
        permissionId: PermissionTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2OrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/v2/organizations/{organizationId}',
      tags: ['Organizations API'],
      summary: 'Get organization',
      description:
        "Retrieve a single organization by its ID.\n\nYou can normally only retrieve the currently authenticated organization with this endpoint. This is primarily useful\nfor OAuth apps. See also [Get current organization](get-current-organization).\n\nIf you have a *partner account*', you can retrieve organization details of connected organizations.",
      successDescription: 'The organization object.',
    })
    .input(
      v.object({
        organizationId: OrganizationTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2OrganizationsMe: oc.route({
    method: 'GET',
    path: '/v2/organizations/me',
    tags: ['Organizations API'],
    summary: 'Get current organization',
    description:
      'Retrieve the currently authenticated organization. A convenient alias of the [Get organization](get-organization)\nendpoint.\n\nFor a complete reference of the organization object, refer to the [Get organization](get-organization) endpoint\ndocumentation.',
    successDescription: 'The current organization object.',
  }),
  getV2OrganizationsMePartner: oc.route({
    method: 'GET',
    path: '/v2/organizations/me/partner',
    tags: ['Organizations API'],
    summary: 'Get partner status',
    description:
      'Retrieve partnership details about the currently authenticated organization. Only relevant for so-called *partner\naccounts*.',
    successDescription: 'The partner status object.',
  }),
  getV2Profiles: oc
    .route({
      method: 'GET',
      path: '/v2/profiles',
      tags: ['Profiles API'],
      summary: 'List profiles',
      description: 'Retrieve a list of all of your profiles.\n\nThe results are paginated.',
      successDescription: 'A list of profile objects.',
    })
    .input(
      v.object({
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
      }),
    ),
  postV2Profiles: oc
    .route({
      method: 'POST',
      path: '/v2/profiles',
      tags: ['Profiles API'],
      summary: 'Create profile',
      description:
        'Create a profile to process payments on.\n\nProfiles are required for payment processing. Normally they are created via the Mollie dashboard. Alternatively, you\ncan use this endpoint to automate profile creation.',
      successStatus: 201,
      successDescription: 'The newly created profile object.',
    })
    .input(ProfileRequestSchema),
  getV2ProfilesProfileId: oc
    .route({
      method: 'GET',
      path: '/v2/profiles/{profileId}',
      tags: ['Profiles API'],
      summary: 'Get profile',
      description: 'Retrieve a single profile by its ID.',
      successDescription: 'The profile object.',
    })
    .input(
      v.object({
        profileId: ProfileTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2ProfilesProfileId: oc
    .route({
      method: 'DELETE',
      path: '/v2/profiles/{profileId}',
      tags: ['Profiles API'],
      summary: 'Delete profile',
      description:
        'Delete a profile. A deleted profile and its related credentials can no longer be used for accepting payments.',
      successStatus: 204,
      successDescription: 'An empty response.',
    })
    .input(v.object({ profileId: ProfileTokenSchema })),
  patchV2ProfilesProfileId: oc
    .route({
      method: 'PATCH',
      path: '/v2/profiles/{profileId}',
      tags: ['Profiles API'],
      summary: 'Update profile',
      description:
        'Update an existing profile.\n\nProfiles are required for payment processing. Normally they are created and updated via the Mollie dashboard.\nAlternatively, you can use this endpoint to automate profile management.',
      successDescription: 'The updated profile object.',
    })
    .input(
      v.object({
        profileId: ProfileTokenSchema,
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
            ),
            v.metadata({ examples: ['My new website name'] }),
          ),
        ),
        website: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
            ),
            v.metadata({ examples: ['test@mollie.com'] }),
          ),
        ),
        phone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("The phone number associated with the profile's trade name or brand."),
            v.metadata({ examples: ['+31208202071'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description(
              "The products or services offered by the profile's website or application.",
            ),
            v.metadata({ examples: ['My website description'] }),
          ),
        ),
        countriesOfActivity: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
            ),
            v.metadata({ examples: [['NL', 'GB']] }),
          ),
        ),
        businessCategory: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
            ),
            v.metadata({ examples: ['OTHER_MERCHANDISE'] }),
          ),
        ),
        mode: v.optional(ModeSchema),
      }),
    ),
  getV2ProfilesMe: oc.route({
    method: 'GET',
    path: '/v2/profiles/me',
    tags: ['Profiles API'],
    summary: 'Get current profile',
    description:
      'Retrieve the currently authenticated profile. A convenient alias of the [Get profile](get-profile)\nendpoint.\n\nFor a complete reference of the profile object, refer to the [Get profile](get-profile) endpoint\ndocumentation.',
    successDescription:
      'The current profile object. For a complete reference of the profile object, refer to the\n[Get profile](get-profile) endpoint documentation.',
  }),
  getV2OnboardingMe: oc.route({
    method: 'GET',
    path: '/v2/onboarding/me',
    tags: ['Onboarding API'],
    summary: 'Get onboarding status',
    description: 'Retrieve the onboarding status of the currently authenticated organization.',
    successDescription: 'The onboarding status object of the current organization.',
  }),
  postV2OnboardingMe: oc
    .route({
      method: 'POST',
      path: '/v2/onboarding/me',
      tags: ['Onboarding API'],
      summary: 'Submit onboarding data',
      description:
        "**⚠️ We no longer recommend implementing this endpoint. Please refer to the Client Links API instead to kick off the\nonboarding process for your merchants.**\n\nSubmit data that will be prefilled in the merchant's onboarding. The data you submit will only be processed when the\nonboarding status is `needs-data`.  \nInformation that the merchant has entered in their dashboard will not be overwritten.",
      successStatus: 204,
      successDescription: 'An empty response.',
    })
    .input(
      v.partial(
        v.object({
          organization: v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the organization.'),
                v.metadata({ examples: ['Mollie B.V.'] }),
              ),
              address: v.pipe(AddressSchema, v.description('The address of the organization.')),
              registrationNumber: v.pipe(
                v.string(),
                v.description(
                  'The registration number of the organization at their local chamber of commerce.',
                ),
                v.metadata({ examples: ['30204462'] }),
              ),
              vatNumber: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
                ),
                v.metadata({ examples: ['NL815839091B01'] }),
              ),
              vatRegulation: OnboardingVatRegulationSchema,
            }),
          ),
          profile: v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description(
                  "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
                ),
                v.metadata({ examples: ['Mollie'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
                ),
                v.metadata({ examples: ['https://www.mollie.com'] }),
              ),
              email: v.pipe(
                v.string(),
                v.description(
                  "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
                ),
                v.metadata({ examples: ['info@mollie.com'] }),
              ),
              phone: v.pipe(
                v.string(),
                v.description(
                  "The phone number associated with the profile's trade name or brand.",
                ),
                v.metadata({ examples: ['+31208202070'] }),
              ),
              description: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The products or services offered by the profile's website or application.",
                ),
                v.metadata({ examples: ['Payment service provider'] }),
              ),
              businessCategory: v.pipe(
                v.string(),
                v.description(
                  "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
                ),
                v.metadata({ examples: ['MONEY_SERVICES'] }),
              ),
            }),
          ),
        }),
      ),
    ),
  getV2Capabilities: oc.route({
    method: 'GET',
    path: '/v2/capabilities',
    tags: ['Capabilities API'],
    summary: 'List capabilities',
    description:
      "> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nRetrieve a list of capabilities for an organization.\n\nThis API provides detailed insights into the specific requirements and status of each client's onboarding journey.\n\nCapabilities are at the organization level, indicating if the organization can perform a given capability.\nCapabilities may have requirements, which provide more information on what is needed to use this capability. \nRequirements may have a due date, which indicates the date by which the requirement should be fulfilled. \nIf a requirement is past due, the capability is disabled until the requirement is fulfilled.\n\nFor payments, regardless them being at the profile level, the capability is listed at the organization level.\nThis means that if at least one of the clients's profiles can receive payments,\nthe payments capability is enabled, communicating that the organization can indeed receive payments.",
    successDescription: 'A list of capabilities.',
  }),
  getV2Clients: oc
    .route({
      method: 'GET',
      path: '/v2/clients',
      tags: ['Clients API'],
      summary: 'List clients',
      description:
        'Retrieve a list of all clients linked to your account.\n\nThe results are paginated.',
      successDescription:
        'A list of client objects. For a complete reference of the client object, refer to the\n[Get client endpoint](get-client) documentation.',
    })
    .input(
      v.object({
        embed: v.optional(v.nullable(v.string())),
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
      }),
    ),
  getV2ClientsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/v2/clients/{organizationId}',
      tags: ['Clients API'],
      summary: 'Get client',
      description: 'Retrieve a single client by its ID.',
      successDescription: 'The client object.',
    })
    .input(
      v.object({
        organizationId: OrganizationTokenSchema,
        embed: v.optional(v.nullable(v.string())),
      }),
    ),
  postV2ClientLinks: oc
    .route({
      method: 'POST',
      path: '/v2/client-links',
      tags: ['Client Links API'],
      summary: 'Create client link',
      description:
        "Link a new or existing organization to your OAuth application, in effect creating a new client. The response\ncontains a `clientLink` where you should redirect your customer to.\n\n## Redirecting the Customer\n\nThe `clientLink` URL behaves similarly to a standard OAuth authorization URL. Therefore, after receiving the\n`clientLink` URL in the API response, you need to **append the following query parameters** *before* redirecting\nthe customer:\n\n* `client_id` _string (required)_\n\n  The client ID you received when you registered your OAuth app. The ID starts with `app_`. For example:\n  `app_abc123qwerty`.\n\n* `state` _string (required)_\n\n  A random string **generated by your app** to prevent CSRF attacks. This will be reflected in the `state` query\n  parameter when the user returns to the `redirect_uri` after authorizing your app.\n\n* `scope` _string (required)_\n\n  A space-separated list of permissions ('scopes') your app requires. See the\n  [permissions list](https://docs.mollie.com/docs/permissions) for more information about the available\n  scopes.\n\n  We recommend at least : `onboarding.read onboarding.write`\n\n* `approval_prompt` _string_\n\n  Can be set to `force` to force showing the consent screen to the merchant, *even when it is not necessary*. If you\n  force an approval prompt and the user creates a new authorization, previously active authorizations will be\n  revoked.\n\n  Possible values: `auto` `force` (default: `auto`)\n\n### Example of a Complete Redirect URL\n\nAfter adding the above url parameter your URL will look something like this and you can redirect your client to this\npage:\n\n```\nhttps://my.mollie.com/dashboard/client-link/{id}?client_id={your_client_id}&state={unique_state}&scope=onboarding.read%20onboarding.write\n```\n\n## Error Handling\n\nError handling is also dealt with similar to the [Authorize](https://docs.mollie.com/reference/authorize) endpoint:\nthe customer is redirected back to your app's redirect URL with the `error` and `error_description` parameters added\nto the URL.\n\n> 🚧\n>\n> A client link must be used within 30 days of creation. After that period, it will expire and you will need to create a new client link.",
      successStatus: 201,
      successDescription: 'The newly created client link object.',
    })
    .input(ClientLinkRequestSchema),
  getV2Webhooks: oc
    .route({
      method: 'GET',
      path: '/v2/webhooks',
      tags: ['Webhooks API'],
      summary: 'List all webhooks',
      description:
        'Returns a paginated list of your webhooks. If no webhook endpoints are available, the resulting array will be empty. This request should never throw an error.',
      successDescription:
        'A list of webhooks. For a complete reference of the webhook\nobject, refer to the [Get hook endpoint](get-webhook) documentation.',
    })
    .input(
      v.object({
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        eventTypes: v.optional(WebhookEventTypesSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2Webhooks: oc
    .route({
      method: 'POST',
      path: '/v2/webhooks',
      tags: ['Webhooks API'],
      summary: 'Create a webhook',
      description:
        'A webhook must have a name, an url and a list of event types. You can also create webhooks in the webhooks settings section of the Dashboard.',
      successStatus: 201,
      successDescription: 'The webhook object.',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('A name that identifies the webhook.'),
          v.metadata({ examples: ['Webhook #1'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The URL Mollie will send the events to. This URL must be publicly accessible.',
          ),
          v.metadata({ examples: ['https://mollie.com/'] }),
        ),
        eventTypes: v.union([
          v.pipe(
            v.array(WebhookEventTypesSchema),
            v.description(
              "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            ),
          ),
          WebhookEventTypesSchema,
        ]),
        testmode: v.optional(OauthTestmodeCreateSchema),
      }),
    ),
  getV2WebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/v2/webhooks/{webhookId}',
      tags: ['Webhooks API'],
      summary: 'Get a webhook',
      description: 'Retrieve a single webhook object by its ID.',
      successDescription: 'The webhook object.',
    })
    .input(
      v.object({
        webhookId: WebhookTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2WebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/v2/webhooks/{webhookId}',
      tags: ['Webhooks API'],
      summary: 'Delete a webhook',
      description: 'Delete a single webhook object by its webhook ID.',
      successStatus: 204,
      successDescription: 'No content.',
    })
    .input(v.object({ webhookId: WebhookTokenSchema, testmode: v.optional(OauthTestmodeSchema) })),
  patchV2WebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/v2/webhooks/{webhookId}',
      tags: ['Webhooks API'],
      summary: 'Update a webhook',
      description:
        'Updates the webhook. You may edit the name, url and the list of subscribed event types.',
      successDescription: 'The webhook object.',
    })
    .input(
      v.object({
        webhookId: WebhookTokenSchema,
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A name that identifies the webhook.'),
            v.metadata({ examples: ['Webhook #1'] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL Mollie will send the events to. This URL must be publicly accessible.',
            ),
            v.metadata({ examples: ['https://mollie.com/'] }),
          ),
        ),
        eventTypes: v.optional(
          v.union([
            v.pipe(
              v.array(WebhookEventTypesSchema),
              v.description(
                "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
              ),
            ),
            WebhookEventTypesSchema,
          ]),
        ),
        testmode: v.optional(TestmodePatchSchema),
      }),
    ),
  postV2WebhooksWebhookIdPing: oc
    .route({
      method: 'POST',
      path: '/v2/webhooks/{webhookId}/ping',
      tags: ['Webhooks API'],
      summary: 'Test a webhook',
      description:
        'Sends a test event to the webhook to verify the endpoint is working as expected.',
      successStatus: 202,
      successDescription: 'Accepted.',
    })
    .input(v.object({ webhookId: WebhookTokenSchema, testmode: v.optional(OauthTestmodeSchema) })),
  getV2EventsWebhookEventId: oc
    .route({
      method: 'GET',
      path: '/v2/events/{webhookEventId}',
      tags: ['Webhook Events API'],
      summary: 'Get a Webhook Event',
      description: 'Retrieve a single webhook event object by its event ID.',
      successDescription: 'The webhook event object.',
    })
    .input(
      v.object({
        webhookEventId: WebhookEventTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2ConnectBalanceTransfers: oc
    .route({
      method: 'GET',
      path: '/v2/connect/balance-transfers',
      tags: ['Balance Transfers API'],
      summary: 'List all Connect balance transfers',
      description:
        'Returns a paginated list of balance transfers associated with your organization. These may be a balance transfer that was received or sent from your balance, or a balance transfer that you initiated on behalf of your clients. If no balance transfers are available, the resulting array will be empty. This request should never throw an error.',
      successDescription:
        'A list of Connect balance transfers. For a complete reference of the Connect balance transfer\nobject, refer to the [Get balance transfer endpoint](get-balance-transfer) documentation.',
    })
    .input(
      v.object({
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2ConnectBalanceTransfers: oc
    .route({
      method: 'POST',
      path: '/v2/connect/balance-transfers',
      tags: ['Balance Transfers API'],
      summary: 'Create a Connect balance transfer',
      description:
        "This API endpoint allows you to create a balance transfer from your organization's balance to a connected organization's balance, or vice versa.\nYou can also create a balance transfer between two connected organizations.\nTo create a balance transfer, you must be authenticated as the source organization, and the destination organization must be a connected organization\nthat has authorized the `balance-transfers.write` scope for your organization.",
      successStatus: 201,
      successDescription: 'The balance transfer object.',
    })
    .input(EntityBalanceTransferSchema),
  getV2ConnectBalanceTransfersBalanceTransferId: oc
    .route({
      method: 'GET',
      path: '/v2/connect/balance-transfers/{balanceTransferId}',
      tags: ['Balance Transfers API'],
      summary: 'Get a Connect balance transfer',
      description: 'Retrieve a single Connect balance transfer object by its ID.',
      successDescription: 'The Connect balance transfer object.',
    })
    .input(
      v.object({
        balanceTransferId: ConnectBalanceTransferTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2Payments: oc
    .route({
      method: 'GET',
      path: '/v2/payments',
      tags: ['Payments API'],
      summary: 'List payments',
      description:
        'Retrieve all payments created with the current website profile.\n\nThe results are paginated.',
      successDescription: 'A list of payment objects.',
    })
    .input(
      v.object({
        from: v.optional(PaymentTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        profileId: v.optional(ProfileTokenSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2Payments: oc
    .route({
      method: 'POST',
      path: '/v2/payments',
      tags: ['Payments API'],
      summary: 'Create payment',
      description:
        "Payment creation is elemental to the Mollie API: this is where most payment\nimplementations start off.\n\nOnce you have created a payment, you should redirect your customer to the\nURL in the `_links.checkout` property from the response.\n\nTo wrap your head around the payment process, an explanation and flow charts\ncan be found in the 'Accepting payments' guide.\n\nIf you specify the `method` parameter when creating a payment, optional\nadditional parameters may be available for the payment method that are not listed below. Please refer to the\nguide on [method-specific parameters](extra-payment-parameters).",
      successStatus: 201,
      successDescription: 'The newly created payment object.',
    })
    .input(v.object({ include: v.optional(v.nullable(v.string())) })),
  getV2PaymentsPaymentId: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{paymentId}',
      tags: ['Payments API'],
      summary: 'Get payment',
      description: 'Retrieve a single payment object by its payment ID.',
      successDescription: 'The payment object.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        include: v.optional(v.nullable(v.string())),
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2PaymentsPaymentId: oc
    .route({
      method: 'DELETE',
      path: '/v2/payments/{paymentId}',
      tags: ['Payments API'],
      summary: 'Cancel payment',
      description:
        'Depending on the payment method, you may be able to cancel a payment for a certain amount of time — usually until\nthe next business day or as long as the payment status is open.\n\nPayments may also be canceled manually from the Mollie Dashboard.\n\nThe `isCancelable` property on the [Payment object](get-payment) will indicate if the payment can be canceled.',
      successDescription: 'The canceled payment object.',
    })
    .input(v.object({ paymentId: PaymentTokenSchema, testmode: v.optional(TestmodeCreateSchema) })),
  patchV2PaymentsPaymentId: oc
    .route({
      method: 'PATCH',
      path: '/v2/payments/{paymentId}',
      tags: ['Payments API'],
      summary: 'Update payment',
      description:
        'Certain details of an existing payment can be updated.\n\nUpdating the payment details will not result in a webhook call.',
      successDescription: 'The updated payment object.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        description: v.optional(DescriptionSchema),
        redirectUrl: v.optional(RedirectUrlSchema),
        cancelUrl: v.optional(CancelUrlSchema),
        webhookUrl: v.optional(WebhookUrlSchema),
        metadata: v.optional(MetadataSchema),
        method: v.optional(MethodRequestSchema),
        locale: v.optional(Locale2Schema),
        dueDate: v.optional(DueDateSchema),
        restrictPaymentMethodsToCountry: v.optional(RestrictPaymentMethodsToCountrySchema),
        testmode: v.optional(TestmodePatchSchema),
        issuer: v.optional(IssuerSchema),
        billingAddress: v.optional(BillingAddressSchema),
        shippingAddress: v.optional(ShippingAddressSchema),
        billingEmail: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
        ),
      }),
    ),
  postV2PaymentsPaymentIdReleaseAuthorization: oc
    .route({
      method: 'POST',
      path: '/v2/payments/{paymentId}/release-authorization',
      tags: ['Payments API'],
      summary: 'Release payment authorization',
      description:
        'Releases the full remaining authorized amount. Call this endpoint when you will not be making any additional\ncaptures. Payment authorizations may also be released manually from the Mollie Dashboard.\n\nMollie will do its best to process release requests, but it is not guaranteed that it will succeed. It is up to\nthe issuing bank if and when the hold will be released.\n\nIf the request does succeed, the payment status will change to `canceled` for payments without captures.\nIf there is a successful capture, the payment will transition to `paid`.',
      successStatus: 202,
      successDescription: 'The request was accepted and will be processed asynchronously.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        profileId: v.optional(ProfileIdSchema),
        testmode: v.optional(TestmodeCreateSchema),
      }),
    ),
  getV2UnmatchedCreditTransfers: oc
    .route({
      method: 'GET',
      path: '/v2/unmatched-credit-transfers',
      tags: ['Unmatched Credit Transfers API'],
      summary: 'List unmatched credit transfers',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nRetrieves a list of unmatched credit transfers for the profile.\n\nThe results are paginated.',
      successDescription: 'A list of unmatched credit transfer objects.',
    })
    .input(
      v.object({
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
      }),
    ),
  getV2UnmatchedCreditTransfersUnmatchedCreditTransferId: oc
    .route({
      method: 'GET',
      path: '/v2/unmatched-credit-transfers/{unmatchedCreditTransferId}',
      tags: ['Unmatched Credit Transfers API'],
      summary: 'Get unmatched credit transfer',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nRetrieves a single unmatched credit transfer by its identifier.',
      successDescription: 'The unmatched credit transfer object.',
    })
    .input(v.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema })),
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatch: oc
    .route({
      method: 'POST',
      path: '/v2/unmatched-credit-transfers/{unmatchedCreditTransferId}/match',
      tags: ['Unmatched Credit Transfers API'],
      summary: 'Match unmatched credit transfer',
      description:
        '> 🚧\n>\n> To get access to this functionality, a virtual IBAN must be assigned to your webshop. We are currently rolling out virtual IBANs to our merchant base. Contact our support team or your account/sales manager to request access today.\n\nMatches an unmatched credit transfer to one or more payments, settling the funds accordingly.',
      successStatus: 201,
      successDescription: 'The unmatched credit transfer action object.',
    })
    .input(
      v.object({
        unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema,
        paymentIds: v.pipe(
          v.array(PaymentTokenSchema),
          v.description('The IDs of the payments to match against the unmatched credit transfer.'),
        ),
      }),
    ),
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturn: oc
    .route({
      method: 'POST',
      path: '/v2/unmatched-credit-transfers/{unmatchedCreditTransferId}/return',
      tags: ['Unmatched Credit Transfers API'],
      summary: 'Return unmatched credit transfer',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nReturns an unmatched credit transfer, sending the funds back to the original sender.',
      successStatus: 201,
      successDescription: 'The unmatched credit transfer action object.',
    })
    .input(v.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema })),
  postV2Sessions: oc
    .route({
      method: 'POST',
      path: '/v2/sessions',
      tags: ['Checkout Sessions API'],
      summary: 'Create Checkout Session',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta.\n>\n> The `shipping` and `requiredCustomerDetails` properties are still in private beta.\n\nCreate a Checkout Session to start a checkout process with Mollie Components.',
      successStatus: 201,
      successDescription: 'The newly created Checkout Session object.',
    })
    .input(SessionRequestSchema),
  getV2SessionsSessionId: oc
    .route({
      method: 'GET',
      path: '/v2/sessions/{sessionId}',
      tags: ['Checkout Sessions API'],
      summary: 'Get Checkout Session',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta.\n>\n> The `shipping` and `requiredCustomerDetails` properties are still in private beta.\n\nRetrieve a Checkout Session to view its details and status to inform your customers about the checkout process.',
      successDescription: 'The Checkout Session object.',
    })
    .input(v.object({ sessionId: SessionTokenSchema })),
  getV2Methods: oc
    .route({
      method: 'GET',
      path: '/v2/methods',
      tags: ['Methods API'],
      summary: 'List payment methods',
      description:
        'Retrieve all enabled payment methods. The results of this endpoint are\n**not** paginated — unlike most other list endpoints in our API.\n\nFor test mode, all pending and enabled payment methods are returned. If no\npayment methods are requested yet, the most popular payment methods are returned in the test mode. For live\nmode, only fully enabled payment methods are returned.\n\nPayment methods can be requested and enabled via the Mollie Dashboard, or\nvia the [Enable payment method endpoint](enable-method) of the Profiles API.\n\nThe list can optionally be filtered using a number of parameters described\nbelow.\n\nBy default, only payment methods for the Euro currency are returned. If you\nwish to retrieve payment methods which exclusively support other currencies (e.g. Twint), you need to use the\n`amount` parameters.\n\nℹ️ **Note:** This endpoint only returns **online** payment methods. If you wish to retrieve the information about\na non-online payment method, you can use the [Get payment method endpoint](get-method).',
      successDescription:
        'A list of payment method objects. For a complete reference of the\npayment method object, refer to the [Get payment method endpoint](get-method) documentation.',
    })
    .input(
      v.object({
        sequenceType: v.optional(SequenceTypeSchema),
        locale: v.optional(LocaleSchema),
        amount: v.optional(AmountSchema),
        resource: v.optional(MethodResourceParameterSchema),
        billingCountry: v.optional(v.pipe(v.string(), v.metadata({ examples: ['DE'] }))),
        includeWallets: v.optional(MethodIncludeWalletsParameterSchema),
        orderLineCategories: v.optional(LineCategoriesSchema),
        profileId: v.optional(ProfileTokenSchema),
        include: v.optional(v.nullable(v.string())),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2MethodsAll: oc
    .route({
      method: 'GET',
      path: '/v2/methods/all',
      tags: ['Methods API'],
      summary: 'List all payment methods',
      description:
        'Retrieve all payment methods that Mollie offers, regardless of the eligibility of the organization for the specific\nmethod. The results of this endpoint are **not** paginated — unlike most other list endpoints in our API.\n\nThe list can optionally be filtered using a number of parameters described below.\n\nℹ️ **Note:** This endpoint only returns **online** payment methods. If you wish to retrieve the information about\na non-online payment method, you can use the [Get payment method endpoint](get-method).',
      successDescription:
        'A list of payment method objects. For a complete reference of the\npayment method object, refer to the [Get payment method endpoint](get-method) documentation.',
    })
    .input(
      v.object({
        locale: v.optional(LocaleSchema),
        amount: v.optional(AmountSchema),
        include: v.optional(v.nullable(v.string())),
        sequenceType: v.optional(SequenceTypeSchema),
        profileId: v.optional(ProfileTokenSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2MethodsMethodId: oc
    .route({
      method: 'GET',
      path: '/v2/methods/{methodId}',
      tags: ['Methods API'],
      summary: 'Get payment method',
      description:
        "Retrieve a single payment method by its ID.\n\nIf a method is not available on this profile, a `404 Not Found` response is\nreturned. If the method is available but not enabled yet, a status `403 Forbidden` is returned. You can enable\npayments methods via the [Enable payment method endpoint](enable-method) of the Profiles API, or via\nthe Mollie Dashboard.\n\nIf you do not know the method's ID, you can use the [methods list\nendpoint](list-methods) to retrieve all payment methods that are available.\n\nAdditionally, it is possible to check if wallet methods such as Apple Pay\nare enabled by passing the wallet ID (`applepay`) as the method ID.",
      successDescription: 'The payment method object.',
    })
    .input(
      v.object({
        methodId: MethodIdSchema,
        locale: v.optional(LocaleSchema),
        currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
        profileId: v.optional(ProfileTokenSchema),
        include: v.optional(v.nullable(v.string())),
        sequenceType: v.optional(SequenceTypeSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2ProfilesProfileIdMethodsMethodId: oc
    .route({
      method: 'POST',
      path: '/v2/profiles/{profileId}/methods/{methodId}',
      tags: ['Methods API'],
      summary: 'Enable payment method',
      description:
        'Enable a payment method on a specific profile.\n\nWhen using a profile-specific API credential, the alias `me` can be used\ninstead of the profile ID to refer to the current profile.\n\nSome payment methods require extra steps in order to be activated. In cases\nwhere a step at the payment method provider needs to be completed first, the status will be set to\n`pending-external` and the response will contain a link to complete the activation at the provider.\n\nTo enable voucher or gift card issuers, refer to the [Enable payment method issuer](enable-method-issuer) endpoint.',
      successStatus: 201,
      successDescription: 'The payment method object.',
    })
    .input(v.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })),
  deleteV2ProfilesProfileIdMethodsMethodId: oc
    .route({
      method: 'DELETE',
      path: '/v2/profiles/{profileId}/methods/{methodId}',
      tags: ['Methods API'],
      summary: 'Disable payment method',
      description:
        'Disable a payment method on a specific profile.\n\nWhen using a profile-specific API credential, the alias `me` can be used\ninstead of the profile ID to refer to the current profile.',
      successStatus: 204,
      successDescription: 'An empty response.',
    })
    .input(v.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })),
  postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId: oc
    .route({
      method: 'POST',
      path: '/v2/profiles/{profileId}/methods/{methodId}/issuers/{issuerId}',
      tags: ['Methods API'],
      summary: 'Enable payment method issuer',
      description:
        'Enable an issuer for a payment method on a specific profile.\n\nCurrently only the payment methods `voucher` and `giftcard` are supported.\n\nWhen using a profile-specific API credential, the alias `me` can be used instead of the profile ID to refer to the\ncurrent profile.',
      successStatus: 201,
      successDescription: 'The payment method issuer object.',
    })
    .input(
      v.object({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['edenred-france-sports'] }),
        ),
        contractId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
            ),
            v.metadata({ examples: ['ideal'] }),
          ),
        ),
      }),
    ),
  deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId: oc
    .route({
      method: 'DELETE',
      path: '/v2/profiles/{profileId}/methods/{methodId}/issuers/{issuerId}',
      tags: ['Methods API'],
      summary: 'Disable payment method issuer',
      description:
        'Disable an issuer for a payment method on a specific profile.\n\nCurrently only the payment methods `voucher` and `giftcard` are supported.\n\nWhen using a profile-specific API credential, the alias `me` can be used instead of the profile ID to refer to the\ncurrent profile.',
      successStatus: 204,
      successDescription: 'An empty response.',
    })
    .input(
      v.object({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['edenred-france-sports'] }),
        ),
      }),
    ),
  getV2PaymentsPaymentIdRefunds: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{paymentId}/refunds',
      tags: ['Refunds API'],
      summary: 'List payment refunds',
      description:
        'Retrieve a list of all refunds created for a specific payment.\n\nThe results are paginated.',
      successDescription:
        'A list of refund objects. For a complete reference of the refund object, refer to the\n[Get refund endpoint](get-refund) documentation.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        from: v.optional(RefundTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2PaymentsPaymentIdRefunds: oc
    .route({
      method: 'POST',
      path: '/v2/payments/{paymentId}/refunds',
      tags: ['Refunds API'],
      summary: 'Create payment refund',
      description:
        "Creates a refund for a specific payment. The refunded amount is credited to your customer usually either via a bank\ntransfer or by refunding the amount to your customer's credit card.",
      successStatus: 201,
      successDescription: 'The newly created refund object.',
    })
    .input(v.object({ paymentId: PaymentTokenSchema })),
  getV2PaymentsPaymentIdRefundsRefundId: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{paymentId}/refunds/{refundId}',
      tags: ['Refunds API'],
      summary: 'Get payment refund',
      description: 'Retrieve a single payment refund by its ID and the ID of its parent payment.',
      successDescription: 'The payment object.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        refundId: RefundTokenSchema,
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2PaymentsPaymentIdRefundsRefundId: oc
    .route({
      method: 'DELETE',
      path: '/v2/payments/{paymentId}/refunds/{refundId}',
      tags: ['Refunds API'],
      summary: 'Cancel payment refund',
      description:
        'Refunds will be executed with a delay of two hours. Until that time, refunds may be canceled manually via the\nMollie Dashboard, or by using this endpoint.\n\nA refund can only be canceled while its `status` field is either `queued` or `pending`. See the\n[Get refund endpoint](get-refund) for more information.',
      successStatus: 204,
      successDescription: 'An empty response if the refund was successfully canceled.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        refundId: RefundTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2Refunds: oc
    .route({
      method: 'GET',
      path: '/v2/refunds',
      tags: ['Refunds API'],
      summary: 'List all refunds',
      description: 'Retrieve a list of all of your refunds.\n\nThe results are paginated.',
      successDescription: 'A list of refund objects',
    })
    .input(
      v.object({
        from: v.optional(RefundTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        embed: v.optional(v.nullable(v.string())),
        profileId: v.optional(ProfileTokenSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2PaymentsPaymentIdChargebacks: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{paymentId}/chargebacks',
      tags: ['Chargebacks API'],
      summary: 'List payment chargebacks',
      description:
        'Retrieve the chargebacks initiated for a specific payment.\n\nThe results are paginated.',
      successDescription: 'A list of chargeback objects.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        from: v.optional(ChargebackTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2PaymentsPaymentIdChargebacksChargebackId: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{paymentId}/chargebacks/{chargebackId}',
      tags: ['Chargebacks API'],
      summary: 'Get payment chargeback',
      description:
        'Retrieve a single payment chargeback by its ID and the ID of its parent payment.',
      successDescription: 'The chargeback object.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        chargebackId: ChargebackTokenSchema,
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2Chargebacks: oc
    .route({
      method: 'GET',
      path: '/v2/chargebacks',
      tags: ['Chargebacks API'],
      summary: 'List all chargebacks',
      description:
        'Retrieve all chargebacks initiated for all your payments.\n\nThe results are paginated.',
      successDescription: 'A list of chargeback objects.',
    })
    .input(
      v.object({
        from: v.optional(ChargebackTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
        sort: v.optional(SortingSchema),
        profileId: v.optional(v.nullable(ProfileTokenSchema)),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2PaymentsPaymentIdCaptures: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{paymentId}/captures',
      tags: ['Captures API'],
      summary: 'List captures',
      description:
        'Retrieve a list of all captures created for a specific payment.\n\nThe results are paginated.',
      successDescription: 'A list of capture objects.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        from: v.optional(CaptureTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2PaymentsPaymentIdCaptures: oc
    .route({
      method: 'POST',
      path: '/v2/payments/{paymentId}/captures',
      tags: ['Captures API'],
      summary: 'Create capture',
      description:
        "Capture an *authorized* payment.\n\nSome payment methods allow you to first collect a customer's authorization,\nand capture the amount at a later point.\n\nBy default, Mollie captures payments automatically. If however you\nconfigured your payment with `captureMode: manual`, you can capture the payment using this endpoint after\nhaving collected the customer's authorization.",
      successStatus: 201,
      successDescription:
        'The newly created capture object. For a complete reference of the\ncapture object, refer to the [Get capture endpoint](get-capture) documentation.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
            ),
            v.metadata({ examples: ['capture'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            CaptureTokenSchema,
            v.description(
              'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mode: v.optional(ModeSchema),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The description of the capture.'),
            v.metadata({ examples: ['Capture for cart #12345'] }),
          ),
        ),
        amount: v.optional(AmountNullableSchema),
        status: v.optional(v.pipe(CaptureStatusSchema, v.metadata({ readOnly: true }))),
        metadata: v.optional(MetadataSchema),
        shipmentId: v.optional(
          v.pipe(
            v.nullable(ShipmentTokenSchema),
            v.description(
              'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        settlementId: v.optional(
          v.pipe(
            v.nullable(SettlementTokenSchema),
            v.description(
              'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdAt: v.optional(CreatedAtSchema),
        testmode: v.optional(TestmodeCreateSchema),
        _links: v.optional(
          v.pipe(
            v.object({
              self: UrlSchema,
              payment: v.pipe(
                UrlSchema,
                v.description(
                  'The API resource URL of the [payment](get-payment) that this capture belongs to.',
                ),
              ),
              settlement: v.optional(
                v.pipe(
                  UrlNullableSchema,
                  v.description(
                    'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
                  ),
                ),
              ),
              shipment: v.optional(
                v.pipe(
                  UrlNullableSchema,
                  v.description(
                    "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
                  ),
                ),
              ),
              documentation: UrlSchema,
            }),
            v.description(
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    ),
  getV2PaymentsPaymentIdCapturesCaptureId: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{paymentId}/captures/{captureId}',
      tags: ['Captures API'],
      summary: 'Get capture',
      description: 'Retrieve a single payment capture by its ID and the ID of its parent\npayment.',
      successDescription: 'The capture object.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        captureId: CaptureTokenSchema,
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2WalletsApplepaySessions: oc
    .route({
      method: 'POST',
      path: '/v2/wallets/applepay/sessions',
      tags: ['Wallets API'],
      summary: 'Request Apple Pay payment session',
      description:
        "When integrating Apple Pay in your own checkout on the web, you need to\n[provide merchant validation](https://developer.apple.com/documentation/apple_pay_on_the_web/apple_pay_js_api/providing_merchant_validation).\nThis is normally done using Apple's\n[Requesting an Apple Pay Session](https://developer.apple.com/documentation/apple_pay_on_the_web/apple_pay_js_api/requesting_an_apple_pay_payment_session).\nThe merchant validation proves to Apple that a validated merchant is calling the Apple Pay Javascript APIs.\n\nTo integrate Apple Pay via Mollie, you will have to call the Mollie API instead of Apple's API. The response of this\nAPI call can then be passed as-is to the completion method, `completeMerchantValidation`.\n\nBefore requesting an Apple Pay Payment Session, you must place the domain validation file on your server at:\n`https://[domain]/.well-known/apple-developer-merchantid-domain-association`. Without this file, it will not be\npossible to use Apple Pay on your domain.\n\nEach new transaction requires a new payment session object. Merchant session objects are not reusable, and they\nexpire after five minutes.\n\nPayment sessions cannot be requested directly from the browser. The request must be sent from your server. For the\nfull documentation, see the official\n[Apple Pay JS API](https://developer.apple.com/documentation/apple_pay_on_the_web/apple_pay_js_api) documentation.",
      successStatus: 201,
      successDescription:
        "The Apple Pay payment session object generated by Apple. This object, as mentioned in the Apple's Documentation,\nis opaque, so we are not defining a response schema.",
    })
    .input(
      v.object({
        validationUrl: v.pipe(
          v.string(),
          v.description(
            'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
          ),
          v.metadata({
            examples: ['https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession'],
          }),
        ),
        domain: v.pipe(
          v.string(),
          v.description(
            "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
          ),
          v.metadata({ examples: ['pay.myshop.com'] }),
        ),
        profileId: v.optional(
          v.pipe(
            v.nullable(ProfileTokenSchema),
            v.description(
              'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
            ),
          ),
        ),
      }),
    ),
  getV2PaymentLinks: oc
    .route({
      method: 'GET',
      path: '/v2/payment-links',
      tags: ['Payment Links API'],
      summary: 'List payment links',
      description: 'Retrieve a list of all payment links.\n\nThe results are paginated.',
      successDescription: 'A list of payment link objects.',
    })
    .input(
      v.object({
        from: v.optional(PaymentLinkTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2PaymentLinks: oc
    .route({
      method: 'POST',
      path: '/v2/payment-links',
      tags: ['Payment Links API'],
      summary: 'Create payment link',
      description:
        'With the Payment links API you can generate payment links that by default, unlike regular payments, do not expire.\nThe payment link can be shared with your customers and will redirect them to them the payment page where they can\ncomplete the payment. A [payment](get-payment) will only be created once the customer initiates the payment.',
      successStatus: 201,
      successDescription: 'The newly created payment link object.',
    })
    .input(
      v.object({
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
            ),
            v.metadata({ examples: ['payment-link'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            PaymentLinkTokenSchema,
            v.description(
              'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mode: v.optional(ModeSchema),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
          ),
          v.metadata({ examples: ['Chess Board'] }),
        ),
        amount: v.optional(
          v.pipe(
            AmountNullableSchema,
            v.description(
              'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
            ),
          ),
        ),
        minimumAmount: v.optional(
          v.pipe(
            AmountNullableSchema,
            v.description(
              'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
            ),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
            ),
            v.metadata({ examples: [false], readOnly: true }),
          ),
        ),
        redirectUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
            ),
            v.metadata({ examples: ['https://webshop.example.org/payment-links/redirect/'] }),
          ),
        ),
        webhookUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
            ),
            v.metadata({ examples: ['https://webshop.example.org/payment-links/webhook/'] }),
          ),
        ),
        lines: v.optional(
          v.pipe(
            v.nullable(v.array(PaymentLineItemSchema)),
            v.description(
              'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
            ),
          ),
        ),
        billingAddress: v.optional(
          v.pipe(
            PaymentAddressSchema,
            v.description(
              "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
            ),
          ),
        ),
        shippingAddress: v.optional(
          v.pipe(
            PaymentAddressSchema,
            v.description(
              "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
            ),
          ),
        ),
        profileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
            ),
            v.metadata({ examples: ['pfl_QkEhN94Ba'] }),
          ),
        ),
        reusable: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        createdAt: v.optional(CreatedAtSchema),
        paidAt: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The date and time the payment link became paid, in ISO 8601 format.'),
            v.metadata({ examples: ['2025-12-24T11:00:16+00:00'], readOnly: true }),
          ),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
            ),
            v.metadata({ examples: ['2025-12-24T11:00:16+00:00'] }),
          ),
        ),
        allowedMethods: v.optional(PaymentLinkMethodsSchema),
        applicationFee: v.optional(
          v.pipe(
            v.object({
              amount: v.pipe(
                AmountSchema,
                v.description(
                  "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
                ),
              ),
              description: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description(
                  'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
                ),
                v.metadata({ examples: ['Platform fee'] }),
              ),
            }),
            v.description(
              "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
            ),
          ),
        ),
        sequenceType: v.optional(
          v.pipe(
            PaymentLinkSequenceTypeSchema,
            v.description(
              'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
            ),
          ),
        ),
        customerId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
            ),
            v.metadata({ examples: ['cst_XimFHuaEzd'] }),
          ),
        ),
        testmode: v.optional(TestmodeCreateSchema),
        _links: v.optional(
          v.pipe(
            v.object({
              self: UrlSchema,
              paymentLink: v.pipe(
                UrlSchema,
                v.description(
                  'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
                ),
              ),
            }),
            v.description(
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    ),
  getV2PaymentLinksPaymentLinkId: oc
    .route({
      method: 'GET',
      path: '/v2/payment-links/{paymentLinkId}',
      tags: ['Payment Links API'],
      summary: 'Get payment link',
      description: 'Retrieve a single payment link by its ID.',
      successDescription: 'The payment link object.',
    })
    .input(
      v.object({
        paymentLinkId: PaymentLinkTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2PaymentLinksPaymentLinkId: oc
    .route({
      method: 'DELETE',
      path: '/v2/payment-links/{paymentLinkId}',
      tags: ['Payment Links API'],
      summary: 'Delete payment link',
      description:
        'Payment links which have not been opened and no payments have been made yet can be deleted entirely.\nThis can be useful for removing payment links that have been incorrectly configured or that are no longer relevant.\n\nOnce deleted, the payment link will no longer show up in the API or Mollie dashboard.\n\nTo simply disable a payment link without fully deleting it, you can use the `archived` parameter on the\n[Update payment link](update-payment-link) endpoint instead.',
      successStatus: 204,
      successDescription: 'An empty response.',
    })
    .input(
      v.object({ paymentLinkId: PaymentLinkTokenSchema, testmode: v.optional(TestmodeSchema) }),
    ),
  patchV2PaymentLinksPaymentLinkId: oc
    .route({
      method: 'PATCH',
      path: '/v2/payment-links/{paymentLinkId}',
      tags: ['Payment Links API'],
      summary: 'Update payment link',
      description: 'Certain details of an existing payment link can be updated.',
      successDescription: 'The payment link object.',
    })
    .input(
      v.object({
        paymentLinkId: PaymentLinkTokenSchema,
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
            ),
            v.metadata({ examples: ['Chess Board'] }),
          ),
        ),
        minimumAmount: v.optional(AmountSchema),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        allowedMethods: v.optional(PaymentLinkMethodsSchema),
        lines: v.optional(
          v.pipe(
            v.nullable(v.array(PaymentLineItemSchema)),
            v.description(
              'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
            ),
          ),
        ),
        billingAddress: v.optional(PaymentAddressSchema),
        shippingAddress: v.optional(PaymentAddressSchema),
        testmode: v.optional(TestmodePatchSchema),
      }),
    ),
  getV2PaymentLinksPaymentLinkIdPayments: oc
    .route({
      method: 'GET',
      path: '/v2/payment-links/{paymentLinkId}/payments',
      tags: ['Payment Links API'],
      summary: 'Get payment link payments',
      description:
        'Retrieve the list of payments for a specific payment link.\n\nThe results are paginated.',
      successDescription: 'A list of payment objects.',
    })
    .input(
      v.object({
        paymentLinkId: PaymentLinkTokenSchema,
        from: v.optional(PaymentTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2Terminals: oc
    .route({
      method: 'GET',
      path: '/v2/terminals',
      tags: ['Terminals API'],
      summary: 'List terminals',
      description:
        'Retrieve a list of all physical point-of-sale devices.\n\nThe results are paginated.',
      successDescription: 'A list of terminal objects.',
    })
    .input(
      v.object({
        from: v.optional(TerminalTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2TerminalsTerminalId: oc
    .route({
      method: 'GET',
      path: '/v2/terminals/{terminalId}',
      tags: ['Terminals API'],
      summary: 'Get terminal',
      description: 'Retrieve a single terminal by its ID.',
      successDescription: 'The terminal object.',
    })
    .input(
      v.object({
        terminalId: TerminalTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2TerminalsPairingCodes: oc
    .route({
      method: 'GET',
      path: '/v2/terminals/pairing-codes',
      tags: ['Terminals API'],
      summary: 'List terminal pairing codes',
      description:
        '> ℹ️ **Test mode**\n>\n> This endpoint currently does not support test mode yet.\n\nReturns your pairing codes: `active`, `expired`, and `revoked`. Results are paginated.\n\nWe keep a pairing code for one month after it is revoked or expires, then delete it. Deleted codes drop out of\nthis list. Active pairing codes are never deleted.',
      successDescription:
        'A list of terminal pairing code objects. For a complete reference of the terminal pairing code object, refer to\nthe [Get terminal pairing code endpoint](terminals-get-pairing-code) documentation.',
    })
    .input(
      v.object({
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        profileId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['pfl_QkEhN94Ba'] }))),
      }),
    ),
  postV2TerminalsPairingCodes: oc
    .route({
      method: 'POST',
      path: '/v2/terminals/pairing-codes',
      tags: ['Terminals API'],
      summary: 'Request terminal pairing code',
      description:
        '> ℹ️ **Test mode**\n>\n> This endpoint currently does not support test mode yet.\n\nRequest a pairing code to onboard a point-of-sale terminal.\n\nThe response includes a human-readable `code` for manual entry on the terminal, and a QR Code as a\nbase64 encoded SVG data URI for scanning if you specify the query parameter `include` with value `details.qrCode`.\n\nPairing codes expire after 90 days (see `expiresAt`) and can be used multiple times.',
      successStatus: 201,
      successDescription: 'The requested terminal pairing code object.',
    })
    .input(
      v.object({
        include: v.optional(v.nullable(v.string())),
        profileId: v.pipe(
          v.string(),
          v.description('The ID of the profile to pair the terminal with.'),
          v.metadata({ examples: ['pfl_jA9bC4DkFj3G'] }),
        ),
      }),
    ),
  getV2TerminalsPairingCodesPairingCodeId: oc
    .route({
      method: 'GET',
      path: '/v2/terminals/pairing-codes/{pairingCodeId}',
      tags: ['Terminals API'],
      summary: 'Get terminal pairing code',
      description:
        '> ℹ️ **Test mode**\n>\n> This endpoint currently does not support test mode yet.\n\nGet a pairing code to onboard a point-of-sale terminal.\n\nThe response includes a human-readable `code` for manual entry on the terminal and, optionally, a QR Code as a\nbase64 encoded SVG data URI when you use the `include` query parameter with value `details.qrCode`.\n\nWe keep a pairing code for one month after it is revoked or expires, then delete it. Once deleted, this endpoint\nreturns a 404. Active pairing codes are never deleted.',
      successDescription: 'The requested terminal pairing code object.',
    })
    .input(
      v.object({
        pairingCodeId: TerminalPairingCodeTokenSchema,
        include: v.optional(v.nullable(v.string())),
      }),
    ),
  deleteV2TerminalsPairingCodesPairingCodeId: oc
    .route({
      method: 'DELETE',
      path: '/v2/terminals/pairing-codes/{pairingCodeId}',
      tags: ['Terminals API'],
      summary: 'Revoke terminal pairing code',
      description:
        '> ℹ️ **Test mode**\n>\n> This endpoint currently does not support test mode yet.\n\nRevoke a pairing code, preventing the onboarding of new point-of-sale terminals.\n\nTerminals that have already paired with this code are not affected.\n\nWe keep a revoked pairing code for one month, then delete it. Once deleted, this endpoint returns a 404.',
      successDescription: 'The revoked terminal pairing code object.',
    })
    .input(v.object({ pairingCodeId: TerminalPairingCodeTokenSchema })),
  getV2PaymentsPaymentIdDisputes: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{paymentId}/disputes',
      tags: ['Disputes API'],
      summary: 'List payment disputes',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nReturns disputes linked to a payment.',
      successDescription: 'A list of disputes linked to the payment.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        from: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  getV2Disputes: oc
    .route({
      method: 'GET',
      path: '/v2/disputes',
      tags: ['Disputes API'],
      summary: 'List disputes',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nReturns disputes for the authenticated merchant. Filter by status or payment ID, or sort by response deadline.\nFor update-time synchronization, sort by `updatedAt` in ascending order and follow each next link unchanged.\nPages can repeat disputes. This is an at-least-once scan, not an exactly-once change feed.',
      successDescription: 'A list of dispute objects.',
    })
    .input(
      v.object({
        from: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        status: v.optional(DisputeStatusSchema),
        paymentId: v.optional(PaymentTokenSchema),
        'sort[responseDueBefore]': v.optional(DisputeSortResponseDueBeforeSchema),
        'sort[updatedAt]': v.optional(DisputeSortUpdatedAtSchema),
        updatedSince: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2026-01-15T10:30:00Z'] }),
          ),
        ),
        cursor: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['opaque-cursor-value'] })),
        ),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2DisputesDisputeId: oc
    .route({
      method: 'GET',
      path: '/v2/disputes/{disputeId}',
      tags: ['Disputes API'],
      summary: 'Get dispute',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nReturns details about a dispute, including its status, reason, amount, related payment, and requested embeds.',
      successDescription: 'The dispute object.',
    })
    .input(
      v.object({
        disputeId: DisputeTokenSchema,
        embed: v.optional(DisputeEmbedSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2DisputesDisputeIdDefenses: oc
    .route({
      method: 'GET',
      path: '/v2/disputes/{disputeId}/defenses',
      tags: ['Disputes API'],
      summary: 'List defenses',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nReturns defenses submitted for a dispute. Each defense contains the merchant's explanation and evidence.",
      successDescription: 'A list of dispute defense objects.',
    })
    .input(
      v.object({
        disputeId: DisputeTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        from: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] })),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    ),
  postV2DisputesDisputeIdDefenses: oc
    .route({
      method: 'POST',
      path: '/v2/disputes/{disputeId}/defenses',
      tags: ['Disputes API'],
      summary: 'Create defense',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nSubmits a defense for a dispute. The API stores the defense before it submits the defense to the payment provider\nasynchronously. Reuse the same idempotency key when you retry a request.',
      successStatus: 202,
      successDescription:
        'The defense was accepted and queued for submission to the payment provider.',
    })
    .input(
      v.object({
        disputeId: DisputeTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description('Additional information about the defense.'),
            v.metadata({
              examples: ['Customer received the product and used it before disputing.'],
            }),
          ),
        ),
        evidence: v.pipe(
          v.pipe(
            v.array(
              v.object({
                fileId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description('The ID of an uploaded evidence file.'),
                  v.metadata({ examples: ['file_1A2B3C4D5E'] }),
                ),
                description: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                    v.description('A short description of the evidence.'),
                    v.metadata({ examples: ['Shipping confirmation'] }),
                  ),
                ),
                type: EvidenceTypeSchema,
              }),
            ),
            v.maxLength(50),
          ),
          v.metadata({
            examples: [
              [
                {
                  fileId: 'file_1A2B3C4D5E',
                  description: 'Shipping confirmation',
                  type: 'shipping-proof',
                },
              ],
            ],
          }),
        ),
      }),
    ),
  postV2DisputesDisputeIdResolutions: oc
    .route({
      method: 'POST',
      path: '/v2/disputes/{disputeId}/resolutions',
      tags: ['Disputes API'],
      summary: 'Create dispute resolution',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nAccepting the loss is an available action for a dispute.\n\nAccepting the loss means that you have no evidence to submit and acknowledge the dispute as lost.\n\nThe dispute status changes to `lost`. The payment provider may create a chargeback or confirm an existing\nchargeback.\n\nThe API processes this request synchronously. The action is irreversible.\nReuse the same idempotency key when you retry a request.',
      successStatus: 204,
      successDescription: 'The loss was accepted. No content is returned.',
    })
    .input(
      v.object({
        disputeId: DisputeTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        type: ResolutionTypeSchema,
      }),
    ),
  getV2DisputesDisputeIdDefensesDefenseId: oc
    .route({
      method: 'GET',
      path: '/v2/disputes/{disputeId}/defenses/{defenseId}',
      tags: ['Disputes API'],
      summary: 'Get defense',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nRetrieves the details of a specific defense, including all evidence and the merchant's explanation. Useful for\nreviewing previously submitted responses to a dispute.",
      successDescription: 'The dispute defense object.',
    })
    .input(
      v.object({
        disputeId: DisputeTokenSchema,
        defenseId: DisputeDefenseTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2Files: oc
    .route({
      method: 'GET',
      path: '/v2/files',
      tags: ['Files API'],
      summary: 'List files',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n> At present, file uploads and downloads are only supported for dispute evidence.\n\nRetrieves a list of files uploaded to the platform.',
      successDescription: 'A list of file objects.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        from: v.optional(v.nullable(v.string())),
        purpose: v.optional(FilePurposeSchema),
      }),
    ),
  postV2Files: oc.route({
    method: 'POST',
    path: '/v2/files',
    tags: ['Files API'],
    summary: 'Upload file',
    description:
      '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n> At present, file uploads and downloads are only supported for dispute evidence.\n\nUploads a file to the platform. The file must be sent as multipart/form-data and comply with RFC 2388.\nCurrently, only files with the purpose `dispute-evidence` are accepted.',
    successStatus: 201,
    successDescription: 'The file object.',
  }),
  getV2FilesFileId: oc
    .route({
      method: 'GET',
      path: '/v2/files/{fileId}',
      tags: ['Files API'],
      summary: 'Get file',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n> At present, file uploads and downloads are only supported for dispute evidence.\n\nRetrieves the details of a previously uploaded file.',
      successDescription: 'The file details.',
    })
    .input(v.object({ fileId: FileTokenSchema })),
  getV2PaymentsPaymentIdRoutes: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{paymentId}/routes',
      tags: ['Delayed Routing API'],
      summary: 'List payment routes',
      description: 'Retrieve a list of all routes created for a specific payment.',
      successDescription: 'A list of route objects.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2PaymentsPaymentIdRoutes: oc
    .route({
      method: 'POST',
      path: '/v2/payments/{paymentId}/routes',
      tags: ['Delayed Routing API'],
      summary: 'Create a delayed route',
      description:
        'Create a route for a specific payment.\nThe routed amount is credited to the account of your customer.',
      successStatus: 201,
      successDescription: 'The route object.',
    })
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        amount: AmountSchema,
        destination: v.pipe(
          v.object({
            type: RouteDestinationTypeSchema,
            organizationId: v.pipe(
              OrganizationTokenSchema,
              v.description(
                'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
              ),
            ),
          }),
          v.description('The destination of the route.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Description shown in reports.'),
            v.metadata({ examples: ['Payment for Order #12345'] }),
          ),
        ),
      }),
    ),
  getV2PaymentsPaymentIdRoutesRouteId: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{paymentId}/routes/{routeId}',
      tags: ['Delayed Routing API'],
      summary: 'Get a delayed route',
      description: 'Retrieve a single route created for a specific payment.',
      successDescription: 'The route object.',
    })
    .input(v.object({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema })),
  getV2Customers: oc
    .route({
      method: 'GET',
      path: '/v2/customers',
      tags: ['Customers API'],
      summary: 'List customers',
      description: 'Retrieve a list of all customers.\n\nThe results are paginated.',
      successDescription: 'A list of customer objects.',
    })
    .input(
      v.object({
        from: v.optional(CustomerTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2Customers: oc
    .route({
      method: 'POST',
      path: '/v2/customers',
      tags: ['Customers API'],
      summary: 'Create customer',
      description:
        'Creates a simple minimal representation of a customer. Payments, recurring mandates, and subscriptions can be linked\nto this customer object, which simplifies management of recurring payments.\n\nOnce registered, customers will also appear in your Mollie dashboard.',
      successStatus: 201,
      successDescription: 'The newly created customer object.',
    })
    .input(EntityCustomerSchema),
  getV2CustomersCustomerId: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}',
      tags: ['Customers API'],
      summary: 'Get customer',
      description: 'Retrieve a single customer by its ID.',
      successDescription: 'The customer object.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2CustomersCustomerId: oc
    .route({
      method: 'DELETE',
      path: '/v2/customers/{customerId}',
      tags: ['Customers API'],
      summary: 'Delete customer',
      description:
        'Delete a customer. All mandates and subscriptions created for this customer will be canceled as well.',
      successStatus: 204,
      successDescription: 'An empty response.',
    })
    .input(v.object({ customerId: CustomerTokenSchema, testmode: v.optional(TestmodeSchema) })),
  patchV2CustomersCustomerId: oc
    .route({
      method: 'PATCH',
      path: '/v2/customers/{customerId}',
      tags: ['Customers API'],
      summary: 'Update customer',
      description:
        'Update an existing customer.\n\nFor an in-depth explanation of each parameter, refer to the [Create customer](create-customer) endpoint.',
      successDescription: 'The updated customer object.',
    })
    .input(v.object({ customerId: CustomerTokenSchema })),
  getV2CustomersCustomerIdPayments: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/payments',
      tags: ['Customers API'],
      summary: 'List customer payments',
      description: 'Retrieve all payments linked to the customer.',
      successDescription: 'A list of payment objects.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        from: v.optional(PaymentTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        profileId: v.optional(ProfileTokenSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2CustomersCustomerIdPayments: oc
    .route({
      method: 'POST',
      path: '/v2/customers/{customerId}/payments',
      tags: ['Customers API'],
      summary: 'Create customer payment',
      description:
        'Creates a payment for the customer.\n\nLinking customers to payments enables you to:\n\n* Keep track of payment preferences for your customers\n* Allow your customers to charge a previously used credit card with a single click in our hosted checkout\n* Improve payment insights in the Mollie dashboard\n* Use recurring payments\n\nThis endpoint is effectively an alias of the [Create payment endpoint](create-payment) with the `customerId`\nparameter predefined.',
      successStatus: 201,
      successDescription: 'The newly created payment object.',
    })
    .input(v.object({ customerId: CustomerTokenSchema })),
  getV2CustomersCustomerIdMandates: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/mandates',
      tags: ['Mandates API'],
      summary: 'List mandates',
      description: 'Retrieve a list of all mandates.\n\nThe results are paginated.',
      successDescription: 'A list of mandate objects.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        from: v.optional(MandateTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        scopes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MandateScopesSchema),
          ),
        ),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2CustomersCustomerIdMandates: oc
    .route({
      method: 'POST',
      path: '/v2/customers/{customerId}/mandates',
      tags: ['Mandates API'],
      summary: 'Create mandate',
      description:
        "Create a mandate for a specific customer. Mandates allow you to charge a customer's card, PayPal account or bank\naccount recurrently.\n\nIt is only possible to create mandates for IBANs and PayPal billing agreements with this endpoint. To create\nmandates for cards, your customers need to perform a 'first payment' with their card.",
      successStatus: 201,
      successDescription: 'The newly created mandate object.',
    })
    .input(v.object({ customerId: CustomerTokenSchema })),
  getV2CustomersCustomerIdMandatesMandateId: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/mandates/{mandateId}',
      tags: ['Mandates API'],
      summary: 'Get mandate',
      description:
        "Retrieve a single mandate by its ID. Depending on the type of mandate, the object will contain the customer's bank\naccount details, card details, or PayPal account details.",
      successDescription: 'The mandate object.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        mandateId: MandateTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2CustomersCustomerIdMandatesMandateId: oc
    .route({
      method: 'DELETE',
      path: '/v2/customers/{customerId}/mandates/{mandateId}',
      tags: ['Mandates API'],
      summary: 'Revoke mandate',
      description:
        "Revoke a customer's mandate. You will no longer be able to charge the customer's bank account or card with this\nmandate, and all connected subscriptions will be canceled.",
      successStatus: 204,
      successDescription: 'An empty response.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        mandateId: MandateTokenSchema,
        testmode: v.optional(TestmodeSchema),
      }),
    ),
  getV2CustomersCustomerIdSubscriptions: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/subscriptions',
      tags: ['Subscriptions API'],
      summary: 'List customer subscriptions',
      description: 'Retrieve all subscriptions of a customer.\n\nThe results are paginated.',
      successDescription: 'A list of subscription objects.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        from: v.optional(SubscriptionTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2CustomersCustomerIdSubscriptions: oc
    .route({
      method: 'POST',
      path: '/v2/customers/{customerId}/subscriptions',
      tags: ['Subscriptions API'],
      summary: 'Create subscription',
      description:
        'With subscriptions, you can schedule recurring payments to take place at regular intervals.\n\nFor example, by simply specifying an `amount` and an `interval`, you can create an endless subscription to charge a\nmonthly fee, until you cancel the subscription.\n\nOr, you could use the times parameter to only charge a limited number of times, for example to split a big\ntransaction in multiple parts.\n\nA few example usages:\n\n`amount[currency]="EUR"` `amount[value]="5.00"` `interval="2 weeks"`\nYour customer will be charged €5 once every two weeks.\n\n`amount[currency]="EUR"` `amount[value]="20.00"` `interval="1 day" times=5`\nYour customer will be charged €20 every day, for five consecutive days.\n\n`amount[currency]="EUR"` `amount[value]="10.00"` `interval="1 month"`\n`startDate="2018-04-30"`\nYour customer will be charged €10 on the last day of each month, starting in April 2018.',
      successStatus: 201,
      successDescription: 'The newly created subscription object.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
            ),
            v.metadata({ examples: ['subscription'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            SubscriptionTokenSchema,
            v.description(
              'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mode: v.optional(ModeSchema),
        status: v.optional(v.pipe(SubscriptionStatusSchema, v.metadata({ readOnly: true }))),
        amount: v.optional(AmountSchema),
        times: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
            ),
            v.metadata({ examples: [6] }),
          ),
        ),
        timesRemaining: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Number of payments left for the subscription.'),
            v.metadata({ examples: [5], readOnly: true }),
          ),
        ),
        interval: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+ (days?|weeks?|months?)$/)),
            v.description(
              'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
            ),
            v.metadata({ examples: ['2 days'] }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date of the subscription in `YYYY-MM-DD` format.'),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        nextPaymentDate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
            ),
            v.metadata({ examples: ['2025-01-01'], readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
            ),
            v.metadata({ examples: ['Subscription of streaming channel'] }),
          ),
        ),
        method: v.optional(SubscriptionMethodSchema),
        applicationFee: v.optional(
          v.pipe(
            v.object({
              amount: AmountSchema,
              description: v.pipe(v.string(), v.metadata({ examples: ['Platform fee'] })),
            }),
            v.description(
              'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
            ),
          ),
        ),
        metadata: v.optional(MetadataSchema),
        webhookUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
            ),
            v.metadata({ examples: ['https://example.com/webhook'] }),
          ),
        ),
        mandateId: v.optional(MandateTokenSchema),
        createdAt: v.optional(CreatedAtSchema),
        canceledAt: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
            ),
            v.metadata({ examples: ['2025-01-01T13:10:19+00:00'], readOnly: true }),
          ),
        ),
        profileId: v.optional(
          v.pipe(
            v.pipe(
              ProfileTokenSchema,
              v.description(
                'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
              ),
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        testmode: v.optional(TestmodeCreateSchema),
        _links: v.optional(
          v.pipe(
            v.object({
              self: UrlSchema,
              customer: v.pipe(
                UrlSchema,
                v.description(
                  'The API resource URL of the [customer](get-customer) this subscription was created for.',
                ),
              ),
              mandate: v.optional(
                v.pipe(
                  UrlNullableSchema,
                  v.description(
                    'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
                  ),
                ),
              ),
              profile: v.pipe(
                UrlSchema,
                v.description(
                  'The API resource URL of the [profile](get-profile) this subscription was created for.',
                ),
              ),
              payments: v.optional(
                v.pipe(
                  UrlNullableSchema,
                  v.description(
                    'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
                  ),
                ),
              ),
              documentation: UrlSchema,
            }),
            v.description(
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    ),
  getV2CustomersCustomerIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/subscriptions/{subscriptionId}',
      tags: ['Subscriptions API'],
      summary: 'Get subscription',
      description: 'Retrieve a single subscription by its ID and the ID of its parent customer.',
      successDescription: 'The subscription object.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2CustomersCustomerIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/v2/customers/{customerId}/subscriptions/{subscriptionId}',
      tags: ['Subscriptions API'],
      summary: 'Cancel subscription',
      description:
        'Cancel an existing subscription. Canceling a subscription has no effect on the mandates of the customer.',
      successDescription:
        'The updated subscription object with status `canceled`. For a complete reference of the subscription object,\nrefer to the [Get subscription endpoint](get-subscription) documentation.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        testmode: v.optional(TestmodeSchema),
      }),
    ),
  patchV2CustomersCustomerIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'PATCH',
      path: '/v2/customers/{customerId}/subscriptions/{subscriptionId}',
      tags: ['Subscriptions API'],
      summary: 'Update subscription',
      description:
        'Update an existing subscription.\n\nCanceled subscriptions cannot be updated.\n\nFor an in-depth explanation of each parameter, refer to the [Create subscription](create-subscription) endpoint.',
      successDescription: 'The updated subscription object.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        amount: v.optional(AmountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
            ),
            v.metadata({ examples: ['Subscription of streaming channel'] }),
          ),
        ),
        interval: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d+ (days?|weeks?|months?)$/)),
            v.description(
              'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
            ),
            v.metadata({ examples: ['1 months'] }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.description('The start date of the subscription in `YYYY-MM-DD` format.'),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        times: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
            ),
            v.metadata({ examples: [6] }),
          ),
        ),
        metadata: v.optional(MetadataSchema),
        webhookUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
            ),
            v.metadata({ examples: ['https://example.com/webhook'] }),
          ),
        ),
        mandateId: v.optional(MandateTokenSchema),
        testmode: v.optional(TestmodePatchSchema),
      }),
    ),
  getV2Subscriptions: oc
    .route({
      method: 'GET',
      path: '/v2/subscriptions',
      tags: ['Subscriptions API'],
      summary: 'List all subscriptions',
      description:
        'Retrieve all subscriptions initiated across all your customers.\n\nThe results are paginated.',
      successDescription: 'A list of subscription objects.',
    })
    .input(
      v.object({
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        profileId: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['pfl_QkEhN94Ba'] })),
        ),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2CustomersCustomerIdSubscriptionsSubscriptionIdPayments: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customerId}/subscriptions/{subscriptionId}/payments',
      tags: ['Subscriptions API'],
      summary: 'List subscription payments',
      description:
        'Retrieve all payments of a specific subscription.\n\nThe results are paginated.',
      successDescription: 'A list of payment objects.',
    })
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        from: v.optional(PaymentTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        profileId: v.optional(ProfileTokenSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2SalesInvoices: oc
    .route({
      method: 'GET',
      path: '/v2/sales-invoices',
      tags: ['Sales Invoices API'],
      summary: 'List sales invoices',
      description:
        'Retrieve a list of all sales invoices created through the API.\n\nThe results are paginated.',
      successDescription:
        'A list of sales invoice objects. For a complete reference of the sales invoice object, refer to the\n[Get sales invoice endpoint](get-sales-invoice) documentation.',
    })
    .input(
      v.object({
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2SalesInvoices: oc
    .route({
      method: 'POST',
      path: '/v2/sales-invoices',
      tags: ['Sales Invoices API'],
      summary: 'Create sales invoice',
      description:
        'With the Sales Invoice API you can generate sales invoices to send to your customers.',
      successStatus: 201,
      successDescription:
        'The newly created invoice object. For a complete reference of the invoice object, refer to the\n[Get sales invoice endpoint](get-sales-invoice) documentation.',
    })
    .input(SalesInvoiceRequestSchema),
  getV2SalesInvoicesSalesInvoiceId: oc
    .route({
      method: 'GET',
      path: '/v2/sales-invoices/{salesInvoiceId}',
      tags: ['Sales Invoices API'],
      summary: 'Get sales invoice',
      description: 'Retrieve a single sales invoice by its ID.',
      successDescription: 'The Sales Invoice object.',
    })
    .input(
      v.object({
        salesInvoiceId: SalesInvoiceTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2SalesInvoicesSalesInvoiceId: oc
    .route({
      method: 'DELETE',
      path: '/v2/sales-invoices/{salesInvoiceId}',
      tags: ['Sales Invoices API'],
      summary: 'Delete sales invoice',
      description:
        'Sales invoices which are in status `draft` can be deleted. For all other statuses, please use the\n[Update sales invoice](update-sales-invoice) endpoint instead.',
      successStatus: 204,
      successDescription: 'An empty response.',
    })
    .input(
      v.object({ salesInvoiceId: SalesInvoiceTokenSchema, testmode: v.optional(TestmodeSchema) }),
    ),
  patchV2SalesInvoicesSalesInvoiceId: oc
    .route({
      method: 'PATCH',
      path: '/v2/sales-invoices/{salesInvoiceId}',
      tags: ['Sales Invoices API'],
      summary: 'Update sales invoice',
      description:
        'Certain details of an existing sales invoice can be updated. For `draft` it is all values listed below, but for\nstatuses `paid` and `issued` there are certain additional requirements (`paymentDetails` and `emailDetails`,\nrespectively).',
      successDescription: 'The sales invoice object.',
    })
    .input(v.object({ salesInvoiceId: SalesInvoiceTokenSchema })),
  getV2BusinessAccountsAccounts: oc
    .route({
      method: 'GET',
      path: '/v2/business-accounts/accounts',
      tags: ['Accounts API'],
      summary: 'List business accounts',
      description:
        '> 🔐 **Request signing required**\n>\n> Signature enforcement is mandatory for Direct Customer API users for `live` mode requests.\n>\n> Sign every request with the `X-Client-Signature` and `X-Client-Signed-At` headers.\n>\n> [Learn how to sign requests](https://docs.mollie.com/reference/request-signing)\n\nRetrieve all business accounts for the authenticated organization.\n\nThe results are paginated.',
      successDescription: 'A list of business account objects.',
    })
    .input(
      v.object({
        iban: v.optional(v.pipe(v.string(), v.metadata({ examples: ['NL95MLLE1234567890'] }))),
        from: v.optional(BusinessAccountTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2BusinessAccountsAccounts: oc
    .route({
      method: 'POST',
      path: '/v2/business-accounts/accounts',
      tags: ['Accounts API'],
      summary: 'Create business account',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\n> 🔐 **Request signing required**\n>\n> Signature enforcement is mandatory for Direct Customer API users for `live` mode requests.\n>\n> Sign every request with the `X-Client-Signature` and `X-Client-Signed-At` headers.\n>\n> [Learn how to sign requests](https://docs.mollie.com/reference/request-signing)\n\nCreate a new business account for the authenticated organization.\n\nThe response contains the newly created business account.\n\nEach organization can have up to 5 active business accounts. Need more? [Contact us](https://www.mollie.com/contact)\nand we'll help you out.",
      successStatus: 201,
      successDescription: 'The newly created business account object.',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
          v.description('The name of the business account, as shown to the account holder.'),
          v.metadata({ examples: ['Main Checking Account'] }),
        ),
        currency: AccountCurrencySchema,
        testmode: v.optional(OauthTestmodeCreateSchema),
      }),
    ),
  getV2BusinessAccountsAccountsBusinessAccountId: oc
    .route({
      method: 'GET',
      path: '/v2/business-accounts/accounts/{businessAccountId}',
      tags: ['Accounts API'],
      summary: 'Get business account',
      description:
        '> 🔐 **Request signing required**\n>\n> Signature enforcement is mandatory for Direct Customer API users for `live` mode requests.\n>\n> Sign every request with the `X-Client-Signature` and `X-Client-Signed-At` headers.\n>\n> [Learn how to sign requests](https://docs.mollie.com/reference/request-signing)\n\nRetrieve a single business account object by its account ID. This allows you to check the current status,\nbalance, and account details.',
      successDescription: 'The business account object.',
    })
    .input(
      v.object({
        businessAccountId: BusinessAccountTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2BusinessAccountsAccountsBusinessAccountIdTransactions: oc
    .route({
      method: 'GET',
      path: '/v2/business-accounts/accounts/{businessAccountId}/transactions',
      tags: ['Accounts API'],
      summary: 'List transactions',
      description:
        '> 🔐 **Request signing required**\n>\n> Signature enforcement is mandatory for Direct Customer API users for `live` mode requests.\n>\n> Sign every request with the `X-Client-Signature` and `X-Client-Signed-At` headers.\n>\n> [Learn how to sign requests](https://docs.mollie.com/reference/request-signing)\n\nRetrieve all transactions for a specific business account.\n\nThe results are paginated.',
      successDescription: 'A list of transaction objects.',
    })
    .input(
      v.object({
        businessAccountId: BusinessAccountTokenSchema,
        creditDebitIndicator: v.optional(CreditDebitIndicatorSchema),
        processedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-02-01T00:00:00+00:00'] }),
          ),
        ),
        processedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-02-26T23:59:59+00:00'] }),
          ),
        ),
        from: v.optional(BusinessAccountTransactionTokenSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionId: oc
    .route({
      method: 'GET',
      path: '/v2/business-accounts/accounts/{businessAccountId}/transactions/{transactionId}',
      tags: ['Accounts API'],
      summary: 'Get transaction',
      description:
        '> 🔐 **Request signing required**\n>\n> Signature enforcement is mandatory for Direct Customer API users for `live` mode requests.\n>\n> Sign every request with the `X-Client-Signature` and `X-Client-Signed-At` headers.\n>\n> [Learn how to sign requests](https://docs.mollie.com/reference/request-signing)\n\nRetrieve a single transaction object by its transaction ID. This allows you to check the details,\namount, counterparty, and balance impact of a specific transaction.',
      successDescription: 'The transaction object.',
    })
    .input(
      v.object({
        businessAccountId: BusinessAccountTokenSchema,
        transactionId: BusinessAccountTransactionTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2BusinessAccountsTransfers: oc
    .route({
      method: 'POST',
      path: '/v2/business-accounts/transfers',
      tags: ['Transfers API'],
      summary: 'Create transfer',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nCreate a SEPA Credit Transfer from your Mollie Business Account.\n\nTo initiate a transfer, you must provide the transfer scheme, the amount, the debtor IBAN (your Mollie Business\nAccount IBAN), and the creditor (recipient) details.\n\nEach request must include an `Idempotency-Key` header to prevent duplicate transfers, and must be signed using the\n`X-Client-Signature` and `X-Client-Signed-At` headers.\n\n### Simulating transfer scenarios in test mode\n\nIn test mode, you can simulate various transfer scenarios by adjusting the transfer amount. This allows you to\nmimic the typical status progression of a real-world transfer. Note that a transfer's progression will stop once\nit reaches a final status: `blocked`, `failed`, `processed`, or `returned`.\n\n| Amount  | Scenario                                            | Webhook sequence                                                                                                                                                   |\n|---------|-----------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| `11.00` | Transfer initiated, pending review by Mollie        | `business-account-transfer.requested` → `business-account-transfer.initiated` → `business-account-transfer.pending-review`                                         |\n| `12.00` | Transfer initiated, blocked by Mollie               | `business-account-transfer.requested` → `business-account-transfer.initiated` → `business-account-transfer.pending-review` → `business-account-transfer.blocked`   |\n| `13.00` | Transfer initiated, failed on scheme submission     | `business-account-transfer.requested` → `business-account-transfer.initiated` → `business-account-transfer.failed`                                                 |\n| `14.00` | Transfer processed, then returned by receiving bank | `business-account-transfer.requested` → `business-account-transfer.initiated` → `business-account-transfer.processed` → `business-account-transfer.returned`       |\n| Other   | Default: transfer is processed                      | `business-account-transfer.requested` → `business-account-transfer.initiated` → `business-account-transfer.processed`                                              |",
      successStatus: 201,
      successDescription: 'The newly created transfer object.',
    })
    .input(TransferRequestSchema),
  getV2BusinessAccountsTransfersBusinessAccountsTransferId: oc
    .route({
      method: 'GET',
      path: '/v2/business-accounts/transfers/{businessAccountsTransferId}',
      tags: ['Transfers API'],
      summary: 'Get transfer',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nRetrieve a single transfer object by its transfer ID. This allows you to check the current status\nand details of a previously created transfer.',
      successDescription: 'The transfer object.',
    })
    .input(
      v.object({
        businessAccountsTransferId: BusinessAccountTransferTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2BusinessAccountsPayeeVerifications: oc
    .route({
      method: 'POST',
      path: '/v2/business-accounts/payee-verifications',
      tags: ['Verify Payee API'],
      summary: 'Verify Payee',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nPerform a Verification of Payee (VoP) check. This allows you to verify the account holder name against the\nrecords held by the receiving bank before initiating a transfer.\n\nThe verification result indicates whether the provided name matches, closely matches, or does not match the\nname on file at the receiving bank. This helps prevent misdirected payments.\n\n### Simulating verification scenarios in test mode\n\nIn test mode, you can simulate various verification outcomes by adjusting the creditor name in the\n`creditorBankAccount.accountHolderName` property. This allows you to test all possible Verification of Payee\nresults without needing special properties. The names are case insensitive.\n\n| Account holder name                    | Scenario                                      | Verification result | Suggested name |\n|----------------------------------------|-----------------------------------------------|---------------------|----------------|\n| `John Close Match`                     | Name closely matches the bank records          | `close-match`       | `John Match`   |\n| `John No Match`                        | Name does not match the bank records           | `no-match`          | —              |\n| `John Unavailable`                     | Verification is not available                  | `not-available`     | —              |\n| Any other name                         | Default: name matches the bank records         | `match`             | —              |',
      successDescription: 'The verification result object.',
    })
    .input(VerificationOfPayeeRequestSchema),
  getV2BusinessAccountsDraftTransfers: oc
    .route({
      method: 'GET',
      path: '/v2/business-accounts/draft-transfers',
      tags: ['Draft Transfers API'],
      summary: 'List draft transfers',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nRetrieves a list of draft transfers created via this API for the organization.\n\nThe results are paginated.\n\nIn test mode, this returns synthetic draft transfers only, not your real data.',
      successDescription: 'A list of draft transfer objects.',
    })
    .input(
      v.object({
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        status: v.optional(DraftTransferStatusSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2BusinessAccountsDraftTransfers: oc
    .route({
      method: 'POST',
      path: '/v2/business-accounts/draft-transfers',
      tags: ['Draft Transfers API'],
      summary: 'Create draft transfer',
      description:
        "> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nCreates a draft transfer. The draft transfer immediately enters `pending-review` and appears in the\ninitiator's queue in Mollie Apps. It carries no legal weight and moves no funds until a human initiator\napproves it there.\n\n### Test mode\n\nCreating a draft transfer always returns a synthetic draft in `pending-review` status, using synthetic data,\nsame as in live mode. No real funds move and nothing is sent to Mollie Apps.\n\nEditing a draft transfer after creation is not supported via the API. Instead, depending on the amount, you\ncan simulate different outcomes for the initiator's decision at creation time:\n\n| Amount  | Simulated outcome                                    | Webhook sequence                                                                                  |\n|---------|-------------------------------------------------------|----------------------------------------------------------------------------------------------------|\n| `13.00` | Declined by the initiator, with a free-text reason     | `business-account-draft-transfer.created` → `business-account-draft-transfer.declined`             |\n| `14.00` | Approved                                               | `business-account-draft-transfer.created` → `business-account-draft-transfer.approved`             |\n| Other   | Default behavior (pending review)                      | `business-account-draft-transfer.created`                                                          |\n\nThe webhooks fire asynchronously, with a short delay between them to mimic real timing. [Get](get-draft-transfer)\nand [list](list-draft-transfers) reflect the simulated outcome once it lands.\n\nCancelling (via `DELETE`) is unaffected by the amount: it always transitions the draft to `declined` with\n`statusReason.code` set to `deleted-by-creator`, the same as in live mode.",
      successStatus: 201,
      successDescription: 'The newly created draft transfer object.',
    })
    .input(CreateDraftTransferRequestSchema),
  getV2BusinessAccountsDraftTransfersDraftTransferId: oc
    .route({
      method: 'GET',
      path: '/v2/business-accounts/draft-transfers/{draftTransferId}',
      tags: ['Draft Transfers API'],
      summary: 'Get draft transfer',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nRetrieves a single draft transfer by its identifier.\n\nOnly draft transfers created via this API are visible via this endpoint. Draft transfers created in Mollie\nApps return a `404`, even though they appear in the [list endpoint](list-draft-transfers).\n\nIn test mode, this returns synthetic data only, not your real draft transfer. See [Create draft\ntransfer](create-draft-transfer) for how to simulate `approved` and `declined` outcomes.',
      successDescription: 'The draft transfer object.',
    })
    .input(
      v.object({
        draftTransferId: DraftTransferTokenSchema,
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2BusinessAccountsDraftTransfersDraftTransferId: oc
    .route({
      method: 'DELETE',
      path: '/v2/business-accounts/draft-transfers/{draftTransferId}',
      tags: ['Draft Transfers API'],
      summary: 'Cancel draft transfer',
      description:
        '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nCancels a draft transfer created via this API. Transitions the draft transfer to `declined` with\n`statusReason.code` set to `deleted-by-creator`.\n\nOnly draft transfers created via this API, and still in `pending-review`, can be cancelled this way. A\n`422` is returned if the initiator has already started approving it.\n\nIn test mode, this always returns a synthetic `declined` draft. See [Create draft\ntransfer](create-draft-transfer) for how to simulate `approved` and `declined` outcomes.',
      successDescription: 'The cancelled (declined) draft transfer object.',
    })
    .input(
      v.object({ draftTransferId: DraftTransferTokenSchema, testmode: v.optional(TestmodeSchema) }),
    ),
  getV2Payouts: oc
    .route({
      method: 'GET',
      path: '/v2/payouts',
      tags: ['Payouts API'],
      summary: 'List payouts',
      description:
        "Retrieve a list of all payouts for your organization, including payouts initiated automatically by the\nbalance's payout schedule and payouts requested via the API or dashboard.\n\nOnly payouts created on or after April 1st, 2026 are returned.\n\nThe results are paginated. Use the `from` query parameter together with `_links.next` to iterate through\nthe full result set.",
      successDescription:
        'A list of payout objects. For a complete reference of the payout object, refer to the\n[Get payout endpoint](get-payout) documentation.',
    })
    .input(
      v.object({
        balanceId: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^bal_.+/))),
            v.metadata({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
          ),
        ),
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  postV2Payouts: oc
    .route({
      method: 'POST',
      path: '/v2/payouts',
      tags: ['Payouts API'],
      summary: 'Create payout',
      description:
        "Request a payout from one of your balances to the balance's configured bank account.\n\nThe payout will be executed on the next scheduled business day. If no `amount` is specified, the full available\nbalance minus any configured balance reserve is paid out.\n\nOnce the payout is created with status `requested`, you can cancel it via the\n[Cancel payout](cancel-payout) endpoint, up until the payout moves to `initiated`.\n\nCreating a payout via the API automatically sets the balance's `transferFrequency` to `never`,\npausing any previously configured automatic settlement schedule. To resume automatic settlements,\nupdate the transfer frequency via the dashboard.\n\n### Webhooks\n\nSubscribe to the following webhook events to track payout status changes. See the\n[Webhook Subscriptions API](list-webhooks) for details on subscribing.\n\n| Event | Description |\n|---|---|\n| `payout.initiated` | The payout is being executed and funds are reserved. |\n| `payout.processing-at-bank` | The payout has been submitted to the bank. |\n| `payout.completed` | The payout has been sent to the destination bank account. |\n| `payout.canceled` | The payout was canceled via the API before being submitted to the bank. |\n| `payout.failed` | The payout failed after creation, including bank rejections and post-submission cancellations. |\n\n### Payout failure reasons\n\nA payout request may fail immediately if one of the following conditions applies:\n\n- A payout is already scheduled for the next business day for this balance.\n- The balance has insufficient funds.\n- The balance is not active.\n- Payouts are blocked for this organization.\n- The balance has queued refunds.\n- One of the organization's balances is below the negative balance threshold.\n- The payout destination (bank account) is invalid or not configured.",
      successStatus: 201,
      successDescription: 'The newly created payout object.',
    })
    .input(PayoutRequestSchema),
  getV2PayoutsPayoutId: oc
    .route({
      method: 'GET',
      path: '/v2/payouts/{payoutId}',
      tags: ['Payouts API'],
      summary: 'Get payout',
      description: 'Retrieve a single payout by its ID.',
      successDescription: 'The payout object.',
    })
    .input(
      v.object({
        payoutId: v.pipe(v.string(), v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] })),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
  deleteV2PayoutsPayoutId: oc
    .route({
      method: 'DELETE',
      path: '/v2/payouts/{payoutId}',
      tags: ['Payouts API'],
      summary: 'Cancel payout',
      description:
        'Cancel a payout. A payout can only be canceled while it has the status `requested`. Once the payout moves\nto `initiated`, it is too late to cancel.\n\nThe canceled payout object is returned with the status set to `canceled`.',
      successDescription: 'The canceled payout object.',
    })
    .input(
      v.object({
        payoutId: v.pipe(v.string(), v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] })),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
}
