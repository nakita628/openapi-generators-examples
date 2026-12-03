import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['EUR'] }),
          ),
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            balances: Schema.Array(ListEntityBalanceSchema).annotate({
              description:
                'An array of balance objects. For a complete reference of\nthe balance object, refer to the [Get balance endpoint](get-balance) documentation.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesBalanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceId: BalanceTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityBalanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesPrimary: t.procedure
    .output(Schema.toStandardSchemaV1(EntityBalanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesBalanceIdReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceId: BalanceTokenSchema,
          from: Schema.String.annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          until: Schema.String.annotate({ jsonSchemaExamples: ['2024-02-01'] }),
          grouping: Schema.optionalKey(BalanceReportGroupingSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityBalanceReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BalancesBalanceIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceId: BalanceTokenSchema,
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            balance_transactions: Schema.Array(EntityBalanceTransactionSchema).annotate({
              description: 'An array of balance transaction objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Reports: t.procedure
    .input(Schema.toStandardSchemaV1(CreateReportRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ReportsReportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reportId: ReportTokenSchema })))
    .output(Schema.toStandardSchemaV1(EntityReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Settlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          balanceId: Schema.optionalKey(Schema.NullOr(BalanceTokenSchema)),
          year: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2025'] }),
          ),
          month: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1'] }),
          ),
          currencies: Schema.optionalKey(
            Schema.NullOr(CurrenciesSchema).annotate({ jsonSchemaExamples: ['EUR', 'EUR,GBP'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            settlements: Schema.Array(EntitySettlementSchema).annotate({
              description:
                'An array of settlement objects. For a complete reference\nof the settlement object, refer to the [Get settlement endpoint](get-settlement) documentation.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })))
    .output(Schema.toStandardSchemaV1(EntitySettlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsOpen: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = EntitySettlementBaseSchema
          const M1 = Schema.Struct({
            id: Schema.optionalKey(OpenSettlementIdSchema),
            _links: Schema.optionalKey(SettlementConvenienceLinksSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsNext: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = EntitySettlementBaseSchema
          const M1 = Schema.Struct({
            id: Schema.optionalKey(NextSettlementIdSchema),
            _links: Schema.optionalKey(SettlementConvenienceLinksSchema),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settlementId: SettlementTokenSchema,
          from: Schema.optionalKey(PaymentTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            payments: Schema.optionalKey(
              Schema.Array(ListSettlementPaymentResponseSchema).annotate({
                description: 'An array of payment objects.',
              }),
            ),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdCaptures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settlementId: SettlementTokenSchema,
          from: Schema.optionalKey(CaptureTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            captures: Schema.Array(ListSettlementCaptureResponseSchema).annotate({
              description: 'An array of capture objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settlementId: SettlementTokenSchema,
          from: Schema.optionalKey(RefundTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            refunds: Schema.Array(ListSettlementRefundResponseSchema).annotate({
              description: 'An array of refund objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SettlementsSettlementIdChargebacks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settlementId: SettlementTokenSchema,
          from: Schema.optionalKey(ChargebackTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            chargebacks: Schema.Array(ListSettlementChargebackResponseSchema).annotate({
              description: 'A list of chargeback objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Invoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2024.10000'] }),
          ),
          year: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [2024] }),
          ),
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            invoices: Schema.Array(ListEntityInvoiceSchema).annotate({
              description:
                'An array of invoice objects. For a complete reference of\nthe invoice object, refer to the [Get invoice endpoint](get-invoice) documentation.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicesInvoiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invoiceId: InvoiceTokenSchema })))
    .output(Schema.toStandardSchemaV1(EntityInvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Permissions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            permissions: Schema.Array(ListEntityPermissionSchema).annotate({
              description: 'An array of permission objects.',
            }),
          }),
          _links: Schema.Struct({
            self: UrlSchema.annotate({ description: 'The URL to the current set of items.' }),
            documentation: UrlSchema,
          }).annotate({
            description:
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissionId: PermissionTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: OrganizationTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrganizationsMe: t.procedure
    .output(Schema.toStandardSchemaV1(EntityOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrganizationsMePartner: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.String.annotate({
            description:
              'Indicates the response contains a partner status object. Will always contain the string `partner` for\nthis endpoint.',
            jsonSchemaExamples: ['partner'],
            readOnly: true,
          }),
          partnerType: Schema.NullOr(
            Schema.Literals(['oauth', 'signuplink', 'useragent']),
          ).annotate({
            description:
              'Indicates the type of partner. Will be `null` if the currently authenticated organization is not\nenrolled as a partner.',
            jsonSchemaExamples: ['oauth'],
            readOnly: true,
          }),
          isCommissionPartner: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the current organization is receiving commissions.',
              jsonSchemaExamples: [true],
              readOnly: true,
            }),
          ),
          userAgentTokens: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                token: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The unique User-Agent token.',
                    jsonSchemaExamples: ['...'],
                  }),
                ),
                startsAt: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The date from which the token is active, in ISO 8601 format.',
                    jsonSchemaExamples: ['2024-01-01T00:00:00+00:00'],
                  }),
                ),
                endsAt: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The date until when the token will be active, in ISO 8601 format. Will be `null` if the token\ndoes not have an end date (yet).',
                    jsonSchemaExamples: ['2024-12-31T23:59:59+00:00'],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of User-Agent token objects. Present if the organization is a partner of type `useragent`, or if\nthey were in the past.',
              readOnly: true,
            }),
          ),
          partnerContractSignedAt: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The date the partner contract was signed, in ISO 8601 format. Omitted if no contract has been signed\n(yet).',
              jsonSchemaExamples: ['2024-01-15T10:00:00+00:00'],
              readOnly: true,
            }),
          ),
          partnerContractUpdateAvailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether an update to the partner contract is available and requiring the organization's agreement.",
              jsonSchemaExamples: [false],
              readOnly: true,
            }),
          ),
          partnerContractExpiresAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The expiration date of the signed partner contract, in ISO 8601 format. Omitted if contract has no\nexpiration date (yet).',
              jsonSchemaExamples: ['2025-01-15T10:00:00+00:00'],
              readOnly: true,
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Struct({
              self: Schema.optionalKey(UrlSchema),
              signuplink: Schema.optionalKey(
                UrlSchema.annotate({
                  description:
                    'The URL that can be used to have new organizations sign up and be automatically linked to this\npartner. Will be omitted if the partner is not of type `signuplink`.',
                }),
              ),
              documentation: Schema.optionalKey(UrlSchema),
            }).annotate({
              description:
                'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Profiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            profiles: Schema.Array(ListProfileResponseSchema).annotate({
              description: 'An array of profile objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Profiles: t.procedure
    .input(Schema.toStandardSchemaV1(ProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(ProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: ProfileTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ profileId: ProfileTokenSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: ProfileTokenSchema,
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
              jsonSchemaExamples: ['My new website name'],
            }),
          ),
          website: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
              jsonSchemaExamples: ['https://example.com'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
              jsonSchemaExamples: ['test@mollie.com'],
            }),
          ),
          phone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "The phone number associated with the profile's trade name or brand.",
              jsonSchemaExamples: ['+31208202071'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
            ).annotate({
              description:
                "The products or services offered by the profile's website or application.",
              jsonSchemaExamples: ['My website description'],
            }),
          ),
          countriesOfActivity: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
              jsonSchemaExamples: [['NL', 'GB']],
            }),
          ),
          businessCategory: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
              jsonSchemaExamples: ['OTHER_MERCHANDISE'],
            }),
          ),
          mode: Schema.optionalKey(
            ModeSchema.annotate({
              description:
                'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProfilesMe: t.procedure
    .output(Schema.toStandardSchemaV1(ProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OnboardingMe: t.procedure
    .output(Schema.toStandardSchemaV1(EntityOnboardingStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OnboardingMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the organization.',
                  jsonSchemaExamples: ['Mollie B.V.'],
                }),
              ),
              address: Schema.optionalKey(
                AddressSchema.annotate({ description: 'The address of the organization.' }),
              ),
              registrationNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The registration number of the organization at their local chamber of commerce.',
                  jsonSchemaExamples: ['30204462'],
                }),
              ),
              vatNumber: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
                  jsonSchemaExamples: ['NL815839091B01'],
                }),
              ),
              vatRegulation: Schema.optionalKey(OnboardingVatRegulationSchema),
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
                  jsonSchemaExamples: ['Mollie'],
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
                  jsonSchemaExamples: ['https://www.mollie.com'],
                }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
                  jsonSchemaExamples: ['info@mollie.com'],
                }),
              ),
              phone: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The phone number associated with the profile's trade name or brand.",
                  jsonSchemaExamples: ['+31208202070'],
                }),
              ),
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The products or services offered by the profile's website or application.",
                  jsonSchemaExamples: ['Payment service provider'],
                }),
              ),
              businessCategory: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
                  jsonSchemaExamples: ['MONEY_SERVICES'],
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of items in this result set.',
            jsonSchemaExamples: [2],
          }),
          _embedded: Schema.Struct({ capabilities: Schema.Array(EntityCapabilitySchema) }),
          _links: Schema.Struct({ documentation: Schema.optionalKey(UrlSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Clients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(ListCountSchema),
          _embedded: Schema.optionalKey(
            Schema.Struct({
              clients: Schema.optionalKey(
                Schema.Array(
                  (() => {
                    const M0 = ListEntityClientSchema
                    const M1 = Schema.Struct({
                      _embedded: Schema.optionalKey(
                        Schema.Struct({
                          organization: Schema.optionalKey(EntityOrganizationSchema),
                          onboarding: Schema.optionalKey(EntityOnboardingStatusSchema),
                          capabilities: Schema.optionalKey(Schema.Array(EntityCapabilitySchema)),
                        }),
                      ),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ).annotate({
                  description:
                    'An array of client objects. For a complete reference of the client object, refer to the\n[Get client endpoint](get-client) documentation.',
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(ListLinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ClientsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: OrganizationTokenSchema,
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = EntityClientSchema
          const M1 = Schema.Struct({
            _embedded: Schema.optionalKey(
              Schema.Struct({
                organization: Schema.optionalKey(EntityOrganizationSchema),
                onboarding: Schema.optionalKey(EntityOnboardingStatusSchema),
                capabilities: Schema.optionalKey(Schema.Array(EntityCapabilitySchema)),
              }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ClientLinks: t.procedure
    .input(Schema.toStandardSchemaV1(ClientLinkRequestSchema))
    .output(Schema.toStandardSchemaV1(ClientLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          eventTypes: Schema.optionalKey(WebhookEventTypesSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            webhooks: Schema.Array(ListEntityWebhookSchema).annotate({
              description: 'A list of webhooks.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'A name that identifies the webhook.',
            jsonSchemaExamples: ['Webhook #1'],
          }),
          url: Schema.String.annotate({
            description:
              'The URL Mollie will send the events to. This URL must be publicly accessible.',
            jsonSchemaExamples: ['https://mollie.com/'],
          }),
          eventTypes: Schema.Union([
            Schema.Array(WebhookEventTypesSchema).annotate({
              description:
                "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            }),
            WebhookEventTypesSchema,
          ]),
          testmode: Schema.optionalKey(OauthTestmodeCreateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateWebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: WebhookTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityWebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: WebhookTokenSchema,
          testmode: Schema.optionalKey(OauthTestmodeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2WebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: WebhookTokenSchema,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A name that identifies the webhook.',
              jsonSchemaExamples: ['Webhook #1'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL Mollie will send the events to. This URL must be publicly accessible.',
              jsonSchemaExamples: ['https://mollie.com/'],
            }),
          ),
          eventTypes: Schema.optionalKey(
            Schema.Union([
              Schema.Array(WebhookEventTypesSchema).annotate({
                description:
                  "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
              }),
              WebhookEventTypesSchema,
            ]),
          ),
          testmode: Schema.optionalKey(TestmodePatchSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityWebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WebhooksWebhookIdPing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: WebhookTokenSchema,
          testmode: Schema.optionalKey(OauthTestmodeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EventsWebhookEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookEventId: WebhookEventTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityWebhookEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConnectBalanceTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            connect_balance_transfers: Schema.Array(EntityBalanceTransferResponseSchema).annotate({
              description: 'A list of Connect balance transfers.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ConnectBalanceTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(EntityBalanceTransferSchema))
    .output(Schema.toStandardSchemaV1(EntityBalanceTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ConnectBalanceTransfersBalanceTransferId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceTransferId: ConnectBalanceTransferTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityBalanceTransferResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Payments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(PaymentTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            payments: Schema.optionalKey(
              Schema.Array(ListPaymentResponseSchema).annotate({
                description: 'An array of payment objects.',
              }),
            ),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Payments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
          body: PaymentRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          testmode: Schema.optionalKey(TestmodeCreateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          description: Schema.optionalKey(DescriptionSchema),
          redirectUrl: Schema.optionalKey(RedirectUrlSchema),
          cancelUrl: Schema.optionalKey(CancelUrlSchema),
          webhookUrl: Schema.optionalKey(WebhookUrlSchema),
          metadata: Schema.optionalKey(MetadataSchema),
          method: Schema.optionalKey(MethodRequestSchema),
          locale: Schema.optionalKey(Locale2Schema),
          dueDate: Schema.optionalKey(DueDateSchema),
          restrictPaymentMethodsToCountry: Schema.optionalKey(
            RestrictPaymentMethodsToCountrySchema,
          ),
          testmode: Schema.optionalKey(TestmodePatchSchema),
          issuer: Schema.optionalKey(IssuerSchema),
          billingAddress: Schema.optionalKey(BillingAddressSchema),
          shippingAddress: Schema.optionalKey(ShippingAddressSchema),
          billingEmail: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdReleaseAuthorization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          profileId: Schema.optionalKey(ProfileIdSchema),
          testmode: Schema.optionalKey(TestmodeCreateSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UnmatchedCreditTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            'unmatched-credit-transfers': Schema.Array(
              ListEntityUnmatchedCreditTransferSchema,
            ).annotate({ description: 'An array of unmatched credit transfer objects.' }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UnmatchedCreditTransfersUnmatchedCreditTransferId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityUnmatchedCreditTransferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema,
          paymentIds: Schema.Array(PaymentTokenSchema).annotate({
            description: 'The IDs of the payments to match against the unmatched credit transfer.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnmatchedCreditTransferActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnmatchedCreditTransferActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Sessions: t.procedure
    .input(Schema.toStandardSchemaV1(SessionRequestSchema))
    .output(Schema.toStandardSchemaV1(SessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SessionsSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sessionId: SessionTokenSchema })))
    .output(Schema.toStandardSchemaV1(SessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Methods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sequenceType: Schema.optionalKey(SequenceTypeSchema),
          locale: Schema.optionalKey(LocaleSchema),
          amount: Schema.optionalKey(AmountSchema),
          resource: Schema.optionalKey(MethodResourceParameterSchema),
          billingCountry: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['DE'] }),
          ),
          includeWallets: Schema.optionalKey(MethodIncludeWalletsParameterSchema),
          orderLineCategories: Schema.optionalKey(LineCategoriesSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of payment method objects in this result set.\nResults are **not** paginated.',
            jsonSchemaExamples: [5],
          }),
          _embedded: Schema.Struct({
            methods: Schema.Array(ListEntityMethodSchema).annotate({
              description:
                'An array of payment method objects. For a complete\nreference of the payment method object, refer\nto the [Get payment method endpoint](get-method)\ndocumentation.',
            }),
          }),
          _links: Schema.Struct({ self: UrlSchema, documentation: UrlSchema }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MethodsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(LocaleSchema),
          amount: Schema.optionalKey(AmountSchema),
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sequenceType: Schema.optionalKey(SequenceTypeSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of payment method objects in this result set. Results are **not** paginated.',
            jsonSchemaExamples: [5],
          }),
          _embedded: Schema.Struct({
            methods: Schema.Array(ListEntityMethodAllSchema).annotate({
              description:
                'An array of payment method objects. For a complete\nreference of the payment method object, refer to the [Get payment method endpoint](get-method)\ndocumentation.',
            }),
          }),
          _links: Schema.Struct({ self: UrlSchema, documentation: UrlSchema }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MethodsMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          methodId: MethodIdSchema,
          locale: Schema.optionalKey(LocaleSchema),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sequenceType: Schema.optionalKey(SequenceTypeSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityMethodGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProfilesProfileIdMethodsMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityMethodGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileIdMethodsMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: ProfileTokenSchema,
          methodId: MethodIdWithIssuerSchema,
          issuerId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['edenred-france-sports'] }),
          contractId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
              jsonSchemaExamples: ['ideal'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([GiftcardSchema, VoucherSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: ProfileTokenSchema,
          methodId: MethodIdWithIssuerSchema,
          issuerId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['edenred-france-sports'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          from: Schema.optionalKey(RefundTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            refunds: Schema.Array(ListRefundResponseSchema).annotate({
              description: 'An array of refund objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentId: PaymentTokenSchema, body: RefundRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefundResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRefundsRefundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          refundId: RefundTokenSchema,
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefundResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentsPaymentIdRefundsRefundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          refundId: RefundTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Refunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(RefundTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            refunds: Schema.Array(ListRefundResponseSchema).annotate({
              description: 'An array of refund objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdChargebacks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          from: Schema.optionalKey(ChargebackTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            chargebacks: Schema.Array(ListEntityChargebackSchema).annotate({
              description: 'A list of chargeback objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdChargebacksChargebackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          chargebackId: ChargebackTokenSchema,
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityChargebackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Chargebacks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(ChargebackTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(Schema.NullOr(ProfileTokenSchema)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            chargebacks: Schema.Array(ListEntityChargebackSchema).annotate({
              description: 'A list of chargeback objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdCaptures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          from: Schema.optionalKey(CaptureTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            captures: Schema.Array(ListCaptureResponseSchema).annotate({
              description: 'An array of capture objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdCaptures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          resource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
              jsonSchemaExamples: ['capture'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            CaptureTokenSchema.annotate({
              description:
                'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
              readOnly: true,
            }),
          ),
          mode: Schema.optionalKey(ModeSchema),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The description of the capture.',
              jsonSchemaExamples: ['Capture for cart #12345'],
            }),
          ),
          amount: Schema.optionalKey(
            AmountNullableSchema.annotate({
              description:
                'The amount captured. If no amount is provided, the full authorized amount is captured.',
            }),
          ),
          status: Schema.optionalKey(CaptureStatusSchema.annotate({ readOnly: true })),
          metadata: Schema.optionalKey(MetadataSchema),
          shipmentId: Schema.optionalKey(
            Schema.NullOr(ShipmentTokenSchema).annotate({
              description:
                'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
              readOnly: true,
            }),
          ),
          settlementId: Schema.optionalKey(
            Schema.NullOr(SettlementTokenSchema).annotate({
              description:
                'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
              readOnly: true,
            }),
          ),
          createdAt: Schema.optionalKey(CreatedAtSchema),
          testmode: Schema.optionalKey(TestmodeCreateSchema),
          _links: Schema.optionalKey(
            Schema.Struct({
              self: UrlSchema,
              payment: UrlSchema.annotate({
                description:
                  'The API resource URL of the [payment](get-payment) that this capture belongs to.',
              }),
              settlement: Schema.optionalKey(
                UrlNullableSchema.annotate({
                  description:
                    'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
                }),
              ),
              shipment: Schema.optionalKey(
                UrlNullableSchema.annotate({
                  description:
                    "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
                }),
              ),
              documentation: UrlSchema,
            }).annotate({
              description:
                'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptureResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdCapturesCaptureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          captureId: CaptureTokenSchema,
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptureResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WalletsApplepaySessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validationUrl: Schema.String.annotate({
            description:
              'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
            jsonSchemaExamples: [
              'https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession',
            ],
          }),
          domain: Schema.String.annotate({
            description:
              "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
            jsonSchemaExamples: ['pay.myshop.com'],
          }),
          profileId: Schema.optionalKey(
            Schema.NullOr(ProfileTokenSchema).annotate({
              description:
                'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitySession2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(PaymentLinkTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            payment_links: Schema.optionalKey(
              Schema.Array(PaymentLinkResponseSchema).annotate({
                description: 'An array of payment link objects.',
              }),
            ),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
              jsonSchemaExamples: ['payment-link'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            PaymentLinkTokenSchema.annotate({
              description:
                'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
              readOnly: true,
            }),
          ),
          mode: Schema.optionalKey(ModeSchema),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
            jsonSchemaExamples: ['Chess Board'],
          }),
          amount: Schema.optionalKey(
            AmountNullableSchema.annotate({
              description:
                'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
            }),
          ),
          minimumAmount: Schema.optionalKey(
            AmountNullableSchema.annotate({
              description:
                'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
              jsonSchemaExamples: [false],
              readOnly: true,
            }),
          ),
          redirectUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
              jsonSchemaExamples: ['https://webshop.example.org/payment-links/redirect/'],
            }),
          ),
          webhookUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
              jsonSchemaExamples: ['https://webshop.example.org/payment-links/webhook/'],
            }),
          ),
          lines: Schema.optionalKey(
            Schema.NullOr(Schema.Array(PaymentLineItemSchema)).annotate({
              description:
                'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
            }),
          ),
          billingAddress: Schema.optionalKey(
            PaymentAddressSchema.annotate({
              description:
                "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
            }),
          ),
          shippingAddress: Schema.optionalKey(
            PaymentAddressSchema.annotate({
              description:
                "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
            }),
          ),
          profileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
              jsonSchemaExamples: ['pfl_QkEhN94Ba'],
            }),
          ),
          reusable: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
              jsonSchemaExamples: [false],
            }),
          ),
          createdAt: Schema.optionalKey(CreatedAtSchema),
          paidAt: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The date and time the payment link became paid, in ISO 8601 format.',
              jsonSchemaExamples: ['2025-12-24T11:00:16+00:00'],
              readOnly: true,
            }),
          ),
          expiresAt: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
              jsonSchemaExamples: ['2025-12-24T11:00:16+00:00'],
            }),
          ),
          allowedMethods: Schema.optionalKey(PaymentLinkMethodsSchema),
          applicationFee: Schema.optionalKey(
            Schema.Struct({
              amount: AmountSchema.annotate({
                description:
                  "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
              }),
              description: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description:
                  'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
                jsonSchemaExamples: ['Platform fee'],
              }),
            }).annotate({
              description:
                "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
            }),
          ),
          sequenceType: Schema.optionalKey(
            PaymentLinkSequenceTypeSchema.annotate({
              description:
                'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
            }),
          ),
          customerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
              jsonSchemaExamples: ['cst_XimFHuaEzd'],
            }),
          ),
          testmode: Schema.optionalKey(TestmodeCreateSchema),
          _links: Schema.optionalKey(
            Schema.Struct({
              self: UrlSchema,
              paymentLink: UrlSchema.annotate({
                description:
                  'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
              }),
            }).annotate({
              description:
                'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinksPaymentLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentLinkId: PaymentLinkTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentLinkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PaymentLinksPaymentLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentLinkId: PaymentLinkTokenSchema,
          testmode: Schema.optionalKey(TestmodeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PaymentLinksPaymentLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentLinkId: PaymentLinkTokenSchema,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
              jsonSchemaExamples: ['Chess Board'],
            }),
          ),
          minimumAmount: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
              jsonSchemaExamples: [false],
            }),
          ),
          allowedMethods: Schema.optionalKey(PaymentLinkMethodsSchema),
          lines: Schema.optionalKey(
            Schema.NullOr(Schema.Array(PaymentLineItemSchema)).annotate({
              description:
                'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
            }),
          ),
          billingAddress: Schema.optionalKey(
            PaymentAddressSchema.annotate({
              description:
                "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
            }),
          ),
          shippingAddress: Schema.optionalKey(
            PaymentAddressSchema.annotate({
              description:
                "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
            }),
          ),
          testmode: Schema.optionalKey(TestmodePatchSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentLinksPaymentLinkIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentLinkId: PaymentLinkTokenSchema,
          from: Schema.optionalKey(PaymentTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            payments: Schema.optionalKey(
              Schema.Array(ListPaymentResponseSchema).annotate({
                description: 'An array of payment objects.',
              }),
            ),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Terminals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(TerminalTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            terminals: Schema.optionalKey(
              Schema.Array(ListEntityTerminalSchema).annotate({
                description: 'An array of terminal objects.',
              }),
            ),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsTerminalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terminalId: TerminalTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityTerminalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsPairingCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pfl_QkEhN94Ba'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(ListCountSchema),
          _embedded: Schema.optionalKey(
            Schema.Struct({
              'terminal-pairing-codes': Schema.optionalKey(
                Schema.Array(Schema.Struct({})).annotate({
                  description:
                    'An array of terminal pairing code objects. For a complete reference of the terminal pairing code\nobject, refer to the [Get terminal pairing code endpoint](terminals-get-pairing-code)\ndocumentation.',
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(ListLinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsPairingCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
          profileId: Schema.String.annotate({
            description: 'The ID of the profile to pair the terminal with.',
            jsonSchemaExamples: ['pfl_jA9bC4DkFj3G'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPairingCodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsPairingCodesPairingCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pairingCodeId: TerminalPairingCodeTokenSchema,
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPairingCodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TerminalsPairingCodesPairingCodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    )
    .output(Schema.toStandardSchemaV1(EntityPairingCodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdDisputes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          from: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['dsp_7MgL4wea46qkRcoTZjWEH'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(ListCountSchema),
          _embedded: Schema.optionalKey(
            Schema.Struct({
              disputes: Schema.optionalKey(Schema.Array(EntityDisputeEmbeddedSchema)),
            }),
          ),
          _links: Schema.optionalKey(ListLinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Disputes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['dsp_7MgL4wea46qkRcoTZjWEH'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [10] }),
          ),
          status: Schema.optionalKey(DisputeStatusSchema),
          paymentId: Schema.optionalKey(PaymentTokenSchema),
          'sort[responseDueBefore]': Schema.optionalKey(DisputeSortResponseDueBeforeSchema),
          'sort[updatedAt]': Schema.optionalKey(DisputeSortUpdatedAtSchema),
          updatedSince: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-15T10:30:00Z'] }),
          ),
          cursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['opaque-cursor-value'] }),
          ),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(ListCountSchema),
          updatedUntil: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The fixed upper watermark for an update-time synchronization scan. Not present on ordinary list\nrequests.',
              jsonSchemaExamples: ['2026-01-15T11:00:00Z'],
              readOnly: true,
            }),
          ),
          _embedded: Schema.optionalKey(
            Schema.Struct({
              disputes: Schema.optionalKey(
                Schema.Array(ListEntityDisputeSchema).annotate({
                  description: 'An array of dispute objects.',
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(ListLinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disputeId: DisputeTokenSchema,
          embed: Schema.optionalKey(DisputeEmbedSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityDisputeEmbeddedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdDefenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disputeId: DisputeTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          from: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(ListCountSchema),
          _embedded: Schema.optionalKey(
            Schema.Struct({
              disputeDefenses: Schema.optionalKey(
                Schema.Array(ListEntityDisputeDefenseSchema).annotate({
                  description: 'An array of dispute defense objects.',
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(ListLinksSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdDefenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disputeId: DisputeTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
            ).annotate({
              description: 'Additional information about the defense.',
              jsonSchemaExamples: ['Customer received the product and used it before disputing.'],
            }),
          ),
          evidence: Schema.Array(
            Schema.Struct({
              fileId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'The ID of an uploaded evidence file.',
                jsonSchemaExamples: ['file_1A2B3C4D5E'],
              }),
              description: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 255, {
                      expected: 'a string of at most 255 characters',
                    }),
                  ),
                ).annotate({
                  description: 'A short description of the evidence.',
                  jsonSchemaExamples: ['Shipping confirmation'],
                }),
              ),
              type: EvidenceTypeSchema,
            }),
          )
            .check(Schema.isMaxLength(50))
            .annotate({
              jsonSchemaExamples: [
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdResolutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disputeId: DisputeTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          type: ResolutionTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdDefensesDefenseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disputeId: DisputeTokenSchema,
          defenseId: DisputeDefenseTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityDisputeDefenseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Files: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          purpose: Schema.optionalKey(FilePurposeSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _embedded: Schema.optionalKey(
            Schema.Struct({ files: Schema.optionalKey(Schema.Array(ListEntityFileSchema)) }),
          ),
          count: Schema.optionalKey(ListCountSchema),
          _links: Schema.optionalKey(
            Schema.Struct({
              self: Schema.optionalKey(UrlSchema),
              documentation: Schema.optionalKey(UrlSchema),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Files: t.procedure.output(Schema.toStandardSchemaV1(EntityFileSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2FilesFileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fileId: FileTokenSchema })))
    .output(Schema.toStandardSchemaV1(EntityFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRoutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            routes: Schema.Array(ListRouteGetResponseSchema).annotate({
              description: 'An array of route objects.',
            }),
          }),
          _links: Schema.Struct({
            self: Schema.optionalKey(
              UrlSchema.annotate({ description: 'The URL to the current set of items.' }),
            ),
            documentation: Schema.optionalKey(UrlSchema),
          }).annotate({
            description:
              'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdRoutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: PaymentTokenSchema,
          amount: AmountSchema.annotate({ description: 'The amount to be routed.' }),
          destination: Schema.Struct({
            type: RouteDestinationTypeSchema,
            organizationId: OrganizationTokenSchema.annotate({
              description:
                'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
            }),
          }).annotate({ description: 'The destination of the route.' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Description shown in reports.',
              jsonSchemaExamples: ['Payment for Order #12345'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RouteCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentIdRoutesRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RouteGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Customers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(CustomerTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            customers: Schema.Array(ListCustomerResponseSchema).annotate({
              description: 'An array of customer objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Customers: t.procedure
    .input(Schema.toStandardSchemaV1(EntityCustomerSchema))
    .output(Schema.toStandardSchemaV1(CustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          testmode: Schema.optionalKey(TestmodeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          body: (() => {
            const M0 = EntityCustomerSchema
            const M1 = Schema.Struct({ testmode: Schema.optionalKey(TestmodePatchSchema) })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          from: Schema.optionalKey(PaymentTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            payments: Schema.optionalKey(
              Schema.Array(ListPaymentResponseSchema).annotate({
                description: 'An array of payment objects.',
              }),
            ),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: CustomerTokenSchema, body: PaymentRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdMandates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          from: Schema.optionalKey(MandateTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          scopes: Schema.optionalKey(Schema.Array(MandateScopesSchema)),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            mandates: Schema.Array(ListMandateResponseSchema).annotate({
              description: 'An array of mandate objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdMandates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: CustomerTokenSchema, body: MandateRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MandateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdMandatesMandateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          mandateId: MandateTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MandateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdMandatesMandateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          mandateId: MandateTokenSchema,
          testmode: Schema.optionalKey(TestmodeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          from: Schema.optionalKey(SubscriptionTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            subscriptions: Schema.optionalKey(
              Schema.Array(ListSubscriptionResponseSchema).annotate({
                description: 'An array of subscription objects.',
              }),
            ),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          resource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
              jsonSchemaExamples: ['subscription'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            SubscriptionTokenSchema.annotate({
              description:
                'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
              readOnly: true,
            }),
          ),
          mode: Schema.optionalKey(ModeSchema),
          status: Schema.optionalKey(SubscriptionStatusSchema.annotate({ readOnly: true })),
          amount: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
            }),
          ),
          times: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
              jsonSchemaExamples: [6],
            }),
          ),
          timesRemaining: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Number of payments left for the subscription.',
              jsonSchemaExamples: [5],
              readOnly: true,
            }),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+ (days?|weeks?|months?)$/)).annotate({
              description:
                'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
              jsonSchemaExamples: ['2 days'],
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date of the subscription in `YYYY-MM-DD` format.',
              jsonSchemaExamples: ['2025-01-01'],
            }),
          ),
          nextPaymentDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
              jsonSchemaExamples: ['2025-01-01'],
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
              jsonSchemaExamples: ['Subscription of streaming channel'],
            }),
          ),
          method: Schema.optionalKey(SubscriptionMethodSchema),
          applicationFee: Schema.optionalKey(
            Schema.Struct({
              amount: AmountSchema,
              description: Schema.String.annotate({ jsonSchemaExamples: ['Platform fee'] }),
            }).annotate({
              description:
                'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
            }),
          ),
          metadata: Schema.optionalKey(
            MetadataSchema.annotate({
              description:
                'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
            }),
          ),
          webhookUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
              jsonSchemaExamples: ['https://example.com/webhook'],
            }),
          ),
          mandateId: Schema.optionalKey(
            Schema.NullOr(MandateTokenSchema).annotate({
              description: 'The mandate used for this subscription, if any.',
            }),
          ),
          createdAt: Schema.optionalKey(CreatedAtSchema),
          canceledAt: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
              jsonSchemaExamples: ['2025-01-01T13:10:19+00:00'],
              readOnly: true,
            }),
          ),
          profileId: Schema.optionalKey(
            ProfileTokenSchema.annotate({
              description:
                'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
            }).annotate({ writeOnly: true }),
          ),
          testmode: Schema.optionalKey(TestmodeCreateSchema),
          _links: Schema.optionalKey(
            Schema.Struct({
              self: UrlSchema,
              customer: UrlSchema.annotate({
                description:
                  'The API resource URL of the [customer](get-customer) this subscription was created for.',
              }),
              mandate: Schema.optionalKey(
                UrlNullableSchema.annotate({
                  description:
                    'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
                }),
              ),
              profile: UrlSchema.annotate({
                description:
                  'The API resource URL of the [profile](get-profile) this subscription was created for.',
              }),
              payments: Schema.optionalKey(
                UrlNullableSchema.annotate({
                  description:
                    'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
                }),
              ),
              documentation: UrlSchema,
            }).annotate({
              description:
                'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          subscriptionId: SubscriptionTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          subscriptionId: SubscriptionTokenSchema,
          testmode: Schema.optionalKey(TestmodeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CustomersCustomerIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          subscriptionId: SubscriptionTokenSchema,
          amount: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'Update the amount for future payments of this subscription.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
              jsonSchemaExamples: ['Subscription of streaming channel'],
            }),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+ (days?|weeks?|months?)$/)).annotate({
              description:
                'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
              jsonSchemaExamples: ['1 months'],
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date of the subscription in `YYYY-MM-DD` format.',
              jsonSchemaExamples: ['2025-01-01'],
            }),
          ),
          times: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
              jsonSchemaExamples: [6],
            }),
          ),
          metadata: Schema.optionalKey(
            MetadataSchema.annotate({
              description:
                'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
            }),
          ),
          webhookUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
              jsonSchemaExamples: ['https://example.com/webhook'],
            }),
          ),
          mandateId: Schema.optionalKey(
            MandateTokenSchema.annotate({
              description: 'The mandate used for this subscription, if any.',
            }),
          ),
          testmode: Schema.optionalKey(TestmodePatchSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Subscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          profileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['pfl_QkEhN94Ba'] }),
          ),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            subscriptions: Schema.optionalKey(
              Schema.Array(ListSubscriptionResponseSchema).annotate({
                description: 'A list of subscription objects.',
              }),
            ),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdSubscriptionsSubscriptionIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: CustomerTokenSchema,
          subscriptionId: SubscriptionTokenSchema,
          from: Schema.optionalKey(PaymentTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            payments: Schema.optionalKey(
              Schema.Array(ListPaymentResponseSchema).annotate({
                description: 'An array of payment objects.',
              }),
            ),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SalesInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(ListCountSchema),
          _embedded: Schema.optionalKey(
            Schema.Struct({
              invoices: Schema.optionalKey(
                Schema.Array(ListSalesInvoiceResponseSchema).annotate({
                  description:
                    'An array of sales invoice objects. For a complete reference of the sales invoice object, refer to\nthe [Get sales invoice endpoint](get-sales-invoice) documentation.',
                }),
              ),
            }),
          ),
          _links: Schema.optionalKey(
            ListLinksSchema.annotate({ readOnly: true, writeOnly: false }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SalesInvoices: t.procedure
    .input(Schema.toStandardSchemaV1(SalesInvoiceRequestSchema))
    .output(Schema.toStandardSchemaV1(SalesInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          salesInvoiceId: SalesInvoiceTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesInvoiceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          salesInvoiceId: SalesInvoiceTokenSchema,
          testmode: Schema.optionalKey(TestmodeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SalesInvoicesSalesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          salesInvoiceId: SalesInvoiceTokenSchema,
          body: (() => {
            const M0 = UpdateValuesSalesInvoiceSchema
            const M1 = Schema.Struct({ testmode: Schema.optionalKey(TestmodePatchSchema) })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iban: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['NL95MLLE1234567890'] }),
          ),
          from: Schema.optionalKey(BusinessAccountTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            businessAccounts: Schema.optionalKey(
              Schema.Array(ListBusinessAccountResponseSchema).annotate({
                description: 'An array of business account objects.',
              }),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 80, {
              expected: 'a string of at most 80 characters',
            }),
          ).annotate({
            description: 'The name of the business account, as shown to the account holder.',
            jsonSchemaExamples: ['Main Checking Account'],
          }),
          currency: AccountCurrencySchema,
          testmode: Schema.optionalKey(OauthTestmodeCreateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          businessAccountId: BusinessAccountTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          businessAccountId: BusinessAccountTokenSchema,
          creditDebitIndicator: Schema.optionalKey(CreditDebitIndicatorSchema),
          processedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-02-01T00:00:00+00:00'] }),
          ),
          processedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-02-26T23:59:59+00:00'] }),
          ),
          from: Schema.optionalKey(BusinessAccountTransactionTokenSchema),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            transactions: Schema.optionalKey(
              Schema.Array(TransactionResponseSchema).annotate({
                description: 'An array of transaction objects.',
              }),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          businessAccountId: BusinessAccountTokenSchema,
          transactionId: BusinessAccountTransactionTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsTransfersBusinessAccountsTransferId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          businessAccountsTransferId: BusinessAccountTransferTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsPayeeVerifications: t.procedure
    .input(Schema.toStandardSchemaV1(VerificationOfPayeeRequestSchema))
    .output(Schema.toStandardSchemaV1(VerificationOfPayeeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsDraftTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          status: Schema.optionalKey(DraftTransferStatusSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            draft_transfers: Schema.Array(DraftTransferResponseSchema).annotate({
              description: 'An array of draft transfer objects.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BusinessAccountsDraftTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDraftTransferRequestSchema))
    .output(Schema.toStandardSchemaV1(DraftTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BusinessAccountsDraftTransfersDraftTransferId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draftTransferId: DraftTransferTokenSchema,
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DraftTransferResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BusinessAccountsDraftTransfersDraftTransferId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draftTransferId: DraftTransferTokenSchema,
          testmode: Schema.optionalKey(TestmodeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DraftTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Payouts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^bal_.+/))).annotate({
              jsonSchemaExamples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
            }),
          ),
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(250),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: ListCountSchema,
          _embedded: Schema.Struct({
            payouts: Schema.Array(ListEntityPayoutSchema).annotate({
              description:
                'An array of payout objects. For a complete reference of the payout object, refer to the\n[Get payout endpoint](get-payout) documentation.',
            }),
          }),
          _links: ListLinksSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Payouts: t.procedure
    .input(Schema.toStandardSchemaV1(PayoutRequestSchema))
    .output(Schema.toStandardSchemaV1(EntityPayoutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PayoutsPayoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payoutId: Schema.String.annotate({
            jsonSchemaExamples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
          }),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPayoutResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PayoutsPayoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payoutId: Schema.String.annotate({
            jsonSchemaExamples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
          }),
          testmode: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPayoutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
