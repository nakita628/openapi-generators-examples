import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddonCreateSchema,
  AddonInstanceTypeSchema,
  AddonOrderBySchema,
  AddonPaginatedResponseSchema,
  AddonSchema,
  AddonStatusSchema,
  AddressSchema,
  AlignmentSchema,
  AnnotationsSchema,
  AppPaginatedResponseSchema,
  AppReplaceUpdateSchema,
  AppSchema,
  AppTypeSchema,
  BillingPartyReplaceUpdateSchema,
  BillingPartySchema,
  BillingProfileCreateSchema,
  BillingProfileCustomerOverrideExpandSchema,
  BillingProfileCustomerOverrideOrderBySchema,
  BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema,
  BillingProfileCustomerOverrideWithDetailsSchema,
  BillingProfileExpandSchema,
  BillingProfileOrderBySchema,
  BillingProfilePaginatedResponseSchema,
  BillingProfileSchema,
  BillingSettlementModeSchema,
  BillingWorkflowSchema,
  ClientAppStartResponseSchema,
  CreateStripeCheckoutSessionRequestSchema,
  CreateStripeCheckoutSessionResultSchema,
  CurrencyCodeSchema,
  CurrencySchema,
  CustomInvoicingFinalizedInvoicingRequestSchema,
  CustomInvoicingFinalizedPaymentRequestSchema,
  CustomInvoicingPaymentTriggerSchema,
  CustomInvoicingSyncResultSchema,
  CustomerAccessSchema,
  CustomerAppDataCreateOrUpdateItemSchema,
  CustomerAppDataPaginatedResponseSchema,
  CustomerAppDataSchema,
  CustomerCreateSchema,
  CustomerExpandSchema,
  CustomerOrderBySchema,
  CustomerPaginatedResponseSchema,
  CustomerSchema,
  CustomerSubscriptionOrderBySchema,
  CustomerUsageAttributionSchema,
  EntitlementCreateInputsSchema,
  EntitlementGrantSchema,
  EntitlementGrantV2Schema,
  EntitlementOrderBySchema,
  EntitlementSchema,
  EntitlementTypeSchema,
  EntitlementV2CreateInputsSchema,
  EntitlementV2PaginatedResponseSchema,
  EntitlementV2Schema,
  EntitlementValueSchema,
  EntitlementValueV2Schema,
  EventSchema,
  ExpirationPeriodSchema,
  FeatureCreateInputsSchema,
  FeatureOrderBySchema,
  FeatureSchema,
  FilterStringSchema,
  GrantOrderBySchema,
  GrantPaginatedResponseSchema,
  GrantV2PaginatedResponseSchema,
  IngestedEventCursorPaginatedResponseSchema,
  IngestedEventSchema,
  InvoiceExpandSchema,
  InvoiceLineReplaceUpdateSchema,
  InvoiceNumberSchema,
  InvoiceOrderBySchema,
  InvoicePaginatedResponseSchema,
  InvoicePendingLineCreateResponseSchema,
  InvoicePendingLineCreateSchema,
  InvoicePendingLinesActionInputSchema,
  InvoiceSchema,
  InvoiceSimulationLineSchema,
  InvoiceStatusSchema,
  InvoiceWorkflowReplaceUpdateSchema,
  ListEntitlementsResultSchema,
  ListFeaturesResultSchema,
  MarketplaceInstallResponseSchema,
  MarketplaceListingPaginatedResponseSchema,
  MarketplaceListingSchema,
  MetadataSchema,
  MeterCreateSchema,
  MeterOrderBySchema,
  MeterQueryResultSchema,
  MeterSchema,
  NotificationChannelCreateRequestSchema,
  NotificationChannelOrderBySchema,
  NotificationChannelPaginatedResponseSchema,
  NotificationChannelSchema,
  NotificationEventOrderBySchema,
  NotificationEventPaginatedResponseSchema,
  NotificationEventSchema,
  NotificationRuleCreateRequestSchema,
  NotificationRuleOrderBySchema,
  NotificationRulePaginatedResponseSchema,
  NotificationRuleSchema,
  OAuth2AuthorizationCodeGrantErrorTypeSchema,
  PlanAddonOrderBySchema,
  PlanAddonPaginatedResponseSchema,
  PlanAddonSchema,
  PlanCreateSchema,
  PlanOrderBySchema,
  PlanPaginatedResponseSchema,
  PlanPhaseSchema,
  PlanSchema,
  PlanStatusSchema,
  PortalTokenSchema,
  ProRatingConfigSchema,
  ProgressSchema,
  RateCardSchema,
  RecurringPeriodCreateInputSchema,
  SortOrderSchema,
  StripeCustomerAppDataSchema,
  StripeCustomerPortalSessionSchema,
  StripeWebhookResponseSchema,
  SubjectSchema,
  SubjectUpsertSchema,
  SubscriptionAddonSchema,
  SubscriptionChangeResponseBodySchema,
  SubscriptionChangeSchema,
  SubscriptionCreateSchema,
  SubscriptionEditOperationSchema,
  SubscriptionExpandedSchema,
  SubscriptionPaginatedResponseSchema,
  SubscriptionSchema,
  SubscriptionStatusSchema,
  SubscriptionTimingSchema,
  ULIDOrExternalKeySchema,
  VoidInvoiceActionCreateSchema,
  VoidInvoiceActionLineOverrideSchema,
  WindowSizeSchema,
  WindowedBalanceHistorySchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Addons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          key: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
            ),
          ),
          keyVersion: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.Number.check(Schema.isInt()))),
          ),
          status: Schema.optionalKey(Schema.Array(AddonStatusSchema)),
          currency: Schema.optionalKey(Schema.Array(CurrencyCodeSchema)),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(AddonOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddonPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Addons: t.procedure
    .input(Schema.toStandardSchemaV1(AddonCreateSchema))
    .output(Schema.toStandardSchemaV1(AddonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AddonsAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          includeLatest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AddonsAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'Optional description of the resource. Maximum 1024 characters.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(MetadataSchema).annotate({
              description: 'Additional metadata for the resource.',
            }),
          ),
          instanceType: AddonInstanceTypeSchema.annotate({
            description: 'The instanceType of the add-ons. Can be "single" or "multiple".',
          }),
          rateCards: Schema.Array(RateCardSchema).annotate({
            description: 'The rate cards of the add-on.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AddonsAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AddonsAddonIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AddonsAddonIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Apps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronized: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          invoicing: Schema.optionalKey(
            CustomInvoicingSyncResultSchema.annotate({
              description: 'The result of the synchronization.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronized: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          invoicing: Schema.optionalKey(
            CustomInvoicingFinalizedInvoicingRequestSchema.annotate({
              description: 'The result of the synchronization.',
            }),
          ),
          payment: Schema.optionalKey(
            CustomInvoicingFinalizedPaymentRequestSchema.annotate({
              description: 'The result of the payment synchronization.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdPaymentStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          trigger: CustomInvoicingPaymentTriggerSchema.annotate({
            description: 'The trigger to be executed on the invoice.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          body: AppReplaceUpdateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppsIdStripeApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          secretAPIKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsIdStripeWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          type: Schema.String.annotate({ description: 'The event type.' }),
          livemode: Schema.Boolean.annotate({ description: 'Live mode.' }),
          created: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The event created timestamp.',
          }),
          data: Schema.Struct({ object: Schema.Unknown }).annotate({
            description: 'The event data.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StripeWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingProfile: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          customersWithoutPinnedProfile: Schema.optionalKey(Schema.Boolean),
          includeAllCustomers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          customerId: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          customerName: Schema.optionalKey(Schema.String),
          customerKey: Schema.optionalKey(Schema.String),
          customerPrimaryEmail: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.Array(BillingProfileCustomerOverrideExpandSchema)),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(BillingProfileCustomerOverrideOrderBySchema),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingCustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          expand: Schema.optionalKey(Schema.Array(BillingProfileCustomerOverrideExpandSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingProfileCustomerOverrideWithDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingCustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          billingProfileId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
            ).annotate({
              description:
                'The billing profile this override is associated with.\n\nIf not provided, the default billing profile is chosen if available.',
              jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingProfileCustomerOverrideWithDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingCustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingCustomersCustomerIdInvoicesPendingLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          currency: CurrencyCodeSchema.annotate({
            description: 'The currency of the lines to be created.',
          }),
          lines: Schema.Array(InvoicePendingLineCreateSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The lines to be created.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicePendingLineCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingCustomersCustomerIdInvoicesSimulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          number: Schema.optionalKey(
            InvoiceNumberSchema.annotate({ description: 'The number of the invoice.' }),
          ),
          currency: CurrencyCodeSchema.annotate({
            description:
              'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
          }),
          lines: Schema.Array(InvoiceSimulationLineSchema).annotate({
            description: 'Lines to be included in the generated invoice.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statuses: Schema.optionalKey(Schema.Array(InvoiceStatusSchema)),
          extendedStatuses: Schema.optionalKey(Schema.Array(Schema.String)),
          issuedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          issuedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          periodStartAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          periodStartBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          expand: Schema.optionalKey(Schema.Array(InvoiceExpandSchema)),
          customers: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          includeDeleted: Schema.optionalKey(Schema.Boolean),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(InvoiceOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicePaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoice: t.procedure
    .input(Schema.toStandardSchemaV1(InvoicePendingLinesActionInputSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          expand: Schema.Array(InvoiceExpandSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['lines'])),
          ),
          includeDeletedLines: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'Optional description of the resource. Maximum 1024 characters.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(MetadataSchema).annotate({
              description: 'Additional metadata for the resource.',
            }),
          ),
          supplier: BillingPartyReplaceUpdateSchema.annotate({
            description: 'The supplier of the lines included in the invoice.',
          }),
          customer: BillingPartyReplaceUpdateSchema.annotate({
            description: 'The customer the invoice is sent to.',
          }),
          lines: Schema.Array(InvoiceLineReplaceUpdateSchema).annotate({
            description: 'The lines included in the invoice.',
          }),
          workflow: InvoiceWorkflowReplaceUpdateSchema.annotate({
            description: 'The workflow settings for the invoice.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdAdvance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdSnapshotQuantities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdTaxesRecalculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdVoid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          action: VoidInvoiceActionCreateSchema.annotate({
            description: 'The action to take on the voided line items.',
          }),
          reason: Schema.String.annotate({ description: 'The reason for voiding the invoice.' }),
          overrides: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VoidInvoiceActionLineOverrideSchema)).annotate({
              description:
                'Per line item overrides for the action.\n\nIf not specified, the `action` will be applied to all line items.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeArchived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand: Schema.optionalKey(Schema.Array(BillingProfileExpandSchema)),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(BillingProfileOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingProfilePaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(BillingProfileCreateSchema))
    .output(Schema.toStandardSchemaV1(BillingProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          expand: Schema.optionalKey(Schema.Array(BillingProfileExpandSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'Optional description of the resource. Maximum 1024 characters.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(MetadataSchema).annotate({
              description: 'Additional metadata for the resource.',
            }),
          ),
          supplier: BillingPartySchema.annotate({
            description:
              'The name and contact information for the supplier this billing profile represents',
          }),
          default: Schema.Boolean.annotate({ description: 'Is this the default profile?' }),
          workflow: BillingWorkflowSchema.annotate({
            description: 'The billing workflow settings for this profile.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(CustomerOrderBySchema),
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          key: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          primaryEmail: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          planKey: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.Array(CustomerExpandSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Customers: t.procedure
    .input(Schema.toStandardSchemaV1(CustomerCreateSchema))
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          expand: Schema.optionalKey(Schema.Array(CustomerExpandSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'Optional description of the resource. Maximum 1024 characters.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(MetadataSchema).annotate({
              description: 'Additional metadata for the resource.',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
            }),
          ),
          usageAttribution: Schema.optionalKey(
            CustomerUsageAttributionSchema.annotate({
              description:
                'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
            }),
          ),
          primaryEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'The primary email address of the customer.' }),
          ),
          currency: Schema.optionalKey(
            CurrencyCodeSchema.annotate({
              description: 'Currency of the customer.\nUsed for billing, tax and invoicing.',
            }),
          ),
          billingAddress: Schema.optionalKey(
            AddressSchema.annotate({
              description: 'The billing address of the customer.\nUsed for tax and invoicing.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomersCustomerIdOrKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })))
    .output(Schema.toStandardSchemaV1(CustomerAccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          type: Schema.optionalKey(AppTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerAppDataPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKeyApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          body: Schema.Array(CustomerAppDataCreateOrUpdateItemSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CustomerAppDataSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomersCustomerIdOrKeyAppsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          appId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          featureKey: Schema.String.check(
            Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementValueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyStripe: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })))
    .output(Schema.toStandardSchemaV1(StripeCustomerAppDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKeyStripe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          stripeCustomerId: Schema.String.annotate({ description: 'The Stripe customer ID.' }),
          stripeDefaultPaymentMethodId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Stripe default payment method ID.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StripeCustomerAppDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomersCustomerIdOrKeyStripePortal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          configurationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of an existing configuration to use for this session,\ndescribing its functionality and features.\nIf not specified, the session uses the default configuration.\n\nSee https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-configuration',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The IETF language tag of the locale customer portal is displayed in.\nIf blank or auto, the customer’s preferred_locales or browser’s locale is used.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-locale',
            }),
          ),
          returnUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL to redirect the customer to after they have completed\ntheir requested actions.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StripeCustomerPortalSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeySubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          status: Schema.optionalKey(Schema.Array(SubscriptionStatusSchema)),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(CustomerSubscriptionOrderBySchema),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DebugMetrics: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Entitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature: Schema.optionalKey(Schema.Array(Schema.String)),
          subject: Schema.optionalKey(Schema.Array(Schema.String)),
          entitlementType: Schema.optionalKey(Schema.Array(EntitlementTypeSchema)),
          excludeInactive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(EntitlementOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEntitlementsResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EntitlementsEntitlementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entitlementId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Events: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          ingestedAtFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ingestedAtTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          customerId: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IngestedEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Events: t.procedure.input(Schema.toStandardSchemaV1(EventSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Features: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterSlug: Schema.optionalKey(Schema.Array(Schema.String)),
          includeArchived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(FeatureOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFeaturesResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Features: t.procedure
    .input(Schema.toStandardSchemaV1(FeatureCreateInputsSchema))
    .output(Schema.toStandardSchemaV1(FeatureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FeaturesFeatureId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FeaturesFeatureId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Grants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature: Schema.optionalKey(Schema.Array(Schema.String)),
          subject: Schema.optionalKey(Schema.Array(Schema.String)),
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(GrantOrderBySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([Schema.Array(EntitlementGrantSchema), GrantPaginatedResponseSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GrantsGrantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grantId: Schema.String,
          at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InfoCurrencies: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CurrencySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InfoProgressId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProgressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketplaceListingPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema })))
    .output(Schema.toStandardSchemaV1(MarketplaceListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MarketplaceListingsTypeInstall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: AppTypeSchema,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
            }),
          ),
          createBillingProfile: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketplaceInstallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MarketplaceListingsTypeInstallApikey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: AppTypeSchema,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
            }),
          ),
          createBillingProfile: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
          }),
          apiKey: Schema.String.annotate({
            description: 'The API key for the provider.\nFor example, the Stripe API key.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketplaceInstallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsTypeInstallOauth2: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema })))
    .output(Schema.toStandardSchemaV1(ClientAppStartResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsTypeInstallOauth2Authorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(OAuth2AuthorizationCodeGrantErrorTypeSchema),
          error_description: Schema.optionalKey(Schema.String),
          error_uri: Schema.optionalKey(Schema.String),
          type: AppTypeSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Meters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(MeterOrderBySchema),
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MeterSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Meters: t.procedure
    .input(Schema.toStandardSchemaV1(MeterCreateSchema))
    .output(Schema.toStandardSchemaV1(MeterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'Optional description of the resource. Maximum 1024 characters.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(MetadataSchema).annotate({
              description: 'Additional metadata for the resource.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
              jsonSchemaExamples: [{ type: '$.type' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          groupByKey: Schema.String,
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          clientId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: Schema.optionalKey(WindowSizeSchema),
          windowTimeZone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
          subject: Schema.optionalKey(Schema.Array(Schema.String)),
          filterCustomerId: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMaxLength(100)),
          ),
          filterGroupBy: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeterQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetersMeterIdOrSlugQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          clientId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({
              description: 'Client ID\nUseful to track progress of a query.',
              jsonSchemaExamples: ['f74e58ed-94ce-4041-ae06-cf45420451a3'],
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Start date-time in RFC 3339 format.\n\nInclusive.',
              jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'End date-time in RFC 3339 format.\n\nInclusive.',
              jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
            }),
          ),
          windowSize: Schema.optionalKey(
            WindowSizeSchema.annotate({
              description:
                'If not specified, a single usage aggregate will be returned for the entirety of the specified period for each subject and group.',
              jsonSchemaExamples: ['DAY'],
            }),
          ),
          windowTimeZone: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('UTC')),
          ).annotate({
            description:
              'The value is the name of the time zone as defined in the IANA Time Zone Database (http://www.iana.org/time-zones).\nIf not specified, the UTC timezone will be used.',
            jsonSchemaExamples: ['UTC'],
          }),
          subject: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(100))
              .annotate({
                description: 'Filtering by multiple subjects.',
                jsonSchemaExamples: [['subject-1', 'subject-2']],
              }),
          ),
          filterCustomerId: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(100))
              .annotate({
                description: 'Filtering by multiple customers.',
                jsonSchemaExamples: [['id-1', 'id-2']],
              }),
          ),
          filterGroupBy: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
              description: 'Simple filter for group bys with exact match.',
              jsonSchemaExamples: [{ model: ['gpt-4-turbo', 'gpt-4o'], type: ['prompt'] }],
            }),
          ),
          advancedMeterGroupByFilters: Schema.optionalKey(
            Schema.Record(Schema.String, FilterStringSchema).annotate({
              description:
                'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
              jsonSchemaExamples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(100))
              .annotate({
                description:
                  'If not specified a single aggregate will be returned for each subject and time window.\n`subject` is a reserved group by value.',
                jsonSchemaExamples: [['model', 'type']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeterQueryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugSubjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeDisabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(NotificationChannelOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationChannelPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationChannels: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationChannelCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(NotificationChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          body: NotificationChannelCreateRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          feature: Schema.optionalKey(Schema.Array(Schema.String)),
          subject: Schema.optionalKey(Schema.Array(Schema.String)),
          rule: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          channel: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(NotificationEventOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationEventPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationEventsEventId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String })))
    .output(Schema.toStandardSchemaV1(NotificationEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationEventsEventIdResend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          channels: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ).annotate({
              description: 'Notification channels to which the event should be re-sent.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeDisabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          feature: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
                ),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({
                description:
                  'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
              }),
            ),
          ),
          channel: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(NotificationRuleOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationRulePaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationRules: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationRuleCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          body: NotificationRuleCreateRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationRulesRuleIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Plans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          key: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
            ),
          ),
          keyVersion: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.Number.check(Schema.isInt()))),
          ),
          status: Schema.optionalKey(Schema.Array(PlanStatusSchema)),
          currency: Schema.optionalKey(Schema.Array(CurrencyCodeSchema)),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(PlanOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Plans: t.procedure
    .input(Schema.toStandardSchemaV1(PlanCreateSchema))
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdOrKeyNext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planIdOrKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          includeLatest: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlansPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'Optional description of the resource. Maximum 1024 characters.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(MetadataSchema).annotate({
              description: 'Additional metadata for the resource.',
            }),
          ),
          alignment: Schema.optionalKey(
            AlignmentSchema.annotate({ description: 'Alignment configuration for the plan.' }),
          ),
          billingCadence: Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ).annotate({
            description:
              'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
            jsonSchemaExamples: ['P1M'],
          }),
          proRatingConfig: ProRatingConfigSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed({ enabled: true, mode: 'prorate_prices' })),
          ).annotate({
            description: 'Default pro-rating configuration for subscriptions using this plan.',
          }),
          settlementMode: BillingSettlementModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('credit_then_invoice')),
          ).annotate({
            description:
              'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
          }),
          phases: Schema.Array(PlanPhaseSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PlansPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanIdAddons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
              ).annotate({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          key: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
            ),
          ),
          keyVersion: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.Number.check(Schema.isInt()))),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(PlanAddonOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanAddonPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdAddons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          metadata: Schema.optionalKey(
            MetadataSchema.annotate({ description: 'Additional metadata for the resource.' }),
          ),
          fromPlanPhase: Schema.String.annotate({
            description:
              'The key of the plan phase from the add-on becomes available for purchase.',
          }),
          maxQuantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
            }),
          ),
          addonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({
            description: 'The add-on unique identifier in ULID format.',
            jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanAddonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          planAddonId: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanAddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          planAddonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          metadata: Schema.optionalKey(
            MetadataSchema.annotate({ description: 'Additional metadata for the resource.' }),
          ),
          fromPlanPhase: Schema.String.annotate({
            description:
              'The key of the plan phase from the add-on becomes available for purchase.',
          }),
          maxQuantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanAddonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          planAddonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PortalMetersMeterSlugQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterSlug: Schema.String.check(
            Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          clientId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: Schema.optionalKey(WindowSizeSchema),
          windowTimeZone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
          filterCustomerId: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMaxLength(100)),
          ),
          filterGroupBy: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeterQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PortalTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortalTokenSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PortalTokens: t.procedure
    .input(Schema.toStandardSchemaV1(PortalTokenSchema))
    .output(Schema.toStandardSchemaV1(PortalTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PortalTokensInvalidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Invalidate a portal token by ID.' }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'Invalidate all portal tokens for a subject.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StripeCheckoutSessions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStripeCheckoutSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateStripeCheckoutSessionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Subjects: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SubjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Subjects: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(SubjectUpsertSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(SubjectSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subjectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubjectsSubjectIdOrKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subjectIdOrKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subjectIdOrKey: Schema.String,
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EntitlementSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, body: EntitlementCreateInputsSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subjectIdOrKey: Schema.String,
          entitlementIdOrFeatureKey: Schema.String,
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          orderBy: GrantOrderBySchema.pipe(Schema.withDecodingDefault(Effect.succeed('updatedAt'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EntitlementGrantSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subjectIdOrKey: Schema.String,
          entitlementIdOrFeatureKey: Schema.String,
          amount: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The amount to grant. Should be a positive number.',
            jsonSchemaExamples: [100],
          }),
          priority: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(255),
            ).annotate({
              description:
                'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
              jsonSchemaExamples: [1],
            }),
          ),
          effectiveAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
            jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
          }),
          expiration: ExpirationPeriodSchema.annotate({
            description: 'The grant expiration definition',
          }),
          maxRolloverAmount: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ).annotate({
            description:
              'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
            jsonSchemaExamples: [100],
          }),
          minRolloverAmount: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ).annotate({
            description:
              'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
            jsonSchemaExamples: [100],
          }),
          metadata: Schema.optionalKey(
            MetadataSchema.annotate({
              description: 'The grant metadata.',
              jsonSchemaExamples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
            }),
          ),
          recurrence: Schema.optionalKey(
            RecurringPeriodCreateInputSchema.annotate({ description: 'The subject of the grant.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementGrantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subjectIdOrKey: Schema.String,
          entitlementIdOrFeatureKey: Schema.String,
          body: EntitlementCreateInputsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subjectIdOrKey: Schema.String,
          entitlementIdOrFeatureKey: Schema.String,
          time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementValueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, entitlementId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, entitlementId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subjectIdOrKey: Schema.String,
          entitlementId: Schema.String,
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: WindowSizeSchema,
          windowTimeZone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WindowedBalanceHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subjectIdOrKey: Schema.String,
          entitlementId: Schema.String,
          effectiveAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
              jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
            }),
          ),
          retainAnchor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
            }),
          ),
          preserveOverage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Subscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionCreateSchema))
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionExpandedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          customizations: Schema.Array(SubscriptionEditOperationSchema)
            .check(Schema.isMaxLength(100))
            .annotate({
              description:
                'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
            }),
          timing: Schema.optionalKey(
            SubscriptionTimingSchema.annotate({
              description:
                'Whether the billing period should be restarted.Timing configuration to allow for the changes to take effect at different times.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionIdAddons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubscriptionAddonSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdAddons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'Optional description of the resource. Maximum 1024 characters.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(MetadataSchema).annotate({
              description: 'Additional metadata for the resource.',
            }),
          ),
          quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
            jsonSchemaExamples: [1],
          }),
          timing: SubscriptionTimingSchema.annotate({
            description:
              'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
          }),
          addon: Schema.Struct({
            id: Schema.String.check(
              Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
            ).annotate({
              description: 'The ID of the add-on.',
              jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          }).annotate({ description: 'The add-on to create.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionAddonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          subscriptionAddonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionAddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          subscriptionAddonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'Human-readable name for the resource. Between 1 and 256 characters.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'Optional description of the resource. Maximum 1024 characters.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(MetadataSchema).annotate({
              description: 'Additional metadata for the resource.',
            }),
          ),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
              jsonSchemaExamples: [1],
            }),
          ),
          timing: Schema.optionalKey(
            SubscriptionTimingSchema.annotate({
              description:
                'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionAddonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          timing: Schema.optionalKey(
            SubscriptionTimingSchema.annotate({
              description: 'If not provided the subscription is canceled immediately.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdChange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          body: SubscriptionChangeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionChangeResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdMigrate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          timing: SubscriptionTimingSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('immediate')),
          ).annotate({
            description:
              'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
          }),
          targetVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
            }),
          ),
          startingPhase: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
            }),
          ),
          billingAnchor: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
              jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionChangeResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdUnscheduleCancelation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(EntitlementOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementV2PaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          body: EntitlementV2CreateInputsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(GrantOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GrantV2PaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          amount: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The amount to grant. Should be a positive number.',
            jsonSchemaExamples: [100],
          }),
          priority: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(255),
            ).annotate({
              description:
                'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
              jsonSchemaExamples: [1],
            }),
          ),
          effectiveAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
            jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
          }),
          minRolloverAmount: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ).annotate({
            description:
              'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
            jsonSchemaExamples: [100],
          }),
          metadata: Schema.optionalKey(
            MetadataSchema.annotate({
              description: 'The grant metadata.',
              jsonSchemaExamples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
            }),
          ),
          recurrence: Schema.optionalKey(
            RecurringPeriodCreateInputSchema.annotate({ description: 'The subject of the grant.' }),
          ),
          maxRolloverAmount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
              jsonSchemaExamples: [100],
            }),
          ),
          expiration: Schema.optionalKey(
            ExpirationPeriodSchema.annotate({
              description:
                'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
            }),
          ),
          annotations: Schema.optionalKey(
            AnnotationsSchema.annotate({
              description: 'Grant annotations',
              jsonSchemaExamples: [{ internal_reference: 'internal_reference' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementGrantV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: WindowSizeSchema,
          windowTimeZone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WindowedBalanceHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
          body: EntitlementV2CreateInputsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          effectiveAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
              jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
            }),
          ),
          retainAnchor: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
            }),
          ),
          preserveOverage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementValueV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Entitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature: Schema.optionalKey(Schema.Array(Schema.String)),
          customerKeys: Schema.optionalKey(Schema.Array(Schema.String)),
          customerIds: Schema.optionalKey(Schema.Array(Schema.String)),
          entitlementType: Schema.optionalKey(Schema.Array(EntitlementTypeSchema)),
          excludeInactive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(EntitlementOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementV2PaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EntitlementsEntitlementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entitlementId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Events: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          clientId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IngestedEventCursorPaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Grants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature: Schema.optionalKey(Schema.Array(Schema.String)),
          customer: Schema.optionalKey(Schema.Array(ULIDOrExternalKeySchema)),
          includeDeleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(GrantOrderBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GrantV2PaginatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
