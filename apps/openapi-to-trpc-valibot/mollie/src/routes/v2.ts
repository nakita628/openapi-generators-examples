import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          currency: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['EUR'] })),
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          balances: v.pipe(
            v.array(ListEntityBalanceSchema),
            v.description(
              'An array of balance objects. For a complete reference of\nthe balance object, refer to the [Get balance endpoint](get-balance) documentation.',
            ),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesBalanceId: t.procedure
    .input(
      v.object({
        balanceId: BalanceTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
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
      v.object({
        balanceId: BalanceTokenSchema,
        from: v.pipe(v.string(), v.metadata({ examples: ['2024-01-01'] })),
        until: v.pipe(v.string(), v.metadata({ examples: ['2024-02-01'] })),
        grouping: v.optional(BalanceReportGroupingSchema),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityBalanceReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesBalanceIdTransactions: t.procedure
    .input(
      v.object({
        balanceId: BalanceTokenSchema,
        from: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          balance_transactions: v.pipe(
            v.array(EntityBalanceTransactionSchema),
            v.description('An array of balance transaction objects.'),
          ),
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
    .input(v.object({ reportId: ReportTokenSchema }))
    .output(EntityReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Settlements: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          balanceId: v.nullable(BalanceTokenSchema),
          year: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2025'] })),
          month: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1'] })),
          currencies: v.pipe(
            v.nullable(CurrenciesSchema),
            v.metadata({ examples: ['EUR', 'EUR,GBP'] }),
          ),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          settlements: v.pipe(
            v.array(EntitySettlementSchema),
            v.description(
              'An array of settlement objects. For a complete reference\nof the settlement object, refer to the [Get settlement endpoint](get-settlement) documentation.',
            ),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementId: t.procedure
    .input(v.object({ settlementId: SettlementTokenSchema }))
    .output(EntitySettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsOpen: t.procedure
    .output(
      v.intersect([
        EntitySettlementBaseSchema,
        v.partial(
          v.object({ id: OpenSettlementIdSchema, _links: SettlementConvenienceLinksSchema }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsNext: t.procedure
    .output(
      v.intersect([
        EntitySettlementBaseSchema,
        v.partial(
          v.object({ id: NextSettlementIdSchema, _links: SettlementConvenienceLinksSchema }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdPayments: t.procedure
    .input(
      v.object({
        settlementId: SettlementTokenSchema,
        from: v.optional(PaymentTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        profileId: v.optional(ProfileTokenSchema),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            payments: v.pipe(
              v.array(ListSettlementPaymentResponseSchema),
              v.description('An array of payment objects.'),
            ),
          }),
        ),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdCaptures: t.procedure
    .input(
      v.object({
        settlementId: SettlementTokenSchema,
        from: v.optional(CaptureTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          captures: v.pipe(
            v.array(ListSettlementCaptureResponseSchema),
            v.description('An array of capture objects.'),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdRefunds: t.procedure
    .input(
      v.object({
        settlementId: SettlementTokenSchema,
        from: v.optional(RefundTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          refunds: v.pipe(
            v.array(ListSettlementRefundResponseSchema),
            v.description('An array of refund objects.'),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdChargebacks: t.procedure
    .input(
      v.object({
        settlementId: SettlementTokenSchema,
        from: v.optional(ChargebackTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          chargebacks: v.pipe(
            v.array(ListSettlementChargebackResponseSchema),
            v.description('A list of chargeback objects.'),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Invoices: t.procedure
    .input(
      v.partial(
        v.object({
          reference: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2024.10000'] })),
          year: v.pipe(v.nullable(v.string()), v.metadata({ examples: [2024] })),
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          invoices: v.pipe(
            v.array(ListEntityInvoiceSchema),
            v.description(
              'An array of invoice objects. For a complete reference of\nthe invoice object, refer to the [Get invoice endpoint](get-invoice) documentation.',
            ),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicesInvoiceId: t.procedure
    .input(v.object({ invoiceId: InvoiceTokenSchema }))
    .output(EntityInvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Permissions: t.procedure
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          permissions: v.pipe(
            v.array(ListEntityPermissionSchema),
            v.description('An array of permission objects.'),
          ),
        }),
        _links: v.pipe(
          v.object({
            self: v.pipe(UrlSchema, v.description('The URL to the current set of items.')),
            documentation: UrlSchema,
          }),
          v.description(
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PermissionsPermissionId: t.procedure
    .input(
      v.object({
        permissionId: PermissionTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrganizationsOrganizationId: t.procedure
    .input(
      v.object({
        organizationId: OrganizationTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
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
      v.object({
        resource: v.pipe(
          v.string(),
          v.description(
            'Indicates the response contains a partner status object. Will always contain the string `partner` for\nthis endpoint.',
          ),
          v.metadata({ examples: ['partner'], readOnly: true }),
        ),
        partnerType: v.pipe(
          v.nullable(v.picklist(['oauth', 'signuplink', 'useragent'])),
          v.description(
            'Indicates the type of partner. Will be `null` if the currently authenticated organization is not\nenrolled as a partner.',
          ),
          v.metadata({ examples: ['oauth'], readOnly: true }),
        ),
        isCommissionPartner: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the current organization is receiving commissions.'),
            v.metadata({ examples: [true], readOnly: true }),
          ),
        ),
        userAgentTokens: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  token: v.pipe(
                    v.string(),
                    v.description('The unique User-Agent token.'),
                    v.metadata({ examples: ['...'] }),
                  ),
                  startsAt: v.pipe(
                    v.string(),
                    v.description('The date from which the token is active, in ISO 8601 format.'),
                    v.metadata({ examples: ['2024-01-01T00:00:00+00:00'] }),
                  ),
                  endsAt: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The date until when the token will be active, in ISO 8601 format. Will be `null` if the token\ndoes not have an end date (yet).',
                    ),
                    v.metadata({ examples: ['2024-12-31T23:59:59+00:00'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'Array of User-Agent token objects. Present if the organization is a partner of type `useragent`, or if\nthey were in the past.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        partnerContractSignedAt: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The date the partner contract was signed, in ISO 8601 format. Omitted if no contract has been signed\n(yet).',
            ),
            v.metadata({ examples: ['2024-01-15T10:00:00+00:00'], readOnly: true }),
          ),
        ),
        partnerContractUpdateAvailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether an update to the partner contract is available and requiring the organization's agreement.",
            ),
            v.metadata({ examples: [false], readOnly: true }),
          ),
        ),
        partnerContractExpiresAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The expiration date of the signed partner contract, in ISO 8601 format. Omitted if contract has no\nexpiration date (yet).',
            ),
            v.metadata({ examples: ['2025-01-15T10:00:00+00:00'], readOnly: true }),
          ),
        ),
        _links: v.optional(
          v.pipe(
            v.partial(
              v.object({
                self: UrlSchema,
                signuplink: v.pipe(
                  UrlSchema,
                  v.description(
                    'The URL that can be used to have new organizations sign up and be automatically linked to this\npartner. Will be omitted if the partner is not of type `signuplink`.',
                  ),
                ),
                documentation: UrlSchema,
              }),
            ),
            v.description(
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Profiles: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          profiles: v.pipe(
            v.array(ListProfileResponseSchema),
            v.description('An array of profile objects.'),
          ),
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
      v.object({
        profileId: ProfileTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(ProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileId: t.procedure
    .input(v.object({ profileId: ProfileTokenSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ProfilesProfileId: t.procedure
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
        mode: v.optional(
          v.pipe(
            ModeSchema,
            v.description(
              'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
            ),
          ),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Capabilities: t.procedure
    .output(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of items in this result set.'),
          v.metadata({ examples: [2] }),
        ),
        _embedded: v.object({ capabilities: v.array(EntityCapabilitySchema) }),
        _links: v.partial(v.object({ documentation: UrlSchema })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Clients: t.procedure
    .input(
      v.partial(
        v.object({
          embed: v.nullable(v.string()),
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          count: ListCountSchema,
          _embedded: v.partial(
            v.object({
              clients: v.pipe(
                v.array(
                  v.intersect([
                    ListEntityClientSchema,
                    v.partial(
                      v.object({
                        _embedded: v.partial(
                          v.object({
                            organization: EntityOrganizationSchema,
                            onboarding: EntityOnboardingStatusSchema,
                            capabilities: v.array(EntityCapabilitySchema),
                          }),
                        ),
                      }),
                    ),
                  ]),
                ),
                v.description(
                  'An array of client objects. For a complete reference of the client object, refer to the\n[Get client endpoint](get-client) documentation.',
                ),
              ),
            }),
          ),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ClientsOrganizationId: t.procedure
    .input(
      v.object({
        organizationId: OrganizationTokenSchema,
        embed: v.optional(v.nullable(v.string())),
      }),
    )
    .output(
      v.intersect([
        EntityClientSchema,
        v.partial(
          v.object({
            _embedded: v.partial(
              v.object({
                organization: EntityOrganizationSchema,
                onboarding: EntityOnboardingStatusSchema,
                capabilities: v.array(EntityCapabilitySchema),
              }),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          eventTypes: WebhookEventTypesSchema,
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          webhooks: v.pipe(v.array(ListEntityWebhookSchema), v.description('A list of webhooks.')),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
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
    )
    .output(CreateWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: WebhookTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(v.object({ webhookId: WebhookTokenSchema, testmode: v.optional(OauthTestmodeSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WebhooksWebhookId: t.procedure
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
    )
    .output(EntityWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WebhooksWebhookIdPing: t.procedure
    .input(v.object({ webhookId: WebhookTokenSchema, testmode: v.optional(OauthTestmodeSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsWebhookEventId: t.procedure
    .input(
      v.object({
        webhookEventId: WebhookEventTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityWebhookEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConnectBalanceTransfers: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          connect_balance_transfers: v.pipe(
            v.array(EntityBalanceTransferResponseSchema),
            v.description('A list of Connect balance transfers.'),
          ),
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
      v.object({
        balanceTransferId: ConnectBalanceTransferTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityBalanceTransferResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Payments: t.procedure
    .input(
      v.partial(
        v.object({
          from: PaymentTokenSchema,
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          profileId: ProfileTokenSchema,
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            payments: v.pipe(
              v.array(ListPaymentResponseSchema),
              v.description('An array of payment objects.'),
            ),
          }),
        ),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Payments: t.procedure
    .input(v.object({ include: v.optional(v.nullable(v.string())), body: PaymentRequestSchema }))
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentId: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        include: v.optional(v.nullable(v.string())),
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(PaymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentsPaymentId: t.procedure
    .input(v.object({ paymentId: PaymentTokenSchema, testmode: v.optional(TestmodeCreateSchema) }))
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PaymentsPaymentId: t.procedure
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
    )
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdReleaseAuthorization: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        profileId: v.optional(ProfileIdSchema),
        testmode: v.optional(TestmodeCreateSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UnmatchedCreditTransfers: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          'unmatched-credit-transfers': v.pipe(
            v.array(ListEntityUnmatchedCreditTransferSchema),
            v.description('An array of unmatched credit transfer objects.'),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UnmatchedCreditTransfersUnmatchedCreditTransferId: t.procedure
    .input(v.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }))
    .output(EntityUnmatchedCreditTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatch: t.procedure
    .input(
      v.object({
        unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema,
        paymentIds: v.pipe(
          v.array(PaymentTokenSchema),
          v.description('The IDs of the payments to match against the unmatched credit transfer.'),
        ),
      }),
    )
    .output(UnmatchedCreditTransferActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturn: t.procedure
    .input(v.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }))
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
    .input(v.object({ sessionId: SessionTokenSchema }))
    .output(SessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Methods: t.procedure
    .input(
      v.partial(
        v.object({
          sequenceType: SequenceTypeSchema,
          locale: LocaleSchema,
          amount: AmountSchema,
          resource: MethodResourceParameterSchema,
          billingCountry: v.pipe(v.string(), v.metadata({ examples: ['DE'] })),
          includeWallets: MethodIncludeWalletsParameterSchema,
          orderLineCategories: LineCategoriesSchema,
          profileId: ProfileTokenSchema,
          include: v.nullable(v.string()),
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of payment method objects in this result set.\nResults are **not** paginated.',
          ),
          v.metadata({ examples: [5] }),
        ),
        _embedded: v.object({
          methods: v.pipe(
            v.array(ListEntityMethodSchema),
            v.description(
              'An array of payment method objects. For a complete\nreference of the payment method object, refer\nto the [Get payment method endpoint](get-method)\ndocumentation.',
            ),
          ),
        }),
        _links: v.object({ self: UrlSchema, documentation: UrlSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MethodsAll: t.procedure
    .input(
      v.partial(
        v.object({
          locale: LocaleSchema,
          amount: AmountSchema,
          include: v.nullable(v.string()),
          sequenceType: SequenceTypeSchema,
          profileId: ProfileTokenSchema,
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of payment method objects in this result set. Results are **not** paginated.',
          ),
          v.metadata({ examples: [5] }),
        ),
        _embedded: v.object({
          methods: v.pipe(
            v.array(ListEntityMethodAllSchema),
            v.description(
              'An array of payment method objects. For a complete\nreference of the payment method object, refer to the [Get payment method endpoint](get-method)\ndocumentation.',
            ),
          ),
        }),
        _links: v.object({ self: UrlSchema, documentation: UrlSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MethodsMethodId: t.procedure
    .input(
      v.object({
        methodId: MethodIdSchema,
        locale: v.optional(LocaleSchema),
        currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
        profileId: v.optional(ProfileTokenSchema),
        include: v.optional(v.nullable(v.string())),
        sequenceType: v.optional(SequenceTypeSchema),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityMethodGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProfilesProfileIdMethodsMethodId: t.procedure
    .input(v.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }))
    .output(EntityMethodGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileIdMethodsMethodId: t.procedure
    .input(v.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId: t.procedure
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
    )
    .output(v.union([GiftcardSchema, VoucherSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId: t.procedure
    .input(
      v.object({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['edenred-france-sports'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRefunds: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        from: v.optional(RefundTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          refunds: v.pipe(
            v.array(ListRefundResponseSchema),
            v.description('An array of refund objects.'),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdRefunds: t.procedure
    .input(v.object({ paymentId: PaymentTokenSchema, body: RefundRequestSchema }))
    .output(RefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRefundsRefundId: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        refundId: RefundTokenSchema,
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(RefundResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentsPaymentIdRefundsRefundId: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        refundId: RefundTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Refunds: t.procedure
    .input(
      v.partial(
        v.object({
          from: RefundTokenSchema,
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          embed: v.nullable(v.string()),
          profileId: ProfileTokenSchema,
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          refunds: v.pipe(
            v.array(ListRefundResponseSchema),
            v.description('An array of refund objects.'),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdChargebacks: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        from: v.optional(ChargebackTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          chargebacks: v.pipe(
            v.array(ListEntityChargebackSchema),
            v.description('A list of chargeback objects.'),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdChargebacksChargebackId: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        chargebackId: ChargebackTokenSchema,
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityChargebackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Chargebacks: t.procedure
    .input(
      v.partial(
        v.object({
          from: ChargebackTokenSchema,
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          embed: v.nullable(v.string()),
          sort: SortingSchema,
          profileId: v.nullable(ProfileTokenSchema),
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          chargebacks: v.pipe(
            v.array(ListEntityChargebackSchema),
            v.description('A list of chargeback objects.'),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdCaptures: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        from: v.optional(CaptureTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          captures: v.pipe(
            v.array(ListCaptureResponseSchema),
            v.description('An array of capture objects.'),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdCaptures: t.procedure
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
        amount: v.optional(
          v.pipe(
            AmountNullableSchema,
            v.description(
              'The amount captured. If no amount is provided, the full authorized amount is captured.',
            ),
          ),
        ),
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
    )
    .output(CaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdCapturesCaptureId: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        captureId: CaptureTokenSchema,
        embed: v.optional(v.nullable(v.string())),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(CaptureResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WalletsApplepaySessions: t.procedure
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
    )
    .output(EntitySession2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinks: t.procedure
    .input(
      v.partial(
        v.object({
          from: PaymentLinkTokenSchema,
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            payment_links: v.pipe(
              v.array(PaymentLinkResponseSchema),
              v.description('An array of payment link objects.'),
            ),
          }),
        ),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentLinks: t.procedure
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
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinksPaymentLinkId: t.procedure
    .input(
      v.object({
        paymentLinkId: PaymentLinkTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentLinksPaymentLinkId: t.procedure
    .input(
      v.object({ paymentLinkId: PaymentLinkTokenSchema, testmode: v.optional(TestmodeSchema) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PaymentLinksPaymentLinkId: t.procedure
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
        minimumAmount: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
            ),
          ),
        ),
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
        testmode: v.optional(TestmodePatchSchema),
      }),
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinksPaymentLinkIdPayments: t.procedure
    .input(
      v.object({
        paymentLinkId: PaymentLinkTokenSchema,
        from: v.optional(PaymentTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            payments: v.pipe(
              v.array(ListPaymentResponseSchema),
              v.description('An array of payment objects.'),
            ),
          }),
        ),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Terminals: t.procedure
    .input(
      v.partial(
        v.object({
          from: TerminalTokenSchema,
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            terminals: v.pipe(
              v.array(ListEntityTerminalSchema),
              v.description('An array of terminal objects.'),
            ),
          }),
        ),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsTerminalId: t.procedure
    .input(
      v.object({
        terminalId: TerminalTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityTerminalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsPairingCodes: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          profileId: v.pipe(v.string(), v.metadata({ examples: ['pfl_QkEhN94Ba'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          count: ListCountSchema,
          _embedded: v.partial(
            v.object({
              'terminal-pairing-codes': v.pipe(
                v.array(v.object({})),
                v.description(
                  'An array of terminal pairing code objects. For a complete reference of the terminal pairing code\nobject, refer to the [Get terminal pairing code endpoint](terminals-get-pairing-code)\ndocumentation.',
                ),
              ),
            }),
          ),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsPairingCodes: t.procedure
    .input(
      v.object({
        include: v.optional(v.nullable(v.string())),
        profileId: v.pipe(
          v.string(),
          v.description('The ID of the profile to pair the terminal with.'),
          v.metadata({ examples: ['pfl_jA9bC4DkFj3G'] }),
        ),
      }),
    )
    .output(EntityPairingCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsPairingCodesPairingCodeId: t.procedure
    .input(
      v.object({
        pairingCodeId: TerminalPairingCodeTokenSchema,
        include: v.optional(v.nullable(v.string())),
      }),
    )
    .output(EntityPairingCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TerminalsPairingCodesPairingCodeId: t.procedure
    .input(v.object({ pairingCodeId: TerminalPairingCodeTokenSchema }))
    .output(EntityPairingCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdDisputes: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        from: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: ListCountSchema,
          _embedded: v.partial(v.object({ disputes: v.array(EntityDisputeEmbeddedSchema) })),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Disputes: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] }),
          ),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [10] }),
          ),
          status: DisputeStatusSchema,
          paymentId: PaymentTokenSchema,
          'sort[responseDueBefore]': DisputeSortResponseDueBeforeSchema,
          'sort[updatedAt]': DisputeSortUpdatedAtSchema,
          updatedSince: v.pipe(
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
          cursor: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['opaque-cursor-value'] })),
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          count: ListCountSchema,
          updatedUntil: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The fixed upper watermark for an update-time synchronization scan. Not present on ordinary list\nrequests.',
            ),
            v.metadata({ examples: ['2026-01-15T11:00:00Z'], readOnly: true }),
          ),
          _embedded: v.partial(
            v.object({
              disputes: v.pipe(
                v.array(ListEntityDisputeSchema),
                v.description('An array of dispute objects.'),
              ),
            }),
          ),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeId: t.procedure
    .input(
      v.object({
        disputeId: DisputeTokenSchema,
        embed: v.optional(DisputeEmbedSchema),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityDisputeEmbeddedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdDefenses: t.procedure
    .input(
      v.object({
        disputeId: DisputeTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        from: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] })),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: ListCountSchema,
          _embedded: v.partial(
            v.object({
              disputeDefenses: v.pipe(
                v.array(ListEntityDisputeDefenseSchema),
                v.description('An array of dispute defense objects.'),
              ),
            }),
          ),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdDefenses: t.procedure
    .input(
      v.object({
        disputeId: DisputeTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdResolutions: t.procedure
    .input(
      v.object({
        disputeId: DisputeTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        type: ResolutionTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdDefensesDefenseId: t.procedure
    .input(
      v.object({
        disputeId: DisputeTokenSchema,
        defenseId: DisputeDefenseTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityDisputeDefenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Files: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          from: v.nullable(v.string()),
          purpose: FilePurposeSchema,
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          _embedded: v.partial(v.object({ files: v.array(ListEntityFileSchema) })),
          count: ListCountSchema,
          _links: v.partial(v.object({ self: UrlSchema, documentation: UrlSchema })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Files: t.procedure.output(EntityFileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FilesFileId: t.procedure
    .input(v.object({ fileId: FileTokenSchema }))
    .output(EntityFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRoutes: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          routes: v.pipe(
            v.array(ListRouteGetResponseSchema),
            v.description('An array of route objects.'),
          ),
        }),
        _links: v.pipe(
          v.partial(
            v.object({
              self: v.pipe(UrlSchema, v.description('The URL to the current set of items.')),
              documentation: UrlSchema,
            }),
          ),
          v.description(
            'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdRoutes: t.procedure
    .input(
      v.object({
        paymentId: PaymentTokenSchema,
        amount: v.pipe(AmountSchema, v.description('The amount to be routed.')),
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
    )
    .output(RouteCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRoutesRouteId: t.procedure
    .input(v.object({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }))
    .output(RouteGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Customers: t.procedure
    .input(
      v.partial(
        v.object({
          from: CustomerTokenSchema,
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          customers: v.pipe(
            v.array(ListCustomerResponseSchema),
            v.description('An array of customer objects.'),
          ),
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
      v.object({
        customerId: CustomerTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(CustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerId: t.procedure
    .input(v.object({ customerId: CustomerTokenSchema, testmode: v.optional(TestmodeSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomersCustomerId: t.procedure
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        body: v.intersect([
          EntityCustomerSchema,
          v.partial(v.object({ testmode: TestmodePatchSchema })),
        ]),
      }),
    )
    .output(CustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdPayments: t.procedure
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        from: v.optional(PaymentTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        profileId: v.optional(ProfileTokenSchema),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            payments: v.pipe(
              v.array(ListPaymentResponseSchema),
              v.description('An array of payment objects.'),
            ),
          }),
        ),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdPayments: t.procedure
    .input(v.object({ customerId: CustomerTokenSchema, body: PaymentRequestSchema }))
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdMandates: t.procedure
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        from: v.optional(MandateTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        scopes: v.optional(v.array(MandateScopesSchema)),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          mandates: v.pipe(
            v.array(ListMandateResponseSchema),
            v.description('An array of mandate objects.'),
          ),
        }),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdMandates: t.procedure
    .input(v.object({ customerId: CustomerTokenSchema, body: MandateRequestSchema }))
    .output(MandateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdMandatesMandateId: t.procedure
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        mandateId: MandateTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(MandateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdMandatesMandateId: t.procedure
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        mandateId: MandateTokenSchema,
        testmode: v.optional(TestmodeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptions: t.procedure
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        from: v.optional(SubscriptionTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            subscriptions: v.pipe(
              v.array(ListSubscriptionResponseSchema),
              v.description('An array of subscription objects.'),
            ),
          }),
        ),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdSubscriptions: t.procedure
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
        amount: v.optional(
          v.pipe(
            AmountSchema,
            v.description(
              'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
            ),
          ),
        ),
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
        metadata: v.optional(
          v.pipe(
            MetadataSchema,
            v.description(
              'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
            ),
          ),
        ),
        webhookUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
            ),
            v.metadata({ examples: ['https://example.com/webhook'] }),
          ),
        ),
        mandateId: v.optional(
          v.pipe(
            v.nullable(MandateTokenSchema),
            v.description('The mandate used for this subscription, if any.'),
          ),
        ),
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
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        testmode: v.optional(TestmodeSchema),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        amount: v.optional(
          v.pipe(
            AmountSchema,
            v.description('Update the amount for future payments of this subscription.'),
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
        metadata: v.optional(
          v.pipe(
            MetadataSchema,
            v.description(
              'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
            ),
          ),
        ),
        webhookUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
            ),
            v.metadata({ examples: ['https://example.com/webhook'] }),
          ),
        ),
        mandateId: v.optional(
          v.pipe(
            MandateTokenSchema,
            v.description('The mandate used for this subscription, if any.'),
          ),
        ),
        testmode: v.optional(TestmodePatchSchema),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Subscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          profileId: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['pfl_QkEhN94Ba'] })),
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            subscriptions: v.pipe(
              v.array(ListSubscriptionResponseSchema),
              v.description('A list of subscription objects.'),
            ),
          }),
        ),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptionsSubscriptionIdPayments: t.procedure
    .input(
      v.object({
        customerId: CustomerTokenSchema,
        subscriptionId: SubscriptionTokenSchema,
        from: v.optional(PaymentTokenSchema),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        profileId: v.optional(ProfileTokenSchema),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            payments: v.pipe(
              v.array(ListPaymentResponseSchema),
              v.description('An array of payment objects.'),
            ),
          }),
        ),
        _links: ListLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SalesInvoices: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          count: ListCountSchema,
          _embedded: v.partial(
            v.object({
              invoices: v.pipe(
                v.array(ListSalesInvoiceResponseSchema),
                v.description(
                  'An array of sales invoice objects. For a complete reference of the sales invoice object, refer to\nthe [Get sales invoice endpoint](get-sales-invoice) documentation.',
                ),
              ),
            }),
          ),
          _links: v.pipe(ListLinksSchema, v.metadata({ readOnly: true, writeOnly: false })),
        }),
      ),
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
      v.object({
        salesInvoiceId: SalesInvoiceTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(SalesInvoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(
      v.object({ salesInvoiceId: SalesInvoiceTokenSchema, testmode: v.optional(TestmodeSchema) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(
      v.object({
        salesInvoiceId: SalesInvoiceTokenSchema,
        body: v.intersect([
          UpdateValuesSalesInvoiceSchema,
          v.partial(v.object({ testmode: TestmodePatchSchema })),
        ]),
      }),
    )
    .output(SalesInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          iban: v.pipe(v.string(), v.metadata({ examples: ['NL95MLLE1234567890'] })),
          from: BusinessAccountTokenSchema,
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            businessAccounts: v.pipe(
              v.array(ListBusinessAccountResponseSchema),
              v.description('An array of business account objects.'),
            ),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsAccounts: t.procedure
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
    )
    .output(BusinessAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountId: t.procedure
    .input(
      v.object({
        businessAccountId: BusinessAccountTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(BusinessAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountIdTransactions: t.procedure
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
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
        ),
        sort: v.optional(SortingSchema),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.partial(
          v.object({
            transactions: v.pipe(
              v.array(TransactionResponseSchema),
              v.description('An array of transaction objects.'),
            ),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionId: t.procedure
    .input(
      v.object({
        businessAccountId: BusinessAccountTokenSchema,
        transactionId: BusinessAccountTransactionTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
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
      v.object({
        businessAccountsTransferId: BusinessAccountTransferTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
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
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          status: DraftTransferStatusSchema,
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          draft_transfers: v.pipe(
            v.array(DraftTransferResponseSchema),
            v.description('An array of draft transfer objects.'),
          ),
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
      v.object({
        draftTransferId: DraftTransferTokenSchema,
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(DraftTransferResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BusinessAccountsDraftTransfersDraftTransferId: t.procedure
    .input(
      v.object({ draftTransferId: DraftTransferTokenSchema, testmode: v.optional(TestmodeSchema) }),
    )
    .output(DraftTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Payouts: t.procedure
    .input(
      v.partial(
        v.object({
          balanceId: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^bal_.+/))),
            v.metadata({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
          ),
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.object({
        count: ListCountSchema,
        _embedded: v.object({
          payouts: v.pipe(
            v.array(ListEntityPayoutSchema),
            v.description(
              'An array of payout objects. For a complete reference of the payout object, refer to the\n[Get payout endpoint](get-payout) documentation.',
            ),
          ),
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
      v.object({
        payoutId: v.pipe(v.string(), v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] })),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityPayoutResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PayoutsPayoutId: t.procedure
    .input(
      v.object({
        payoutId: v.pipe(v.string(), v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] })),
        testmode: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(EntityPayoutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
