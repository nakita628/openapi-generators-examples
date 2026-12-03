import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountCurrencySchema,
  AddressSchema,
  AmountNullableSchema,
  AmountSchema,
  BalanceReportGroupingSchema,
  BalanceTokenSchema,
  BillingAddressSchema,
  BusinessAccountResponseSchema,
  BusinessAccountTokenSchema,
  BusinessAccountTransactionTokenSchema,
  BusinessAccountTransferTokenSchema,
  CancelUrlSchema,
  CaptureResponseSchema,
  CaptureStatusSchema,
  CaptureTokenSchema,
  ChargebackTokenSchema,
  ClientLinkRequestSchema,
  ClientLinkResponseSchema,
  ConnectBalanceTransferTokenSchema,
  ConnectRouteTokenSchema,
  CreateDraftTransferRequestSchema,
  CreateReportRequestSchema,
  CreateWebhookSchema,
  CreatedAtSchema,
  CreditDebitIndicatorSchema,
  CurrenciesSchema,
  CustomerResponseSchema,
  CustomerTokenSchema,
  DescriptionSchema,
  DisputeDefenseTokenSchema,
  DisputeEmbedSchema,
  DisputeSortResponseDueBeforeSchema,
  DisputeSortUpdatedAtSchema,
  DisputeStatusSchema,
  DisputeTokenSchema,
  DraftTransferResponseSchema,
  DraftTransferStatusSchema,
  DraftTransferTokenSchema,
  DueDateSchema,
  EntityBalanceReportSchema,
  EntityBalanceSchema,
  EntityBalanceTransactionSchema,
  EntityBalanceTransferResponseSchema,
  EntityBalanceTransferSchema,
  EntityCapabilitySchema,
  EntityChargebackSchema,
  EntityClientSchema,
  EntityCustomerSchema,
  EntityDisputeDefenseSchema,
  EntityDisputeEmbeddedSchema,
  EntityFileSchema,
  EntityInvoiceSchema,
  EntityMethodGetSchema,
  EntityOnboardingStatusSchema,
  EntityOrganizationSchema,
  EntityPairingCodeSchema,
  EntityPayoutResponseSchema,
  EntityPermissionSchema,
  EntityReportSchema,
  EntitySession2Schema,
  EntitySettlementBaseSchema,
  EntitySettlementSchema,
  EntityTerminalSchema,
  EntityUnmatchedCreditTransferSchema,
  EntityWebhookEventSchema,
  EntityWebhookSchema,
  EvidenceTypeSchema,
  FilePurposeSchema,
  FileTokenSchema,
  GiftcardSchema,
  InvoiceTokenSchema,
  IssuerSchema,
  LineCategoriesSchema,
  ListBusinessAccountResponseSchema,
  ListCaptureResponseSchema,
  ListCountSchema,
  ListCustomerResponseSchema,
  ListEntityBalanceSchema,
  ListEntityChargebackSchema,
  ListEntityClientSchema,
  ListEntityDisputeDefenseSchema,
  ListEntityDisputeSchema,
  ListEntityFileSchema,
  ListEntityInvoiceSchema,
  ListEntityMethodAllSchema,
  ListEntityMethodSchema,
  ListEntityPayoutSchema,
  ListEntityPermissionSchema,
  ListEntityTerminalSchema,
  ListEntityUnmatchedCreditTransferSchema,
  ListEntityWebhookSchema,
  ListLinksSchema,
  ListMandateResponseSchema,
  ListPaymentResponseSchema,
  ListProfileResponseSchema,
  ListRefundResponseSchema,
  ListRouteGetResponseSchema,
  ListSalesInvoiceResponseSchema,
  ListSettlementCaptureResponseSchema,
  ListSettlementChargebackResponseSchema,
  ListSettlementPaymentResponseSchema,
  ListSettlementRefundResponseSchema,
  ListSubscriptionResponseSchema,
  Locale2Schema,
  LocaleSchema,
  MandateRequestSchema,
  MandateResponseSchema,
  MandateScopesSchema,
  MandateTokenSchema,
  MetadataSchema,
  MethodIdSchema,
  MethodIdWithIssuerSchema,
  MethodIncludeWalletsParameterSchema,
  MethodRequestSchema,
  MethodResourceParameterSchema,
  ModeSchema,
  NextSettlementIdSchema,
  OauthTestmodeCreateSchema,
  OauthTestmodeSchema,
  OnboardingVatRegulationSchema,
  OpenSettlementIdSchema,
  OrganizationTokenSchema,
  PaymentAddressSchema,
  PaymentLineItemSchema,
  PaymentLinkMethodsSchema,
  PaymentLinkResponseSchema,
  PaymentLinkSequenceTypeSchema,
  PaymentLinkTokenSchema,
  PaymentRequestSchema,
  PaymentResponseSchema,
  PaymentTokenSchema,
  PayoutRequestSchema,
  PermissionTokenSchema,
  ProfileIdSchema,
  ProfileRequestSchema,
  ProfileResponseSchema,
  ProfileTokenSchema,
  RedirectUrlSchema,
  RefundRequestSchema,
  RefundResponseSchema,
  RefundTokenSchema,
  ReportTokenSchema,
  ResolutionTypeSchema,
  RestrictPaymentMethodsToCountrySchema,
  RouteCreateResponseSchema,
  RouteDestinationTypeSchema,
  RouteGetResponseSchema,
  SalesInvoiceRequestSchema,
  SalesInvoiceResponseSchema,
  SalesInvoiceTokenSchema,
  SequenceTypeSchema,
  SessionRequestSchema,
  SessionResponseSchema,
  SessionTokenSchema,
  SettlementConvenienceLinksSchema,
  SettlementTokenSchema,
  ShipmentTokenSchema,
  ShippingAddressSchema,
  SortingSchema,
  SubscriptionMethodSchema,
  SubscriptionResponseSchema,
  SubscriptionStatusSchema,
  SubscriptionTokenSchema,
  TerminalPairingCodeTokenSchema,
  TerminalTokenSchema,
  TestmodeCreateSchema,
  TestmodePatchSchema,
  TestmodeSchema,
  TransactionResponseSchema,
  TransferRequestSchema,
  TransferResponseSchema,
  UnmatchedCreditTransferActionResponseSchema,
  UnmatchedCreditTransferTokenSchema,
  UpdateValuesSalesInvoiceSchema,
  UrlNullableSchema,
  UrlSchema,
  VerificationOfPayeeRequestSchema,
  VerificationOfPayeeResponseSchema,
  VoucherSchema,
  WebhookEventTokenSchema,
  WebhookEventTypesSchema,
  WebhookTokenSchema,
  WebhookUrlSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Balances: t.procedure
    .input(
      z.object({
        currency: z
          .string()
          .nullable()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          balances: z
            .array(ListEntityBalanceSchema)
            .meta({
              description:
                'An array of balance objects. For a complete reference of\nthe balance object, refer to the [Get balance endpoint](get-balance) documentation.',
            }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesBalanceId: t.procedure
    .input(
      z.object({
        balanceId: BalanceTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesPrimary: t.procedure.output(EntityBalanceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2BalancesBalanceIdReport: t.procedure
    .input(
      z.object({
        balanceId: BalanceTokenSchema,
        from: z.string().meta({ examples: ['2024-01-01'] }),
        until: z.string().meta({ examples: ['2024-02-01'] }),
        grouping: BalanceReportGroupingSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityBalanceReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesBalanceIdTransactions: t.procedure
    .input(
      z.object({
        balanceId: BalanceTokenSchema,
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          balance_transactions: z
            .array(EntityBalanceTransactionSchema)
            .meta({ description: 'An array of balance transaction objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Reports: t.procedure.input(CreateReportRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ReportsReportId: t.procedure
    .input(z.object({ reportId: ReportTokenSchema }))
    .output(EntityReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Settlements: t.procedure
    .input(
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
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
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          settlements: z
            .array(EntitySettlementSchema)
            .meta({
              description:
                'An array of settlement objects. For a complete reference\nof the settlement object, refer to the [Get settlement endpoint](get-settlement) documentation.',
            }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementId: t.procedure
    .input(z.object({ settlementId: SettlementTokenSchema }))
    .output(EntitySettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsOpen: t.procedure
    .output(
      z.intersection(
        EntitySettlementBaseSchema,
        z.object({
          id: OpenSettlementIdSchema.exactOptional(),
          _links: SettlementConvenienceLinksSchema.exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsNext: t.procedure
    .output(
      z.intersection(
        EntitySettlementBaseSchema,
        z.object({
          id: NextSettlementIdSchema.exactOptional(),
          _links: SettlementConvenienceLinksSchema.exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdPayments: t.procedure
    .input(
      z.object({
        settlementId: SettlementTokenSchema,
        from: PaymentTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          payments: z
            .array(ListSettlementPaymentResponseSchema)
            .meta({ description: 'An array of payment objects.' })
            .exactOptional(),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdCaptures: t.procedure
    .input(
      z.object({
        settlementId: SettlementTokenSchema,
        from: CaptureTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          captures: z
            .array(ListSettlementCaptureResponseSchema)
            .meta({ description: 'An array of capture objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdRefunds: t.procedure
    .input(
      z.object({
        settlementId: SettlementTokenSchema,
        from: RefundTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          refunds: z
            .array(ListSettlementRefundResponseSchema)
            .meta({ description: 'An array of refund objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdChargebacks: t.procedure
    .input(
      z.object({
        settlementId: SettlementTokenSchema,
        from: ChargebackTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          chargebacks: z
            .array(ListSettlementChargebackResponseSchema)
            .meta({ description: 'A list of chargeback objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Invoices: t.procedure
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
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          invoices: z
            .array(ListEntityInvoiceSchema)
            .meta({
              description:
                'An array of invoice objects. For a complete reference of\nthe invoice object, refer to the [Get invoice endpoint](get-invoice) documentation.',
            }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicesInvoiceId: t.procedure
    .input(z.object({ invoiceId: InvoiceTokenSchema }))
    .output(EntityInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Permissions: t.procedure
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          permissions: z
            .array(ListEntityPermissionSchema)
            .meta({ description: 'An array of permission objects.' }),
        }),
        _links: z
          .object({
            self: UrlSchema.meta({ description: 'The URL to the current set of items.' }),
            documentation: UrlSchema,
          })
          .meta({
            description:
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PermissionsPermissionId: t.procedure
    .input(
      z.object({
        permissionId: PermissionTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrganizationsOrganizationId: t.procedure
    .input(
      z.object({
        organizationId: OrganizationTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrganizationsMe: t.procedure.output(EntityOrganizationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2OrganizationsMePartner: t.procedure
    .output(
      z.object({
        resource: z
          .string()
          .meta({
            description:
              'Indicates the response contains a partner status object. Will always contain the string `partner` for\nthis endpoint.',
            examples: ['partner'],
            readOnly: true,
          }),
        partnerType: z
          .enum(['oauth', 'signuplink', 'useragent'])
          .nullable()
          .meta({
            description:
              'Indicates the type of partner. Will be `null` if the currently authenticated organization is not\nenrolled as a partner.',
            examples: ['oauth'],
            readOnly: true,
          }),
        isCommissionPartner: z
          .boolean()
          .meta({
            description: 'Whether the current organization is receiving commissions.',
            examples: [true],
            readOnly: true,
          })
          .exactOptional(),
        userAgentTokens: z
          .array(
            z.object({
              token: z
                .string()
                .meta({ description: 'The unique User-Agent token.', examples: ['...'] })
                .exactOptional(),
              startsAt: z
                .string()
                .meta({
                  description: 'The date from which the token is active, in ISO 8601 format.',
                  examples: ['2024-01-01T00:00:00+00:00'],
                })
                .exactOptional(),
              endsAt: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The date until when the token will be active, in ISO 8601 format. Will be `null` if the token\ndoes not have an end date (yet).',
                  examples: ['2024-12-31T23:59:59+00:00'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of User-Agent token objects. Present if the organization is a partner of type `useragent`, or if\nthey were in the past.',
            readOnly: true,
          })
          .exactOptional(),
        partnerContractSignedAt: z
          .string()
          .nullable()
          .meta({
            description:
              'The date the partner contract was signed, in ISO 8601 format. Omitted if no contract has been signed\n(yet).',
            examples: ['2024-01-15T10:00:00+00:00'],
            readOnly: true,
          })
          .exactOptional(),
        partnerContractUpdateAvailable: z
          .boolean()
          .meta({
            description:
              "Whether an update to the partner contract is available and requiring the organization's agreement.",
            examples: [false],
            readOnly: true,
          })
          .exactOptional(),
        partnerContractExpiresAt: z
          .string()
          .meta({
            description:
              'The expiration date of the signed partner contract, in ISO 8601 format. Omitted if contract has no\nexpiration date (yet).',
            examples: ['2025-01-15T10:00:00+00:00'],
            readOnly: true,
          })
          .exactOptional(),
        _links: z
          .object({
            self: UrlSchema.exactOptional(),
            signuplink: UrlSchema.meta({
              description:
                'The URL that can be used to have new organizations sign up and be automatically linked to this\npartner. Will be omitted if the partner is not of type `signuplink`.',
            }).exactOptional(),
            documentation: UrlSchema.exactOptional(),
          })
          .meta({
            description:
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Profiles: t.procedure
    .input(
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          profiles: z
            .array(ListProfileResponseSchema)
            .meta({ description: 'An array of profile objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Profiles: t.procedure
    .input(ProfileRequestSchema)
    .output(ProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProfilesProfileId: t.procedure
    .input(
      z.object({
        profileId: ProfileTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(ProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileId: t.procedure
    .input(z.object({ profileId: ProfileTokenSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ProfilesProfileId: t.procedure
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
            description:
              "The products or services offered by the profile's website or application.",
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
        mode: ModeSchema.meta({
          description:
            'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
        }).exactOptional(),
      }),
    )
    .output(ProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProfilesMe: t.procedure.output(ProfileResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2OnboardingMe: t.procedure.output(EntityOnboardingStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2OnboardingMe: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Capabilities: t.procedure
    .output(
      z.object({
        count: z
          .int()
          .meta({ description: 'The number of items in this result set.', examples: [2] }),
        _embedded: z.object({ capabilities: z.array(EntityCapabilitySchema) }),
        _links: z.object({ documentation: UrlSchema.exactOptional() }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Clients: t.procedure
    .input(
      z.object({
        embed: z.string().nullable().exactOptional(),
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema.exactOptional(),
        _embedded: z
          .object({
            clients: z
              .array(
                z.intersection(
                  ListEntityClientSchema,
                  z.object({
                    _embedded: z
                      .object({
                        organization: EntityOrganizationSchema.exactOptional(),
                        onboarding: EntityOnboardingStatusSchema.exactOptional(),
                        capabilities: z.array(EntityCapabilitySchema).exactOptional(),
                      })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({
                description:
                  'An array of client objects. For a complete reference of the client object, refer to the\n[Get client endpoint](get-client) documentation.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        _links: ListLinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ClientsOrganizationId: t.procedure
    .input(
      z.object({
        organizationId: OrganizationTokenSchema,
        embed: z.string().nullable().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        EntityClientSchema,
        z.object({
          _embedded: z
            .object({
              organization: EntityOrganizationSchema.exactOptional(),
              onboarding: EntityOnboardingStatusSchema.exactOptional(),
              capabilities: z.array(EntityCapabilitySchema).exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ClientLinks: t.procedure
    .input(ClientLinkRequestSchema)
    .output(ClientLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
    .input(
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        eventTypes: WebhookEventTypesSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          webhooks: z.array(ListEntityWebhookSchema).meta({ description: 'A list of webhooks.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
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
    .output(CreateWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: WebhookTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(
      z.object({ webhookId: WebhookTokenSchema, testmode: OauthTestmodeSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WebhooksWebhookId: t.procedure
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
    .output(EntityWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WebhooksWebhookIdPing: t.procedure
    .input(
      z.object({ webhookId: WebhookTokenSchema, testmode: OauthTestmodeSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsWebhookEventId: t.procedure
    .input(
      z.object({
        webhookEventId: WebhookEventTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityWebhookEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConnectBalanceTransfers: t.procedure
    .input(
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          connect_balance_transfers: z
            .array(EntityBalanceTransferResponseSchema)
            .meta({ description: 'A list of Connect balance transfers.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ConnectBalanceTransfers: t.procedure
    .input(EntityBalanceTransferSchema)
    .output(EntityBalanceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConnectBalanceTransfersBalanceTransferId: t.procedure
    .input(
      z.object({
        balanceTransferId: ConnectBalanceTransferTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityBalanceTransferResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Payments: t.procedure
    .input(
      z.object({
        from: PaymentTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          payments: z
            .array(ListPaymentResponseSchema)
            .meta({ description: 'An array of payment objects.' })
            .exactOptional(),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Payments: t.procedure
    .input(z.object({ include: z.string().nullable().exactOptional(), body: PaymentRequestSchema }))
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentId: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        include: z.string().nullable().exactOptional(),
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(PaymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentsPaymentId: t.procedure
    .input(
      z.object({ paymentId: PaymentTokenSchema, testmode: TestmodeCreateSchema.exactOptional() }),
    )
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PaymentsPaymentId: t.procedure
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
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdReleaseAuthorization: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        profileId: ProfileIdSchema.exactOptional(),
        testmode: TestmodeCreateSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UnmatchedCreditTransfers: t.procedure
    .input(
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          'unmatched-credit-transfers': z
            .array(ListEntityUnmatchedCreditTransferSchema)
            .meta({ description: 'An array of unmatched credit transfer objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UnmatchedCreditTransfersUnmatchedCreditTransferId: t.procedure
    .input(z.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }))
    .output(EntityUnmatchedCreditTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatch: t.procedure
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
    .output(UnmatchedCreditTransferActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturn: t.procedure
    .input(z.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }))
    .output(UnmatchedCreditTransferActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Sessions: t.procedure
    .input(SessionRequestSchema)
    .output(SessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SessionsSessionId: t.procedure
    .input(z.object({ sessionId: SessionTokenSchema }))
    .output(SessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Methods: t.procedure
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
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .int()
          .meta({
            description:
              'The number of payment method objects in this result set.\nResults are **not** paginated.',
            examples: [5],
          }),
        _embedded: z.object({
          methods: z
            .array(ListEntityMethodSchema)
            .meta({
              description:
                'An array of payment method objects. For a complete\nreference of the payment method object, refer\nto the [Get payment method endpoint](get-method)\ndocumentation.',
            }),
        }),
        _links: z.object({ self: UrlSchema, documentation: UrlSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MethodsAll: t.procedure
    .input(
      z.object({
        locale: LocaleSchema.exactOptional(),
        amount: AmountSchema.exactOptional(),
        include: z.string().nullable().exactOptional(),
        sequenceType: SequenceTypeSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .int()
          .meta({
            description:
              'The number of payment method objects in this result set. Results are **not** paginated.',
            examples: [5],
          }),
        _embedded: z.object({
          methods: z
            .array(ListEntityMethodAllSchema)
            .meta({
              description:
                'An array of payment method objects. For a complete\nreference of the payment method object, refer to the [Get payment method endpoint](get-method)\ndocumentation.',
            }),
        }),
        _links: z.object({ self: UrlSchema, documentation: UrlSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MethodsMethodId: t.procedure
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
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityMethodGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProfilesProfileIdMethodsMethodId: t.procedure
    .input(z.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }))
    .output(EntityMethodGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileIdMethodsMethodId: t.procedure
    .input(z.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId: t.procedure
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
    .output(z.xor([GiftcardSchema, VoucherSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRefunds: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        from: RefundTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          refunds: z
            .array(ListRefundResponseSchema)
            .meta({ description: 'An array of refund objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdRefunds: t.procedure
    .input(z.object({ paymentId: PaymentTokenSchema, body: RefundRequestSchema }))
    .output(RefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRefundsRefundId: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        refundId: RefundTokenSchema,
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(RefundResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentsPaymentIdRefundsRefundId: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        refundId: RefundTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Refunds: t.procedure
    .input(
      z.object({
        from: RefundTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        embed: z.string().nullable().exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          refunds: z
            .array(ListRefundResponseSchema)
            .meta({ description: 'An array of refund objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdChargebacks: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        from: ChargebackTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          chargebacks: z
            .array(ListEntityChargebackSchema)
            .meta({ description: 'A list of chargeback objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdChargebacksChargebackId: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        chargebackId: ChargebackTokenSchema,
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityChargebackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Chargebacks: t.procedure
    .input(
      z.object({
        from: ChargebackTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: ProfileTokenSchema.nullable().exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          chargebacks: z
            .array(ListEntityChargebackSchema)
            .meta({ description: 'A list of chargeback objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdCaptures: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        from: CaptureTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          captures: z
            .array(ListCaptureResponseSchema)
            .meta({ description: 'An array of capture objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdCaptures: t.procedure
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
        amount: AmountNullableSchema.meta({
          description:
            'The amount captured. If no amount is provided, the full authorized amount is captured.',
        }).exactOptional(),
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
    .output(CaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdCapturesCaptureId: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        captureId: CaptureTokenSchema,
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(CaptureResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WalletsApplepaySessions: t.procedure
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
    .output(EntitySession2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinks: t.procedure
    .input(
      z.object({
        from: PaymentLinkTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          payment_links: z
            .array(PaymentLinkResponseSchema)
            .meta({ description: 'An array of payment link objects.' })
            .exactOptional(),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentLinks: t.procedure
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
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinksPaymentLinkId: t.procedure
    .input(
      z.object({
        paymentLinkId: PaymentLinkTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentLinksPaymentLinkId: t.procedure
    .input(
      z.object({ paymentLinkId: PaymentLinkTokenSchema, testmode: TestmodeSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PaymentLinksPaymentLinkId: t.procedure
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
        minimumAmount: AmountSchema.meta({
          description:
            'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
        }).exactOptional(),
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
        billingAddress: PaymentAddressSchema.meta({
          description:
            "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        }).exactOptional(),
        shippingAddress: PaymentAddressSchema.meta({
          description:
            "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        }).exactOptional(),
        testmode: TestmodePatchSchema.exactOptional(),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinksPaymentLinkIdPayments: t.procedure
    .input(
      z.object({
        paymentLinkId: PaymentLinkTokenSchema,
        from: PaymentTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          payments: z
            .array(ListPaymentResponseSchema)
            .meta({ description: 'An array of payment objects.' })
            .exactOptional(),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Terminals: t.procedure
    .input(
      z.object({
        from: TerminalTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          terminals: z
            .array(ListEntityTerminalSchema)
            .meta({ description: 'An array of terminal objects.' })
            .exactOptional(),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsTerminalId: t.procedure
    .input(
      z.object({
        terminalId: TerminalTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityTerminalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsPairingCodes: t.procedure
    .input(
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: z
          .string()
          .meta({ examples: ['pfl_QkEhN94Ba'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema.exactOptional(),
        _embedded: z
          .object({
            'terminal-pairing-codes': z
              .array(z.object({}))
              .meta({
                description:
                  'An array of terminal pairing code objects. For a complete reference of the terminal pairing code\nobject, refer to the [Get terminal pairing code endpoint](terminals-get-pairing-code)\ndocumentation.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        _links: ListLinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsPairingCodes: t.procedure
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
    .output(EntityPairingCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsPairingCodesPairingCodeId: t.procedure
    .input(
      z.object({
        pairingCodeId: TerminalPairingCodeTokenSchema,
        include: z.string().nullable().exactOptional(),
      }),
    )
    .output(EntityPairingCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TerminalsPairingCodesPairingCodeId: t.procedure
    .input(z.object({ pairingCodeId: TerminalPairingCodeTokenSchema }))
    .output(EntityPairingCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdDisputes: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        from: z
          .string()
          .nullable()
          .meta({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema.exactOptional(),
        _embedded: z
          .object({ disputes: z.array(EntityDisputeEmbeddedSchema).exactOptional() })
          .exactOptional(),
        _links: ListLinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Disputes: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .nullable()
          .meta({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [10] })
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
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema.exactOptional(),
        updatedUntil: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The fixed upper watermark for an update-time synchronization scan. Not present on ordinary list\nrequests.',
            examples: ['2026-01-15T11:00:00Z'],
            readOnly: true,
          })
          .exactOptional(),
        _embedded: z
          .object({
            disputes: z
              .array(ListEntityDisputeSchema)
              .meta({ description: 'An array of dispute objects.' })
              .exactOptional(),
          })
          .exactOptional(),
        _links: ListLinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeId: t.procedure
    .input(
      z.object({
        disputeId: DisputeTokenSchema,
        embed: DisputeEmbedSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityDisputeEmbeddedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdDefenses: t.procedure
    .input(
      z.object({
        disputeId: DisputeTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        from: z
          .string()
          .nullable()
          .meta({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema.exactOptional(),
        _embedded: z
          .object({
            disputeDefenses: z
              .array(ListEntityDisputeDefenseSchema)
              .meta({ description: 'An array of dispute defense objects.' })
              .exactOptional(),
          })
          .exactOptional(),
        _links: ListLinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdDefenses: t.procedure
    .input(
      z.object({
        disputeId: DisputeTokenSchema,
        testmode: z
          .boolean()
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdResolutions: t.procedure
    .input(
      z.object({
        disputeId: DisputeTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        type: ResolutionTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdDefensesDefenseId: t.procedure
    .input(
      z.object({
        disputeId: DisputeTokenSchema,
        defenseId: DisputeDefenseTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityDisputeDefenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Files: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        from: z.string().nullable().exactOptional(),
        purpose: FilePurposeSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _embedded: z
          .object({ files: z.array(ListEntityFileSchema).exactOptional() })
          .exactOptional(),
        count: ListCountSchema.exactOptional(),
        _links: z
          .object({ self: UrlSchema.exactOptional(), documentation: UrlSchema.exactOptional() })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Files: t.procedure.output(EntityFileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FilesFileId: t.procedure
    .input(z.object({ fileId: FileTokenSchema }))
    .output(EntityFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRoutes: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          routes: z
            .array(ListRouteGetResponseSchema)
            .meta({ description: 'An array of route objects.' }),
        }),
        _links: z
          .object({
            self: UrlSchema.meta({
              description: 'The URL to the current set of items.',
            }).exactOptional(),
            documentation: UrlSchema.exactOptional(),
          })
          .meta({
            description:
              'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdRoutes: t.procedure
    .input(
      z.object({
        paymentId: PaymentTokenSchema,
        amount: AmountSchema.meta({ description: 'The amount to be routed.' }),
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
    .output(RouteCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRoutesRouteId: t.procedure
    .input(z.object({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }))
    .output(RouteGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Customers: t.procedure
    .input(
      z.object({
        from: CustomerTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          customers: z
            .array(ListCustomerResponseSchema)
            .meta({ description: 'An array of customer objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Customers: t.procedure
    .input(EntityCustomerSchema)
    .output(CustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerId: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(CustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerId: t.procedure
    .input(z.object({ customerId: CustomerTokenSchema, testmode: TestmodeSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomersCustomerId: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        body: z.intersection(
          EntityCustomerSchema,
          z.object({ testmode: TestmodePatchSchema.exactOptional() }),
        ),
      }),
    )
    .output(CustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdPayments: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        from: PaymentTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          payments: z
            .array(ListPaymentResponseSchema)
            .meta({ description: 'An array of payment objects.' })
            .exactOptional(),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdPayments: t.procedure
    .input(z.object({ customerId: CustomerTokenSchema, body: PaymentRequestSchema }))
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdMandates: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        from: MandateTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        scopes: z.array(MandateScopesSchema).exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          mandates: z
            .array(ListMandateResponseSchema)
            .meta({ description: 'An array of mandate objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdMandates: t.procedure
    .input(z.object({ customerId: CustomerTokenSchema, body: MandateRequestSchema }))
    .output(MandateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdMandatesMandateId: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        mandateId: MandateTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(MandateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdMandatesMandateId: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        mandateId: MandateTokenSchema,
        testmode: TestmodeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptions: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        from: SubscriptionTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          subscriptions: z
            .array(ListSubscriptionResponseSchema)
            .meta({ description: 'An array of subscription objects.' })
            .exactOptional(),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdSubscriptions: t.procedure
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
        amount: AmountSchema.meta({
          description:
            'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
        }).exactOptional(),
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
        metadata: MetadataSchema.meta({
          description:
            'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
        }).exactOptional(),
        webhookUrl: z
          .string()
          .nullable()
          .meta({
            description:
              "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
            examples: ['https://example.com/webhook'],
          })
          .exactOptional(),
        mandateId: MandateTokenSchema.nullable()
          .meta({ description: 'The mandate used for this subscription, if any.' })
          .exactOptional(),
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
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        testmode: TestmodeSchema.exactOptional(),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        amount: AmountSchema.meta({
          description: 'Update the amount for future payments of this subscription.',
        }).exactOptional(),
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
        metadata: MetadataSchema.meta({
          description:
            'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
        }).exactOptional(),
        webhookUrl: z
          .string()
          .meta({
            description:
              "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
            examples: ['https://example.com/webhook'],
          })
          .exactOptional(),
        mandateId: MandateTokenSchema.meta({
          description: 'The mandate used for this subscription, if any.',
        }).exactOptional(),
        testmode: TestmodePatchSchema.exactOptional(),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Subscriptions: t.procedure
    .input(
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        profileId: z
          .string()
          .nullable()
          .meta({ examples: ['pfl_QkEhN94Ba'] })
          .exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          subscriptions: z
            .array(ListSubscriptionResponseSchema)
            .meta({ description: 'A list of subscription objects.' })
            .exactOptional(),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptionsSubscriptionIdPayments: t.procedure
    .input(
      z.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        from: PaymentTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          payments: z
            .array(ListPaymentResponseSchema)
            .meta({ description: 'An array of payment objects.' })
            .exactOptional(),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SalesInvoices: t.procedure
    .input(
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema.exactOptional(),
        _embedded: z
          .object({
            invoices: z
              .array(ListSalesInvoiceResponseSchema)
              .meta({
                description:
                  'An array of sales invoice objects. For a complete reference of the sales invoice object, refer to\nthe [Get sales invoice endpoint](get-sales-invoice) documentation.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        _links: ListLinksSchema.meta({ readOnly: true, writeOnly: false }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SalesInvoices: t.procedure
    .input(SalesInvoiceRequestSchema)
    .output(SalesInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(
      z.object({
        salesInvoiceId: SalesInvoiceTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(SalesInvoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(
      z.object({
        salesInvoiceId: SalesInvoiceTokenSchema,
        testmode: TestmodeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(
      z.object({
        salesInvoiceId: SalesInvoiceTokenSchema,
        body: z.intersection(
          UpdateValuesSalesInvoiceSchema,
          z.object({ testmode: TestmodePatchSchema.exactOptional() }),
        ),
      }),
    )
    .output(SalesInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccounts: t.procedure
    .input(
      z.object({
        iban: z
          .string()
          .meta({ examples: ['NL95MLLE1234567890'] })
          .exactOptional(),
        from: BusinessAccountTokenSchema.exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          businessAccounts: z
            .array(ListBusinessAccountResponseSchema)
            .meta({ description: 'An array of business account objects.' })
            .exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsAccounts: t.procedure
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
    .output(BusinessAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountId: t.procedure
    .input(
      z.object({
        businessAccountId: BusinessAccountTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(BusinessAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountIdTransactions: t.procedure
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
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          transactions: z
            .array(TransactionResponseSchema)
            .meta({ description: 'An array of transaction objects.' })
            .exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionId: t.procedure
    .input(
      z.object({
        businessAccountId: BusinessAccountTokenSchema,
        transactionId: BusinessAccountTransactionTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(TransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsTransfers: t.procedure
    .input(TransferRequestSchema)
    .output(TransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsTransfersBusinessAccountsTransferId: t.procedure
    .input(
      z.object({
        businessAccountsTransferId: BusinessAccountTransferTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(TransferResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsPayeeVerifications: t.procedure
    .input(VerificationOfPayeeRequestSchema)
    .output(VerificationOfPayeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsDraftTransfers: t.procedure
    .input(
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        status: DraftTransferStatusSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          draft_transfers: z
            .array(DraftTransferResponseSchema)
            .meta({ description: 'An array of draft transfer objects.' }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsDraftTransfers: t.procedure
    .input(CreateDraftTransferRequestSchema)
    .output(DraftTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsDraftTransfersDraftTransferId: t.procedure
    .input(
      z.object({
        draftTransferId: DraftTransferTokenSchema,
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(DraftTransferResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BusinessAccountsDraftTransfersDraftTransferId: t.procedure
    .input(
      z.object({
        draftTransferId: DraftTransferTokenSchema,
        testmode: TestmodeSchema.exactOptional(),
      }),
    )
    .output(DraftTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Payouts: t.procedure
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
          .int()
          .min(1)
          .max(250)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: ListCountSchema,
        _embedded: z.object({
          payouts: z
            .array(ListEntityPayoutSchema)
            .meta({
              description:
                'An array of payout objects. For a complete reference of the payout object, refer to the\n[Get payout endpoint](get-payout) documentation.',
            }),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Payouts: t.procedure
    .input(PayoutRequestSchema)
    .output(EntityPayoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PayoutsPayoutId: t.procedure
    .input(
      z.object({
        payoutId: z.string().meta({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityPayoutResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PayoutsPayoutId: t.procedure
    .input(
      z.object({
        payoutId: z.string().meta({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }),
        testmode: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(EntityPayoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
