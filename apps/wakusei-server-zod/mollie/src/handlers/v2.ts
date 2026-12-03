import { os } from '@orpc/server'
import * as z from 'zod'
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
  OauthTestmodeCreateSchema,
  OauthTestmodeSchema,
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
} from '../components'

export const getV2Balances = os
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
    z.object({
      currency: z
        .string()
        .nullable()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BalancesBalanceId = os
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
    z.object({
      balanceId: BalanceTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BalancesPrimary = os
  .route({
    method: 'GET',
    path: '/v2/balances/primary',
    tags: ['Balances API'],
    summary: 'Get primary balance',
    description:
      "Retrieve the primary balance. This is the balance of your account's primary\ncurrency, where all payments are settled to by default.\n\nThis endpoint is a convenient alias of the [Get balance](get-balance)\nendpoint.",
    successDescription: 'The primary balance object.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BalancesBalanceIdReport = os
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
    z.object({
      balanceId: BalanceTokenSchema,
      from: z.string().meta({ examples: ['2024-01-01'] }),
      until: z.string().meta({ examples: ['2024-02-01'] }),
      grouping: BalanceReportGroupingSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BalancesBalanceIdTransactions = os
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
    z.object({
      balanceId: BalanceTokenSchema,
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Reports = os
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
  .input(CreateReportRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ReportsReportId = os
  .route({
    method: 'GET',
    path: '/v2/reports/{reportId}',
    tags: ['Reports API'],
    summary: 'Get report',
    description:
      "> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change. To\n> join the beta program, reach out to [partners@mollie.com](mailto:partners@mollie.com).\n\nRetrieve a single report by its ID. Poll this to check on a report you created, and to grab a download\nlink once it's ready.\n\nThe download link is pre-signed and freshly generated on every call, and expires 15 minutes after you get\nit. If it expires before you download the file, just call this endpoint again for a new one. Expiry of\nthe link doesn't affect the report itself.",
    successDescription: 'The report object.',
  })
  .input(z.object({ reportId: ReportTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Settlements = os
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
    z.object({
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      balanceId: BalanceTokenSchema.nullable().exactOptional(),
      year: z
        .string()
        .nullable()
        .meta({ examples: ['2025'] })
        .exactOptional(),
      month: z
        .string()
        .nullable()
        .meta({ examples: ['1'] })
        .exactOptional(),
      currencies: CurrenciesSchema.nullable()
        .meta({ examples: ['EUR', 'EUR,GBP'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SettlementsSettlementId = os
  .route({
    method: 'GET',
    path: '/v2/settlements/{settlementId}',
    tags: ['Settlements API'],
    summary: 'Get settlement',
    description:
      'Retrieve a single settlement by its ID.\n\nTo lookup settlements by their bank reference, replace the ID in the URL by\na reference. For example: `1234567.2404.03`.\n\nA settlement represents a transfer of your balance funds to your external bank account.\n\nSettlements will typically include a report that details what balance transactions have taken place between this\nsettlement and the previous one.\n\nFor more accurate bookkeeping, refer to the [balance report](get-balance-report) endpoint or the\n[balance transactions](list-balance-transactions) endpoint.',
    successDescription: 'The settlement object.',
  })
  .input(z.object({ settlementId: SettlementTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SettlementsOpen = os
  .route({
    method: 'GET',
    path: '/v2/settlements/open',
    tags: ['Settlements API'],
    summary: 'Get open settlement',
    description:
      "Retrieve the details of the open balance of the organization. This will return a settlement object representing your\norganization's balance.\n\nFor a complete reference of the settlement object, refer to the [Get settlement endpoint](get-settlement)\ndocumentation.\n\nFor more accurate bookkeeping, refer to the [balance report](get-balance-report) endpoint or the\n[balance transactions](list-balance-transactions) endpoint.",
    successDescription:
      'A settlement object describing your current balance. For a complete reference of the settlement object, refer to\nthe [Get settlement](get-settlement) endpoint documentation.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SettlementsNext = os
  .route({
    method: 'GET',
    path: '/v2/settlements/next',
    tags: ['Settlements API'],
    summary: 'Get next settlement',
    description:
      'Retrieve the details of the current settlement, that has not yet been paid out.\n\nFor a complete reference of the settlement object, refer to the [Get settlement endpoint](get-settlement)\ndocumentation.\n\nFor more accurate bookkeeping, refer to the [balance report](get-balance-report) endpoint or the\n[balance transactions](list-balance-transactions) endpoint.',
    successDescription:
      'The next settlement object. For a complete reference of the settlement object, refer to the\n[Get settlement](get-settlement) endpoint documentation.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SettlementsSettlementIdPayments = os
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
    z.object({
      settlementId: SettlementTokenSchema,
      from: PaymentTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      profileId: ProfileTokenSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SettlementsSettlementIdCaptures = os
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
    z.object({
      settlementId: SettlementTokenSchema,
      from: CaptureTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      embed: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SettlementsSettlementIdRefunds = os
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
    z.object({
      settlementId: SettlementTokenSchema,
      from: RefundTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      embed: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SettlementsSettlementIdChargebacks = os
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
    z.object({
      settlementId: SettlementTokenSchema,
      from: ChargebackTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      embed: z.string().nullable().exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Invoices = os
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
    z.object({
      reference: z
        .string()
        .nullable()
        .meta({ examples: ['2024.10000'] })
        .exactOptional(),
      year: z
        .string()
        .nullable()
        .meta({ examples: [2024] })
        .exactOptional(),
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2InvoicesInvoiceId = os
  .route({
    method: 'GET',
    path: '/v2/invoices/{invoiceId}',
    tags: ['Invoices API'],
    summary: 'Get invoice',
    description:
      'Retrieve a single invoice by its ID.\n\nIf you want to retrieve the details of an invoice by its invoice number,\ncall the [List invoices](list-invoices) endpoint with the `reference` parameter.',
    successDescription: 'The invoice object.',
  })
  .input(z.object({ invoiceId: InvoiceTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Permissions = os
  .route({
    method: 'GET',
    path: '/v2/permissions',
    tags: ['Permissions API'],
    summary: 'List permissions',
    description:
      'Retrieve a list of all permissions available to the current access token.\n\nThe results are **not** paginated.',
    successDescription: 'A list of permission objects.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PermissionsPermissionId = os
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
    z.object({
      permissionId: PermissionTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OrganizationsOrganizationId = os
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
    z.object({
      organizationId: OrganizationTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OrganizationsMe = os
  .route({
    method: 'GET',
    path: '/v2/organizations/me',
    tags: ['Organizations API'],
    summary: 'Get current organization',
    description:
      'Retrieve the currently authenticated organization. A convenient alias of the [Get organization](get-organization)\nendpoint.\n\nFor a complete reference of the organization object, refer to the [Get organization](get-organization) endpoint\ndocumentation.',
    successDescription: 'The current organization object.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OrganizationsMePartner = os
  .route({
    method: 'GET',
    path: '/v2/organizations/me/partner',
    tags: ['Organizations API'],
    summary: 'Get partner status',
    description:
      'Retrieve partnership details about the currently authenticated organization. Only relevant for so-called *partner\naccounts*.',
    successDescription: 'The partner status object.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Profiles = os
  .route({
    method: 'GET',
    path: '/v2/profiles',
    tags: ['Profiles API'],
    summary: 'List profiles',
    description: 'Retrieve a list of all of your profiles.\n\nThe results are paginated.',
    successDescription: 'A list of profile objects.',
  })
  .input(
    z.object({
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Profiles = os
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
  .input(ProfileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProfilesProfileId = os
  .route({
    method: 'GET',
    path: '/v2/profiles/{profileId}',
    tags: ['Profiles API'],
    summary: 'Get profile',
    description: 'Retrieve a single profile by its ID.',
    successDescription: 'The profile object.',
  })
  .input(
    z.object({
      profileId: ProfileTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ProfilesProfileId = os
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
  .input(z.object({ profileId: ProfileTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ProfilesProfileId = os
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
    z.object({
      profileId: ProfileTokenSchema,
      name: z
        .string()
        .nullable()
        .meta({
          description:
            "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
          examples: ['My new website name'],
        })
        .exactOptional(),
      website: z
        .string()
        .nullable()
        .meta({
          description:
            "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
          examples: ['https://example.com'],
        })
        .exactOptional(),
      email: z
        .string()
        .nullable()
        .meta({
          description:
            "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
          examples: ['test@mollie.com'],
        })
        .exactOptional(),
      phone: z
        .string()
        .nullable()
        .meta({
          description: "The phone number associated with the profile's trade name or brand.",
          examples: ['+31208202071'],
        })
        .exactOptional(),
      description: z
        .string()
        .max(500)
        .nullable()
        .meta({
          description: "The products or services offered by the profile's website or application.",
          examples: ['My website description'],
        })
        .exactOptional(),
      countriesOfActivity: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
          examples: [['NL', 'GB']],
        })
        .exactOptional(),
      businessCategory: z
        .string()
        .nullable()
        .meta({
          description:
            "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
          examples: ['OTHER_MERCHANDISE'],
        })
        .exactOptional(),
      mode: ModeSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProfilesMe = os
  .route({
    method: 'GET',
    path: '/v2/profiles/me',
    tags: ['Profiles API'],
    summary: 'Get current profile',
    description:
      'Retrieve the currently authenticated profile. A convenient alias of the [Get profile](get-profile)\nendpoint.\n\nFor a complete reference of the profile object, refer to the [Get profile](get-profile) endpoint\ndocumentation.',
    successDescription:
      'The current profile object. For a complete reference of the profile object, refer to the\n[Get profile](get-profile) endpoint documentation.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2OnboardingMe = os
  .route({
    method: 'GET',
    path: '/v2/onboarding/me',
    tags: ['Onboarding API'],
    summary: 'Get onboarding status',
    description: 'Retrieve the onboarding status of the currently authenticated organization.',
    successDescription: 'The onboarding status object of the current organization.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2OnboardingMe = os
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
    z.object({
      organization: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the organization.', examples: ['Mollie B.V.'] })
            .exactOptional(),
          address: AddressSchema.meta({
            description: 'The address of the organization.',
          }).exactOptional(),
          registrationNumber: z
            .string()
            .meta({
              description:
                'The registration number of the organization at their local chamber of commerce.',
              examples: ['30204462'],
            })
            .exactOptional(),
          vatNumber: z
            .string()
            .nullable()
            .meta({
              description:
                'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
              examples: ['NL815839091B01'],
            })
            .exactOptional(),
          vatRegulation: OnboardingVatRegulationSchema.exactOptional(),
        })
        .exactOptional(),
      profile: z
        .object({
          name: z
            .string()
            .meta({
              description:
                "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
              examples: ['Mollie'],
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
              examples: ['https://www.mollie.com'],
            })
            .exactOptional(),
          email: z
            .string()
            .meta({
              description:
                "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
              examples: ['info@mollie.com'],
            })
            .exactOptional(),
          phone: z
            .string()
            .meta({
              description: "The phone number associated with the profile's trade name or brand.",
              examples: ['+31208202070'],
            })
            .exactOptional(),
          description: z
            .string()
            .nullable()
            .meta({
              description:
                "The products or services offered by the profile's website or application.",
              examples: ['Payment service provider'],
            })
            .exactOptional(),
          businessCategory: z
            .string()
            .meta({
              description:
                "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
              examples: ['MONEY_SERVICES'],
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Capabilities = os
  .route({
    method: 'GET',
    path: '/v2/capabilities',
    tags: ['Capabilities API'],
    summary: 'List capabilities',
    description:
      "> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nRetrieve a list of capabilities for an organization.\n\nThis API provides detailed insights into the specific requirements and status of each client's onboarding journey.\n\nCapabilities are at the organization level, indicating if the organization can perform a given capability.\nCapabilities may have requirements, which provide more information on what is needed to use this capability. \nRequirements may have a due date, which indicates the date by which the requirement should be fulfilled. \nIf a requirement is past due, the capability is disabled until the requirement is fulfilled.\n\nFor payments, regardless them being at the profile level, the capability is listed at the organization level.\nThis means that if at least one of the clients's profiles can receive payments,\nthe payments capability is enabled, communicating that the organization can indeed receive payments.",
    successDescription: 'A list of capabilities.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Clients = os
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
    z.object({
      embed: z.string().nullable().exactOptional(),
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ClientsOrganizationId = os
  .route({
    method: 'GET',
    path: '/v2/clients/{organizationId}',
    tags: ['Clients API'],
    summary: 'Get client',
    description: 'Retrieve a single client by its ID.',
    successDescription: 'The client object.',
  })
  .input(
    z.object({
      organizationId: OrganizationTokenSchema,
      embed: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ClientLinks = os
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
  .input(ClientLinkRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Webhooks = os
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
    z.object({
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      eventTypes: WebhookEventTypesSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Webhooks = os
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
    z.object({
      name: z
        .string()
        .meta({ description: 'A name that identifies the webhook.', examples: ['Webhook #1'] }),
      url: z
        .string()
        .meta({
          description:
            'The URL Mollie will send the events to. This URL must be publicly accessible.',
          examples: ['https://mollie.com/'],
        }),
      eventTypes: z.xor([
        z
          .array(WebhookEventTypesSchema)
          .meta({
            description:
              "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
          }),
        WebhookEventTypesSchema,
      ]),
      testmode: OauthTestmodeCreateSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/v2/webhooks/{webhookId}',
    tags: ['Webhooks API'],
    summary: 'Get a webhook',
    description: 'Retrieve a single webhook object by its ID.',
    successDescription: 'The webhook object.',
  })
  .input(
    z.object({
      webhookId: WebhookTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/v2/webhooks/{webhookId}',
    tags: ['Webhooks API'],
    summary: 'Delete a webhook',
    description: 'Delete a single webhook object by its webhook ID.',
    successStatus: 204,
    successDescription: 'No content.',
  })
  .input(z.object({ webhookId: WebhookTokenSchema, testmode: OauthTestmodeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2WebhooksWebhookId = os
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
    z.object({
      webhookId: WebhookTokenSchema,
      name: z
        .string()
        .meta({ description: 'A name that identifies the webhook.', examples: ['Webhook #1'] })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            'The URL Mollie will send the events to. This URL must be publicly accessible.',
          examples: ['https://mollie.com/'],
        })
        .exactOptional(),
      eventTypes: z
        .xor([
          z
            .array(WebhookEventTypesSchema)
            .meta({
              description:
                "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            }),
          WebhookEventTypesSchema,
        ])
        .exactOptional(),
      testmode: TestmodePatchSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WebhooksWebhookIdPing = os
  .route({
    method: 'POST',
    path: '/v2/webhooks/{webhookId}/ping',
    tags: ['Webhooks API'],
    summary: 'Test a webhook',
    description: 'Sends a test event to the webhook to verify the endpoint is working as expected.',
    successStatus: 202,
    successDescription: 'Accepted.',
  })
  .input(z.object({ webhookId: WebhookTokenSchema, testmode: OauthTestmodeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2EventsWebhookEventId = os
  .route({
    method: 'GET',
    path: '/v2/events/{webhookEventId}',
    tags: ['Webhook Events API'],
    summary: 'Get a Webhook Event',
    description: 'Retrieve a single webhook event object by its event ID.',
    successDescription: 'The webhook event object.',
  })
  .input(
    z.object({
      webhookEventId: WebhookEventTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ConnectBalanceTransfers = os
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
    z.object({
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ConnectBalanceTransfers = os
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
  .input(EntityBalanceTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ConnectBalanceTransfersBalanceTransferId = os
  .route({
    method: 'GET',
    path: '/v2/connect/balance-transfers/{balanceTransferId}',
    tags: ['Balance Transfers API'],
    summary: 'Get a Connect balance transfer',
    description: 'Retrieve a single Connect balance transfer object by its ID.',
    successDescription: 'The Connect balance transfer object.',
  })
  .input(
    z.object({
      balanceTransferId: ConnectBalanceTransferTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Payments = os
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
    z.object({
      from: PaymentTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      profileId: ProfileTokenSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Payments = os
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
  .input(z.object({ include: z.string().nullable().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentId = os
  .route({
    method: 'GET',
    path: '/v2/payments/{paymentId}',
    tags: ['Payments API'],
    summary: 'Get payment',
    description: 'Retrieve a single payment object by its payment ID.',
    successDescription: 'The payment object.',
  })
  .input(
    z.object({
      paymentId: PaymentTokenSchema,
      include: z.string().nullable().exactOptional(),
      embed: z.string().nullable().exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2PaymentsPaymentId = os
  .route({
    method: 'DELETE',
    path: '/v2/payments/{paymentId}',
    tags: ['Payments API'],
    summary: 'Cancel payment',
    description:
      'Depending on the payment method, you may be able to cancel a payment for a certain amount of time — usually until\nthe next business day or as long as the payment status is open.\n\nPayments may also be canceled manually from the Mollie Dashboard.\n\nThe `isCancelable` property on the [Payment object](get-payment) will indicate if the payment can be canceled.',
    successDescription: 'The canceled payment object.',
  })
  .input(
    z.object({ paymentId: PaymentTokenSchema, testmode: TestmodeCreateSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2PaymentsPaymentId = os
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
    z.object({
      paymentId: PaymentTokenSchema,
      description: DescriptionSchema.exactOptional(),
      redirectUrl: RedirectUrlSchema.exactOptional(),
      cancelUrl: CancelUrlSchema.exactOptional(),
      webhookUrl: WebhookUrlSchema.exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      method: MethodRequestSchema.exactOptional(),
      locale: Locale2Schema.exactOptional(),
      dueDate: DueDateSchema.exactOptional(),
      restrictPaymentMethodsToCountry: RestrictPaymentMethodsToCountrySchema.exactOptional(),
      testmode: TestmodePatchSchema.exactOptional(),
      issuer: IssuerSchema.exactOptional(),
      billingAddress: BillingAddressSchema.exactOptional(),
      shippingAddress: ShippingAddressSchema.exactOptional(),
      billingEmail: z
        .string()
        .meta({ examples: ['test@example.com'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PaymentsPaymentIdReleaseAuthorization = os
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
    z.object({
      paymentId: PaymentTokenSchema,
      profileId: ProfileIdSchema.exactOptional(),
      testmode: TestmodeCreateSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UnmatchedCreditTransfers = os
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
    z.object({
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UnmatchedCreditTransfersUnmatchedCreditTransferId = os
  .route({
    method: 'GET',
    path: '/v2/unmatched-credit-transfers/{unmatchedCreditTransferId}',
    tags: ['Unmatched Credit Transfers API'],
    summary: 'Get unmatched credit transfer',
    description:
      '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n\nRetrieves a single unmatched credit transfer by its identifier.',
    successDescription: 'The unmatched credit transfer object.',
  })
  .input(z.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatch = os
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
    z.object({
      unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema,
      paymentIds: z
        .array(PaymentTokenSchema)
        .meta({
          description: 'The IDs of the payments to match against the unmatched credit transfer.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturn = os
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
  .input(z.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Sessions = os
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
  .input(SessionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SessionsSessionId = os
  .route({
    method: 'GET',
    path: '/v2/sessions/{sessionId}',
    tags: ['Checkout Sessions API'],
    summary: 'Get Checkout Session',
    description:
      '> 🚧 Beta feature\n>\n> This feature is currently in beta.\n>\n> The `shipping` and `requiredCustomerDetails` properties are still in private beta.\n\nRetrieve a Checkout Session to view its details and status to inform your customers about the checkout process.',
    successDescription: 'The Checkout Session object.',
  })
  .input(z.object({ sessionId: SessionTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Methods = os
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
    z.object({
      sequenceType: SequenceTypeSchema.exactOptional(),
      locale: LocaleSchema.exactOptional(),
      amount: AmountSchema.exactOptional(),
      resource: MethodResourceParameterSchema.exactOptional(),
      billingCountry: z
        .string()
        .meta({ examples: ['DE'] })
        .exactOptional(),
      includeWallets: MethodIncludeWalletsParameterSchema.exactOptional(),
      orderLineCategories: LineCategoriesSchema.exactOptional(),
      profileId: ProfileTokenSchema.exactOptional(),
      include: z.string().nullable().exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2MethodsAll = os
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
    z.object({
      locale: LocaleSchema.exactOptional(),
      amount: AmountSchema.exactOptional(),
      include: z.string().nullable().exactOptional(),
      sequenceType: SequenceTypeSchema.exactOptional(),
      profileId: ProfileTokenSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2MethodsMethodId = os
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
    z.object({
      methodId: MethodIdSchema,
      locale: LocaleSchema.exactOptional(),
      currency: z
        .string()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      profileId: ProfileTokenSchema.exactOptional(),
      include: z.string().nullable().exactOptional(),
      sequenceType: SequenceTypeSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ProfilesProfileIdMethodsMethodId = os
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
  .input(z.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ProfilesProfileIdMethodsMethodId = os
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
  .input(z.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId = os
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
    z.object({
      profileId: ProfileTokenSchema,
      methodId: MethodIdWithIssuerSchema,
      issuerId: z
        .string()
        .min(1)
        .meta({ examples: ['edenred-france-sports'] }),
      contractId: z
        .string()
        .nullable()
        .meta({
          description:
            'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
          examples: ['ideal'],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId = os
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
    z.object({
      profileId: ProfileTokenSchema,
      methodId: MethodIdWithIssuerSchema,
      issuerId: z
        .string()
        .min(1)
        .meta({ examples: ['edenred-france-sports'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentIdRefunds = os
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
    z.object({
      paymentId: PaymentTokenSchema,
      from: RefundTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      embed: z.string().nullable().exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PaymentsPaymentIdRefunds = os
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
  .input(z.object({ paymentId: PaymentTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentIdRefundsRefundId = os
  .route({
    method: 'GET',
    path: '/v2/payments/{paymentId}/refunds/{refundId}',
    tags: ['Refunds API'],
    summary: 'Get payment refund',
    description: 'Retrieve a single payment refund by its ID and the ID of its parent payment.',
    successDescription: 'The payment object.',
  })
  .input(
    z.object({
      paymentId: PaymentTokenSchema,
      refundId: RefundTokenSchema,
      embed: z.string().nullable().exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2PaymentsPaymentIdRefundsRefundId = os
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
    z.object({
      paymentId: PaymentTokenSchema,
      refundId: RefundTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Refunds = os
  .route({
    method: 'GET',
    path: '/v2/refunds',
    tags: ['Refunds API'],
    summary: 'List all refunds',
    description: 'Retrieve a list of all of your refunds.\n\nThe results are paginated.',
    successDescription: 'A list of refund objects',
  })
  .input(
    z.object({
      from: RefundTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      embed: z.string().nullable().exactOptional(),
      profileId: ProfileTokenSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentIdChargebacks = os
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
    z.object({
      paymentId: PaymentTokenSchema,
      from: ChargebackTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      embed: z.string().nullable().exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentIdChargebacksChargebackId = os
  .route({
    method: 'GET',
    path: '/v2/payments/{paymentId}/chargebacks/{chargebackId}',
    tags: ['Chargebacks API'],
    summary: 'Get payment chargeback',
    description: 'Retrieve a single payment chargeback by its ID and the ID of its parent payment.',
    successDescription: 'The chargeback object.',
  })
  .input(
    z.object({
      paymentId: PaymentTokenSchema,
      chargebackId: ChargebackTokenSchema,
      embed: z.string().nullable().exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Chargebacks = os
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
    z.object({
      from: ChargebackTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      embed: z.string().nullable().exactOptional(),
      sort: SortingSchema.exactOptional(),
      profileId: ProfileTokenSchema.nullable().exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentIdCaptures = os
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
    z.object({
      paymentId: PaymentTokenSchema,
      from: CaptureTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      embed: z.string().nullable().exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PaymentsPaymentIdCaptures = os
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
    z.object({
      paymentId: PaymentTokenSchema,
      resource: z
        .string()
        .meta({
          description:
            'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
          examples: ['capture'],
          readOnly: true,
        })
        .exactOptional(),
      id: CaptureTokenSchema.meta({
        description:
          'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
        readOnly: true,
      }).exactOptional(),
      mode: ModeSchema.exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({
          description: 'The description of the capture.',
          examples: ['Capture for cart #12345'],
        })
        .exactOptional(),
      amount: AmountNullableSchema.exactOptional(),
      status: CaptureStatusSchema.meta({ readOnly: true }).exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      shipmentId: ShipmentTokenSchema.nullable()
        .meta({
          description:
            'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
          readOnly: true,
        })
        .exactOptional(),
      settlementId: SettlementTokenSchema.nullable()
        .meta({
          description:
            'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
          readOnly: true,
        })
        .exactOptional(),
      createdAt: CreatedAtSchema.exactOptional(),
      testmode: TestmodeCreateSchema.exactOptional(),
      _links: z
        .object({
          self: UrlSchema,
          payment: UrlSchema.meta({
            description:
              'The API resource URL of the [payment](get-payment) that this capture belongs to.',
          }),
          settlement: UrlNullableSchema.meta({
            description:
              'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
          }).exactOptional(),
          shipment: UrlNullableSchema.meta({
            description:
              "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
          }).exactOptional(),
          documentation: UrlSchema,
        })
        .meta({
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentIdCapturesCaptureId = os
  .route({
    method: 'GET',
    path: '/v2/payments/{paymentId}/captures/{captureId}',
    tags: ['Captures API'],
    summary: 'Get capture',
    description: 'Retrieve a single payment capture by its ID and the ID of its parent\npayment.',
    successDescription: 'The capture object.',
  })
  .input(
    z.object({
      paymentId: PaymentTokenSchema,
      captureId: CaptureTokenSchema,
      embed: z.string().nullable().exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2WalletsApplepaySessions = os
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
    z.object({
      validationUrl: z
        .string()
        .meta({
          description:
            'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
          examples: ['https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession'],
        }),
      domain: z
        .string()
        .meta({
          description:
            "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
          examples: ['pay.myshop.com'],
        }),
      profileId: ProfileTokenSchema.nullable()
        .meta({
          description:
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentLinks = os
  .route({
    method: 'GET',
    path: '/v2/payment-links',
    tags: ['Payment Links API'],
    summary: 'List payment links',
    description: 'Retrieve a list of all payment links.\n\nThe results are paginated.',
    successDescription: 'A list of payment link objects.',
  })
  .input(
    z.object({
      from: PaymentLinkTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PaymentLinks = os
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
    z.object({
      resource: z
        .string()
        .meta({
          description:
            'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
          examples: ['payment-link'],
          readOnly: true,
        })
        .exactOptional(),
      id: PaymentLinkTokenSchema.meta({
        description:
          'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
        readOnly: true,
      }).exactOptional(),
      mode: ModeSchema.exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({
          description:
            "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
          examples: ['Chess Board'],
        }),
      amount: AmountNullableSchema.meta({
        description:
          'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
      }).exactOptional(),
      minimumAmount: AmountNullableSchema.meta({
        description:
          'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
      }).exactOptional(),
      archived: z
        .boolean()
        .meta({
          description:
            'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
          examples: [false],
          readOnly: true,
        })
        .exactOptional(),
      redirectUrl: z
        .string()
        .nullable()
        .meta({
          description:
            'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
          examples: ['https://webshop.example.org/payment-links/redirect/'],
        })
        .exactOptional(),
      webhookUrl: z
        .string()
        .nullable()
        .meta({
          description:
            "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
          examples: ['https://webshop.example.org/payment-links/webhook/'],
        })
        .exactOptional(),
      lines: z
        .array(PaymentLineItemSchema)
        .nullable()
        .meta({
          description:
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        })
        .exactOptional(),
      billingAddress: PaymentAddressSchema.meta({
        description:
          "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
      }).exactOptional(),
      shippingAddress: PaymentAddressSchema.meta({
        description:
          "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
      }).exactOptional(),
      profileId: z
        .string()
        .nullable()
        .meta({
          description:
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
          examples: ['pfl_QkEhN94Ba'],
        })
        .exactOptional(),
      reusable: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
          examples: [false],
        })
        .exactOptional(),
      createdAt: CreatedAtSchema.exactOptional(),
      paidAt: z
        .string()
        .nullable()
        .meta({
          description: 'The date and time the payment link became paid, in ISO 8601 format.',
          examples: ['2025-12-24T11:00:16+00:00'],
          readOnly: true,
        })
        .exactOptional(),
      expiresAt: z
        .string()
        .nullable()
        .meta({
          description:
            'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
          examples: ['2025-12-24T11:00:16+00:00'],
        })
        .exactOptional(),
      allowedMethods: PaymentLinkMethodsSchema.exactOptional(),
      applicationFee: z
        .object({
          amount: AmountSchema.meta({
            description:
              "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
          }),
          description: z
            .string()
            .max(255)
            .meta({
              description:
                'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
              examples: ['Platform fee'],
            }),
        })
        .meta({
          description:
            "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
        })
        .exactOptional(),
      sequenceType: PaymentLinkSequenceTypeSchema.meta({
        description:
          'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
      }).exactOptional(),
      customerId: z
        .string()
        .nullable()
        .meta({
          description:
            '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
          examples: ['cst_XimFHuaEzd'],
        })
        .exactOptional(),
      testmode: TestmodeCreateSchema.exactOptional(),
      _links: z
        .object({
          self: UrlSchema,
          paymentLink: UrlSchema.meta({
            description:
              'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
          }),
        })
        .meta({
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentLinksPaymentLinkId = os
  .route({
    method: 'GET',
    path: '/v2/payment-links/{paymentLinkId}',
    tags: ['Payment Links API'],
    summary: 'Get payment link',
    description: 'Retrieve a single payment link by its ID.',
    successDescription: 'The payment link object.',
  })
  .input(
    z.object({
      paymentLinkId: PaymentLinkTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2PaymentLinksPaymentLinkId = os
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
    z.object({ paymentLinkId: PaymentLinkTokenSchema, testmode: TestmodeSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2PaymentLinksPaymentLinkId = os
  .route({
    method: 'PATCH',
    path: '/v2/payment-links/{paymentLinkId}',
    tags: ['Payment Links API'],
    summary: 'Update payment link',
    description: 'Certain details of an existing payment link can be updated.',
    successDescription: 'The payment link object.',
  })
  .input(
    z.object({
      paymentLinkId: PaymentLinkTokenSchema,
      description: z
        .string()
        .max(255)
        .meta({
          description:
            "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
          examples: ['Chess Board'],
        })
        .exactOptional(),
      minimumAmount: AmountSchema.exactOptional(),
      archived: z
        .boolean()
        .meta({
          description:
            'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
          examples: [false],
        })
        .exactOptional(),
      allowedMethods: PaymentLinkMethodsSchema.exactOptional(),
      lines: z
        .array(PaymentLineItemSchema)
        .nullable()
        .meta({
          description:
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        })
        .exactOptional(),
      billingAddress: PaymentAddressSchema.exactOptional(),
      shippingAddress: PaymentAddressSchema.exactOptional(),
      testmode: TestmodePatchSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentLinksPaymentLinkIdPayments = os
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
    z.object({
      paymentLinkId: PaymentLinkTokenSchema,
      from: PaymentTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Terminals = os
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
    z.object({
      from: TerminalTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TerminalsTerminalId = os
  .route({
    method: 'GET',
    path: '/v2/terminals/{terminalId}',
    tags: ['Terminals API'],
    summary: 'Get terminal',
    description: 'Retrieve a single terminal by its ID.',
    successDescription: 'The terminal object.',
  })
  .input(
    z.object({
      terminalId: TerminalTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TerminalsPairingCodes = os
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
    z.object({
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      profileId: z
        .string()
        .meta({ examples: ['pfl_QkEhN94Ba'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2TerminalsPairingCodes = os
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
    z.object({
      include: z.string().nullable().exactOptional(),
      profileId: z
        .string()
        .meta({
          description: 'The ID of the profile to pair the terminal with.',
          examples: ['pfl_jA9bC4DkFj3G'],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TerminalsPairingCodesPairingCodeId = os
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
    z.object({
      pairingCodeId: TerminalPairingCodeTokenSchema,
      include: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2TerminalsPairingCodesPairingCodeId = os
  .route({
    method: 'DELETE',
    path: '/v2/terminals/pairing-codes/{pairingCodeId}',
    tags: ['Terminals API'],
    summary: 'Revoke terminal pairing code',
    description:
      '> ℹ️ **Test mode**\n>\n> This endpoint currently does not support test mode yet.\n\nRevoke a pairing code, preventing the onboarding of new point-of-sale terminals.\n\nTerminals that have already paired with this code are not affected.\n\nWe keep a revoked pairing code for one month, then delete it. Once deleted, this endpoint returns a 404.',
    successDescription: 'The revoked terminal pairing code object.',
  })
  .input(z.object({ pairingCodeId: TerminalPairingCodeTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentIdDisputes = os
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
    z.object({
      paymentId: PaymentTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      from: z
        .string()
        .nullable()
        .meta({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [10] }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Disputes = os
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
    z.object({
      from: z
        .string()
        .nullable()
        .meta({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [10] }),
        )
        .exactOptional(),
      status: DisputeStatusSchema.exactOptional(),
      paymentId: PaymentTokenSchema.exactOptional(),
      'sort[responseDueBefore]': DisputeSortResponseDueBeforeSchema.exactOptional(),
      'sort[updatedAt]': DisputeSortUpdatedAtSchema.exactOptional(),
      updatedSince: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ examples: ['2026-01-15T10:30:00Z'] })
        .exactOptional(),
      cursor: z
        .string()
        .nullable()
        .meta({ examples: ['opaque-cursor-value'] })
        .exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DisputesDisputeId = os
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
    z.object({
      disputeId: DisputeTokenSchema,
      embed: DisputeEmbedSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DisputesDisputeIdDefenses = os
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
    z.object({
      disputeId: DisputeTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      from: z
        .string()
        .nullable()
        .meta({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [10] }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2DisputesDisputeIdDefenses = os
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
    z.object({
      disputeId: DisputeTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      description: z
        .string()
        .max(2000)
        .nullable()
        .meta({
          description: 'Additional information about the defense.',
          examples: ['Customer received the product and used it before disputing.'],
        })
        .exactOptional(),
      evidence: z
        .array(
          z.object({
            fileId: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'The ID of an uploaded evidence file.',
                examples: ['file_1A2B3C4D5E'],
              }),
            description: z
              .string()
              .max(255)
              .nullable()
              .meta({
                description: 'A short description of the evidence.',
                examples: ['Shipping confirmation'],
              })
              .exactOptional(),
            type: EvidenceTypeSchema,
          }),
        )
        .max(50)
        .meta({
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2DisputesDisputeIdResolutions = os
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
    z.object({
      disputeId: DisputeTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      type: ResolutionTypeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DisputesDisputeIdDefensesDefenseId = os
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
    z.object({
      disputeId: DisputeTokenSchema,
      defenseId: DisputeDefenseTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Files = os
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
    z.object({
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      from: z.string().nullable().exactOptional(),
      purpose: FilePurposeSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Files = os
  .route({
    method: 'POST',
    path: '/v2/files',
    tags: ['Files API'],
    summary: 'Upload file',
    description:
      '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n> At present, file uploads and downloads are only supported for dispute evidence.\n\nUploads a file to the platform. The file must be sent as multipart/form-data and comply with RFC 2388.\nCurrently, only files with the purpose `dispute-evidence` are accepted.',
    successStatus: 201,
    successDescription: 'The file object.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2FilesFileId = os
  .route({
    method: 'GET',
    path: '/v2/files/{fileId}',
    tags: ['Files API'],
    summary: 'Get file',
    description:
      '> 🚧 Beta feature\n>\n> This feature is currently in private beta, and the final specification may still change.\n> At present, file uploads and downloads are only supported for dispute evidence.\n\nRetrieves the details of a previously uploaded file.',
    successDescription: 'The file details.',
  })
  .input(z.object({ fileId: FileTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentIdRoutes = os
  .route({
    method: 'GET',
    path: '/v2/payments/{paymentId}/routes',
    tags: ['Delayed Routing API'],
    summary: 'List payment routes',
    description: 'Retrieve a list of all routes created for a specific payment.',
    successDescription: 'A list of route objects.',
  })
  .input(
    z.object({
      paymentId: PaymentTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PaymentsPaymentIdRoutes = os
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
    z.object({
      paymentId: PaymentTokenSchema,
      amount: AmountSchema,
      destination: z
        .object({
          type: RouteDestinationTypeSchema,
          organizationId: OrganizationTokenSchema.meta({
            description:
              'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
          }),
        })
        .meta({ description: 'The destination of the route.' }),
      description: z
        .string()
        .max(255)
        .meta({
          description: 'Description shown in reports.',
          examples: ['Payment for Order #12345'],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentIdRoutesRouteId = os
  .route({
    method: 'GET',
    path: '/v2/payments/{paymentId}/routes/{routeId}',
    tags: ['Delayed Routing API'],
    summary: 'Get a delayed route',
    description: 'Retrieve a single route created for a specific payment.',
    successDescription: 'The route object.',
  })
  .input(z.object({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Customers = os
  .route({
    method: 'GET',
    path: '/v2/customers',
    tags: ['Customers API'],
    summary: 'List customers',
    description: 'Retrieve a list of all customers.\n\nThe results are paginated.',
    successDescription: 'A list of customer objects.',
  })
  .input(
    z.object({
      from: CustomerTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Customers = os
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
  .input(EntityCustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerId = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}',
    tags: ['Customers API'],
    summary: 'Get customer',
    description: 'Retrieve a single customer by its ID.',
    successDescription: 'The customer object.',
  })
  .input(
    z.object({
      customerId: CustomerTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CustomersCustomerId = os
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
  .input(z.object({ customerId: CustomerTokenSchema, testmode: TestmodeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2CustomersCustomerId = os
  .route({
    method: 'PATCH',
    path: '/v2/customers/{customerId}',
    tags: ['Customers API'],
    summary: 'Update customer',
    description:
      'Update an existing customer.\n\nFor an in-depth explanation of each parameter, refer to the [Create customer](create-customer) endpoint.',
    successDescription: 'The updated customer object.',
  })
  .input(z.object({ customerId: CustomerTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdPayments = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/payments',
    tags: ['Customers API'],
    summary: 'List customer payments',
    description: 'Retrieve all payments linked to the customer.',
    successDescription: 'A list of payment objects.',
  })
  .input(
    z.object({
      customerId: CustomerTokenSchema,
      from: PaymentTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      profileId: ProfileTokenSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomersCustomerIdPayments = os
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
  .input(z.object({ customerId: CustomerTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdMandates = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/mandates',
    tags: ['Mandates API'],
    summary: 'List mandates',
    description: 'Retrieve a list of all mandates.\n\nThe results are paginated.',
    successDescription: 'A list of mandate objects.',
  })
  .input(
    z.object({
      customerId: CustomerTokenSchema,
      from: MandateTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      scopes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MandateScopesSchema),
        )
        .exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomersCustomerIdMandates = os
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
  .input(z.object({ customerId: CustomerTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdMandatesMandateId = os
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
    z.object({
      customerId: CustomerTokenSchema,
      mandateId: MandateTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CustomersCustomerIdMandatesMandateId = os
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
    z.object({
      customerId: CustomerTokenSchema,
      mandateId: MandateTokenSchema,
      testmode: TestmodeSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdSubscriptions = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/subscriptions',
    tags: ['Subscriptions API'],
    summary: 'List customer subscriptions',
    description: 'Retrieve all subscriptions of a customer.\n\nThe results are paginated.',
    successDescription: 'A list of subscription objects.',
  })
  .input(
    z.object({
      customerId: CustomerTokenSchema,
      from: SubscriptionTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2CustomersCustomerIdSubscriptions = os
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
    z.object({
      customerId: CustomerTokenSchema,
      resource: z
        .string()
        .meta({
          description:
            'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
          examples: ['subscription'],
          readOnly: true,
        })
        .exactOptional(),
      id: SubscriptionTokenSchema.meta({
        description:
          'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
        readOnly: true,
      }).exactOptional(),
      mode: ModeSchema.exactOptional(),
      status: SubscriptionStatusSchema.meta({ readOnly: true }).exactOptional(),
      amount: AmountSchema.exactOptional(),
      times: z
        .int()
        .nullable()
        .meta({
          description:
            'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
          examples: [6],
        })
        .exactOptional(),
      timesRemaining: z
        .int()
        .nullable()
        .meta({
          description: 'Number of payments left for the subscription.',
          examples: [5],
          readOnly: true,
        })
        .exactOptional(),
      interval: z
        .string()
        .regex(/^\d+ (days?|weeks?|months?)$/)
        .meta({
          description:
            'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
          examples: ['2 days'],
        })
        .exactOptional(),
      startDate: z
        .string()
        .meta({
          description: 'The start date of the subscription in `YYYY-MM-DD` format.',
          examples: ['2025-01-01'],
        })
        .exactOptional(),
      nextPaymentDate: z
        .string()
        .nullable()
        .meta({
          description:
            'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
          examples: ['2025-01-01'],
          readOnly: true,
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
          examples: ['Subscription of streaming channel'],
        })
        .exactOptional(),
      method: SubscriptionMethodSchema.exactOptional(),
      applicationFee: z
        .object({
          amount: AmountSchema,
          description: z.string().meta({ examples: ['Platform fee'] }),
        })
        .meta({
          description:
            'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
        })
        .exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      webhookUrl: z
        .string()
        .nullable()
        .meta({
          description:
            "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
          examples: ['https://example.com/webhook'],
        })
        .exactOptional(),
      mandateId: MandateTokenSchema.exactOptional(),
      createdAt: CreatedAtSchema.exactOptional(),
      canceledAt: z
        .string()
        .nullable()
        .meta({
          description:
            "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
          examples: ['2025-01-01T13:10:19+00:00'],
          readOnly: true,
        })
        .exactOptional(),
      profileId: ProfileTokenSchema.meta({
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
      })
        .meta({ writeOnly: true })
        .exactOptional(),
      testmode: TestmodeCreateSchema.exactOptional(),
      _links: z
        .object({
          self: UrlSchema,
          customer: UrlSchema.meta({
            description:
              'The API resource URL of the [customer](get-customer) this subscription was created for.',
          }),
          mandate: UrlNullableSchema.meta({
            description:
              'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
          }).exactOptional(),
          profile: UrlSchema.meta({
            description:
              'The API resource URL of the [profile](get-profile) this subscription was created for.',
          }),
          payments: UrlNullableSchema.meta({
            description:
              'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
          }).exactOptional(),
          documentation: UrlSchema,
        })
        .meta({
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/subscriptions/{subscriptionId}',
    tags: ['Subscriptions API'],
    summary: 'Get subscription',
    description: 'Retrieve a single subscription by its ID and the ID of its parent customer.',
    successDescription: 'The subscription object.',
  })
  .input(
    z.object({
      customerId: CustomerTokenSchema,
      subscriptionId: SubscriptionTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CustomersCustomerIdSubscriptionsSubscriptionId = os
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
    z.object({
      customerId: CustomerTokenSchema,
      subscriptionId: SubscriptionTokenSchema,
      testmode: TestmodeSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2CustomersCustomerIdSubscriptionsSubscriptionId = os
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
    z.object({
      customerId: CustomerTokenSchema,
      subscriptionId: SubscriptionTokenSchema,
      amount: AmountSchema.exactOptional(),
      description: z
        .string()
        .meta({
          description:
            "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
          examples: ['Subscription of streaming channel'],
        })
        .exactOptional(),
      interval: z
        .string()
        .regex(/^\d+ (days?|weeks?|months?)$/)
        .meta({
          description:
            'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
          examples: ['1 months'],
        })
        .exactOptional(),
      startDate: z
        .string()
        .meta({
          description: 'The start date of the subscription in `YYYY-MM-DD` format.',
          examples: ['2025-01-01'],
        })
        .exactOptional(),
      times: z
        .int()
        .meta({
          description:
            'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
          examples: [6],
        })
        .exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      webhookUrl: z
        .string()
        .meta({
          description:
            "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
          examples: ['https://example.com/webhook'],
        })
        .exactOptional(),
      mandateId: MandateTokenSchema.exactOptional(),
      testmode: TestmodePatchSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Subscriptions = os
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
    z.object({
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      profileId: z
        .string()
        .nullable()
        .meta({ examples: ['pfl_QkEhN94Ba'] })
        .exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CustomersCustomerIdSubscriptionsSubscriptionIdPayments = os
  .route({
    method: 'GET',
    path: '/v2/customers/{customerId}/subscriptions/{subscriptionId}/payments',
    tags: ['Subscriptions API'],
    summary: 'List subscription payments',
    description: 'Retrieve all payments of a specific subscription.\n\nThe results are paginated.',
    successDescription: 'A list of payment objects.',
  })
  .input(
    z.object({
      customerId: CustomerTokenSchema,
      subscriptionId: SubscriptionTokenSchema,
      from: PaymentTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      profileId: ProfileTokenSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SalesInvoices = os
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
    z.object({
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SalesInvoices = os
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
  .input(SalesInvoiceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SalesInvoicesSalesInvoiceId = os
  .route({
    method: 'GET',
    path: '/v2/sales-invoices/{salesInvoiceId}',
    tags: ['Sales Invoices API'],
    summary: 'Get sales invoice',
    description: 'Retrieve a single sales invoice by its ID.',
    successDescription: 'The Sales Invoice object.',
  })
  .input(
    z.object({
      salesInvoiceId: SalesInvoiceTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2SalesInvoicesSalesInvoiceId = os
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
    z.object({ salesInvoiceId: SalesInvoiceTokenSchema, testmode: TestmodeSchema.exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2SalesInvoicesSalesInvoiceId = os
  .route({
    method: 'PATCH',
    path: '/v2/sales-invoices/{salesInvoiceId}',
    tags: ['Sales Invoices API'],
    summary: 'Update sales invoice',
    description:
      'Certain details of an existing sales invoice can be updated. For `draft` it is all values listed below, but for\nstatuses `paid` and `issued` there are certain additional requirements (`paymentDetails` and `emailDetails`,\nrespectively).',
    successDescription: 'The sales invoice object.',
  })
  .input(z.object({ salesInvoiceId: SalesInvoiceTokenSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BusinessAccountsAccounts = os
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
    z.object({
      iban: z
        .string()
        .meta({ examples: ['NL95MLLE1234567890'] })
        .exactOptional(),
      from: BusinessAccountTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BusinessAccountsAccounts = os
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
    z.object({
      name: z
        .string()
        .min(1)
        .max(80)
        .meta({
          description: 'The name of the business account, as shown to the account holder.',
          examples: ['Main Checking Account'],
        }),
      currency: AccountCurrencySchema,
      testmode: OauthTestmodeCreateSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BusinessAccountsAccountsBusinessAccountId = os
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
    z.object({
      businessAccountId: BusinessAccountTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BusinessAccountsAccountsBusinessAccountIdTransactions = os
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
    z.object({
      businessAccountId: BusinessAccountTokenSchema,
      creditDebitIndicator: CreditDebitIndicatorSchema.exactOptional(),
      processedAfter: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2025-02-01T00:00:00+00:00'] })
        .exactOptional(),
      processedBefore: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2025-02-26T23:59:59+00:00'] })
        .exactOptional(),
      from: BusinessAccountTransactionTokenSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionId = os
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
    z.object({
      businessAccountId: BusinessAccountTokenSchema,
      transactionId: BusinessAccountTransactionTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BusinessAccountsTransfers = os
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
  .input(TransferRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BusinessAccountsTransfersBusinessAccountsTransferId = os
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
    z.object({
      businessAccountsTransferId: BusinessAccountTransferTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BusinessAccountsPayeeVerifications = os
  .route({
    method: 'POST',
    path: '/v2/business-accounts/payee-verifications',
    tags: ['Verify Payee API'],
    summary: 'Verify Payee',
    description:
      '> 🚧 Beta feature\n>\n> This feature is currently in beta testing, and the final specification may still change.\n\nPerform a Verification of Payee (VoP) check. This allows you to verify the account holder name against the\nrecords held by the receiving bank before initiating a transfer.\n\nThe verification result indicates whether the provided name matches, closely matches, or does not match the\nname on file at the receiving bank. This helps prevent misdirected payments.\n\n### Simulating verification scenarios in test mode\n\nIn test mode, you can simulate various verification outcomes by adjusting the creditor name in the\n`creditorBankAccount.accountHolderName` property. This allows you to test all possible Verification of Payee\nresults without needing special properties. The names are case insensitive.\n\n| Account holder name                    | Scenario                                      | Verification result | Suggested name |\n|----------------------------------------|-----------------------------------------------|---------------------|----------------|\n| `John Close Match`                     | Name closely matches the bank records          | `close-match`       | `John Match`   |\n| `John No Match`                        | Name does not match the bank records           | `no-match`          | —              |\n| `John Unavailable`                     | Verification is not available                  | `not-available`     | —              |\n| Any other name                         | Default: name matches the bank records         | `match`             | —              |',
    successDescription: 'The verification result object.',
  })
  .input(VerificationOfPayeeRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BusinessAccountsDraftTransfers = os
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
    z.object({
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      status: DraftTransferStatusSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BusinessAccountsDraftTransfers = os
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
  .input(CreateDraftTransferRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BusinessAccountsDraftTransfersDraftTransferId = os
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
    z.object({
      draftTransferId: DraftTransferTokenSchema,
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2BusinessAccountsDraftTransfersDraftTransferId = os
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
    z.object({
      draftTransferId: DraftTransferTokenSchema,
      testmode: TestmodeSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Payouts = os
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
    z.object({
      balanceId: z
        .string()
        .regex(/^bal_.+/)
        .nullable()
        .meta({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] })
        .exactOptional(),
      from: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(250),
            )
            .nullable()
            .meta({ examples: [50] }),
        )
        .exactOptional(),
      sort: SortingSchema.exactOptional(),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Payouts = os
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
  .input(PayoutRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PayoutsPayoutId = os
  .route({
    method: 'GET',
    path: '/v2/payouts/{payoutId}',
    tags: ['Payouts API'],
    summary: 'Get payout',
    description: 'Retrieve a single payout by its ID.',
    successDescription: 'The payout object.',
  })
  .input(
    z.object({
      payoutId: z.string().meta({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2PayoutsPayoutId = os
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
    z.object({
      payoutId: z.string().meta({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }),
      testmode: z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
