import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        includeDeleted: v.optional(v.boolean(), false),
        id: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          ),
        ),
        key: v.optional(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                v.minCodePoints(1),
                v.maxCodePoints(64),
              ),
              v.description('A key is a unique string that is used to identify a resource.'),
            ),
          ),
        ),
        keyVersion: v.optional(v.record(v.string(), v.array(v.pipe(v.number(), v.integer())))),
        status: v.optional(v.array(AddonStatusSchema)),
        currency: v.optional(v.array(CurrencyCodeSchema)),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(AddonOrderBySchema),
      }),
    )
    .output(AddonPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Addons: t.procedure
    .input(AddonCreateSchema)
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AddonsAddonId: t.procedure
    .input(
      v.object({
        addonId: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        includeLatest: v.optional(v.boolean(), false),
      }),
    )
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AddonsAddonId: t.procedure
    .input(
      v.object({
        addonId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Optional description of the resource. Maximum 1024 characters.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(MetadataSchema),
            v.description('Additional metadata for the resource.'),
          ),
        ),
        instanceType: v.pipe(
          AddonInstanceTypeSchema,
          v.description('The instanceType of the add-ons. Can be "single" or "multiple".'),
        ),
        rateCards: v.pipe(v.array(RateCardSchema), v.description('The rate cards of the add-on.')),
      }),
    )
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AddonsAddonId: t.procedure
    .input(
      v.object({
        addonId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AddonsAddonIdArchive: t.procedure
    .input(
      v.object({
        addonId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AddonsAddonIdPublish: t.procedure
    .input(
      v.object({
        addonId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Apps: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
      }),
    )
    .output(AppPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronized: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        invoicing: v.optional(
          v.pipe(
            CustomInvoicingSyncResultSchema,
            v.description('The result of the synchronization.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronized: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        invoicing: v.optional(
          v.pipe(
            CustomInvoicingFinalizedInvoicingRequestSchema,
            v.description('The result of the synchronization.'),
          ),
        ),
        payment: v.optional(
          v.pipe(
            CustomInvoicingFinalizedPaymentRequestSchema,
            v.description('The result of the payment synchronization.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdPaymentStatus: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        trigger: v.pipe(
          CustomInvoicingPaymentTriggerSchema,
          v.description('The trigger to be executed on the invoice.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(AppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        body: AppReplaceUpdateSchema,
      }),
    )
    .output(AppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppsIdStripeApiKey: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        secretAPIKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsIdStripeWebhook: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        type: v.pipe(v.string(), v.description('The event type.')),
        livemode: v.pipe(v.boolean(), v.description('Live mode.')),
        created: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The event created timestamp.'),
        ),
        data: v.pipe(v.object({ object: v.any() }), v.description('The event data.')),
      }),
    )
    .output(StripeWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingCustomers: t.procedure
    .input(
      v.object({
        billingProfile: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          ),
        ),
        customersWithoutPinnedProfile: v.optional(v.boolean()),
        includeAllCustomers: v.optional(v.boolean(), true),
        customerId: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          ),
        ),
        customerName: v.optional(v.string()),
        customerKey: v.optional(v.string()),
        customerPrimaryEmail: v.optional(v.string()),
        expand: v.optional(v.array(BillingProfileCustomerOverrideExpandSchema)),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(BillingProfileCustomerOverrideOrderBySchema),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
      }),
    )
    .output(BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingCustomersCustomerId: t.procedure
    .input(
      v.object({
        customerId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        expand: v.optional(v.array(BillingProfileCustomerOverrideExpandSchema)),
      }),
    )
    .output(BillingProfileCustomerOverrideWithDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingCustomersCustomerId: t.procedure
    .input(
      v.object({
        customerId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        billingProfileId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
            v.description(
              'The billing profile this override is associated with.\n\nIf not provided, the default billing profile is chosen if available.',
            ),
            v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          ),
        ),
      }),
    )
    .output(BillingProfileCustomerOverrideWithDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingCustomersCustomerId: t.procedure
    .input(
      v.object({
        customerId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingCustomersCustomerIdInvoicesPendingLines: t.procedure
    .input(
      v.object({
        customerId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        currency: v.pipe(
          CurrencyCodeSchema,
          v.description('The currency of the lines to be created.'),
        ),
        lines: v.pipe(
          v.pipe(v.array(InvoicePendingLineCreateSchema), v.minLength(1)),
          v.description('The lines to be created.'),
        ),
      }),
    )
    .output(InvoicePendingLineCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingCustomersCustomerIdInvoicesSimulate: t.procedure
    .input(
      v.object({
        customerId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        number: v.optional(
          v.pipe(InvoiceNumberSchema, v.description('The number of the invoice.')),
        ),
        currency: v.pipe(
          CurrencyCodeSchema,
          v.description(
            'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
          ),
        ),
        lines: v.pipe(
          v.array(InvoiceSimulationLineSchema),
          v.description('Lines to be included in the generated invoice.'),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingInvoices: t.procedure
    .input(
      v.object({
        statuses: v.optional(v.array(InvoiceStatusSchema)),
        extendedStatuses: v.optional(v.array(v.string())),
        issuedAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        issuedBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        periodStartAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        periodStartBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        expand: v.optional(v.array(InvoiceExpandSchema)),
        customers: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          ),
        ),
        includeDeleted: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(InvoiceOrderBySchema),
      }),
    )
    .output(InvoicePaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoice: t.procedure
    .input(InvoicePendingLinesActionInputSchema)
    .output(v.array(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        expand: v.optional(v.array(InvoiceExpandSchema), ['lines']),
        includeDeletedLines: v.optional(v.boolean(), false),
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Optional description of the resource. Maximum 1024 characters.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(MetadataSchema),
            v.description('Additional metadata for the resource.'),
          ),
        ),
        supplier: v.pipe(
          BillingPartyReplaceUpdateSchema,
          v.description('The supplier of the lines included in the invoice.'),
        ),
        customer: v.pipe(
          BillingPartyReplaceUpdateSchema,
          v.description('The customer the invoice is sent to.'),
        ),
        lines: v.pipe(
          v.array(InvoiceLineReplaceUpdateSchema),
          v.description('The lines included in the invoice.'),
        ),
        workflow: v.pipe(
          InvoiceWorkflowReplaceUpdateSchema,
          v.description('The workflow settings for the invoice.'),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdAdvance: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdApprove: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdRetry: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdSnapshotQuantities: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdTaxesRecalculate: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdVoid: t.procedure
    .input(
      v.object({
        invoiceId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        action: v.pipe(
          VoidInvoiceActionCreateSchema,
          v.description('The action to take on the voided line items.'),
        ),
        reason: v.pipe(v.string(), v.description('The reason for voiding the invoice.')),
        overrides: v.optional(
          v.pipe(
            v.nullable(v.array(VoidInvoiceActionLineOverrideSchema)),
            v.description(
              'Per line item overrides for the action.\n\nIf not specified, the `action` will be applied to all line items.',
            ),
          ),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingProfiles: t.procedure
    .input(
      v.object({
        includeArchived: v.optional(v.boolean(), false),
        expand: v.optional(v.array(BillingProfileExpandSchema)),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(BillingProfileOrderBySchema),
      }),
    )
    .output(BillingProfilePaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingProfiles: t.procedure
    .input(BillingProfileCreateSchema)
    .output(BillingProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        expand: v.optional(v.array(BillingProfileExpandSchema)),
      }),
    )
    .output(BillingProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Optional description of the resource. Maximum 1024 characters.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(MetadataSchema),
            v.description('Additional metadata for the resource.'),
          ),
        ),
        supplier: v.pipe(
          BillingPartySchema,
          v.description(
            'The name and contact information for the supplier this billing profile represents',
          ),
        ),
        default: v.pipe(v.boolean(), v.description('Is this the default profile?')),
        workflow: v.pipe(
          BillingWorkflowSchema,
          v.description('The billing workflow settings for this profile.'),
        ),
      }),
    )
    .output(BillingProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customers: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(CustomerOrderBySchema),
        includeDeleted: v.optional(v.boolean(), false),
        key: v.optional(v.string()),
        name: v.optional(v.string()),
        primaryEmail: v.optional(v.string()),
        subject: v.optional(v.string()),
        planKey: v.optional(v.string()),
        expand: v.optional(v.array(CustomerExpandSchema)),
      }),
    )
    .output(CustomerPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Customers: t.procedure
    .input(CustomerCreateSchema)
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKey: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        expand: v.optional(v.array(CustomerExpandSchema)),
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKey: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Optional description of the resource. Maximum 1024 characters.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(MetadataSchema),
            v.description('Additional metadata for the resource.'),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
            ),
          ),
        ),
        usageAttribution: v.optional(
          v.pipe(
            CustomerUsageAttributionSchema,
            v.description(
              'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
            ),
          ),
        ),
        primaryEmail: v.optional(
          v.pipe(v.string(), v.description('The primary email address of the customer.')),
        ),
        currency: v.optional(
          v.pipe(
            CurrencyCodeSchema,
            v.description('Currency of the customer.\nUsed for billing, tax and invoicing.'),
          ),
        ),
        billingAddress: v.optional(
          v.pipe(
            AddressSchema,
            v.description('The billing address of the customer.\nUsed for tax and invoicing.'),
          ),
        ),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomersCustomerIdOrKey: t.procedure
    .input(v.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyAccess: t.procedure
    .input(v.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
    .output(CustomerAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyApps: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        type: v.optional(AppTypeSchema),
      }),
    )
    .output(CustomerAppDataPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKeyApps: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        body: v.array(CustomerAppDataCreateOrUpdateItemSchema),
      }),
    )
    .output(v.array(CustomerAppDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomersCustomerIdOrKeyAppsAppId: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        appId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValue: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        featureKey: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
      }),
    )
    .output(EntitlementValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyStripe: t.procedure
    .input(v.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
    .output(StripeCustomerAppDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKeyStripe: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        stripeCustomerId: v.pipe(v.string(), v.description('The Stripe customer ID.')),
        stripeDefaultPaymentMethodId: v.optional(
          v.pipe(v.string(), v.description('The Stripe default payment method ID.')),
        ),
      }),
    )
    .output(StripeCustomerAppDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomersCustomerIdOrKeyStripePortal: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        configurationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of an existing configuration to use for this session,\ndescribing its functionality and features.\nIf not specified, the session uses the default configuration.\n\nSee https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-configuration',
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The IETF language tag of the locale customer portal is displayed in.\nIf blank or auto, the customer’s preferred_locales or browser’s locale is used.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-locale',
            ),
          ),
        ),
        returnUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL to redirect the customer to after they have completed\ntheir requested actions.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url',
            ),
          ),
        ),
      }),
    )
    .output(StripeCustomerPortalSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeySubscriptions: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        status: v.optional(v.array(SubscriptionStatusSchema)),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(CustomerSubscriptionOrderBySchema),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
      }),
    )
    .output(SubscriptionPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DebugMetrics: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Entitlements: t.procedure
    .input(
      v.object({
        feature: v.optional(v.array(v.string())),
        subject: v.optional(v.array(v.string())),
        entitlementType: v.optional(v.array(EntitlementTypeSchema)),
        excludeInactive: v.optional(v.boolean(), false),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(EntitlementOrderBySchema),
      }),
    )
    .output(ListEntitlementsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EntitlementsEntitlementId: t.procedure
    .input(
      v.object({
        entitlementId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(EntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Events: t.procedure
    .input(
      v.object({
        clientId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))),
        ingestedAtFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ingestedAtTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        id: v.optional(v.string()),
        subject: v.optional(v.string()),
        customerId: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          ),
        ),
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
      }),
    )
    .output(v.array(IngestedEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Events: t.procedure.input(EventSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Features: t.procedure
    .input(
      v.object({
        meterSlug: v.optional(v.array(v.string())),
        includeArchived: v.optional(v.boolean(), false),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(FeatureOrderBySchema),
      }),
    )
    .output(ListFeaturesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Features: t.procedure
    .input(FeatureCreateInputsSchema)
    .output(FeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FeaturesFeatureId: t.procedure
    .input(v.object({ featureId: v.string() }))
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FeaturesFeatureId: t.procedure
    .input(v.object({ featureId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Grants: t.procedure
    .input(
      v.object({
        feature: v.optional(v.array(v.string())),
        subject: v.optional(v.array(v.string())),
        includeDeleted: v.optional(v.boolean(), false),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(GrantOrderBySchema),
      }),
    )
    .output(v.union([v.array(EntitlementGrantSchema), GrantPaginatedResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GrantsGrantId: t.procedure
    .input(
      v.object({
        grantId: v.string(),
        at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InfoCurrencies: t.procedure.output(v.array(CurrencySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InfoProgressId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListings: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
      }),
    )
    .output(MarketplaceListingPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsType: t.procedure
    .input(v.object({ type: AppTypeSchema }))
    .output(MarketplaceListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MarketplaceListingsTypeInstall: t.procedure
    .input(
      v.object({
        type: AppTypeSchema,
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
            ),
          ),
        ),
        createBillingProfile: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
          ),
        ),
      }),
    )
    .output(MarketplaceInstallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MarketplaceListingsTypeInstallApikey: t.procedure
    .input(
      v.object({
        type: AppTypeSchema,
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
            ),
          ),
        ),
        createBillingProfile: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
          ),
        ),
        apiKey: v.pipe(
          v.string(),
          v.description('The API key for the provider.\nFor example, the Stripe API key.'),
        ),
      }),
    )
    .output(MarketplaceInstallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsTypeInstallOauth2: t.procedure
    .input(v.object({ type: AppTypeSchema }))
    .output(ClientAppStartResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsTypeInstallOauth2Authorize: t.procedure
    .input(
      v.object({
        state: v.optional(v.string()),
        code: v.optional(v.string()),
        error: v.optional(OAuth2AuthorizationCodeGrantErrorTypeSchema),
        error_description: v.optional(v.string()),
        error_uri: v.optional(v.string()),
        type: AppTypeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Meters: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(MeterOrderBySchema),
        includeDeleted: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(MeterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Meters: t.procedure
    .input(MeterCreateSchema)
    .output(MeterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      v.object({
        meterIdOrSlug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(MeterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      v.object({
        meterIdOrSlug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Optional description of the resource. Maximum 1024 characters.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(MetadataSchema),
            v.description('Additional metadata for the resource.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
            ),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
            ),
            v.metadata({ examples: [{ type: '$.type' }] }),
          ),
        ),
      }),
    )
    .output(MeterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      v.object({
        meterIdOrSlug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValues: t.procedure
    .input(
      v.object({
        meterIdOrSlug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        groupByKey: v.string(),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugQuery: t.procedure
    .input(
      v.object({
        meterIdOrSlug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        clientId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        windowSize: v.optional(WindowSizeSchema),
        windowTimeZone: v.optional(v.string(), 'UTC'),
        subject: v.optional(v.array(v.string())),
        filterCustomerId: v.optional(v.pipe(v.array(v.string()), v.maxLength(100))),
        filterGroupBy: v.optional(v.record(v.string(), v.string())),
        groupBy: v.optional(v.array(v.string())),
      }),
    )
    .output(MeterQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetersMeterIdOrSlugQuery: t.procedure
    .input(
      v.object({
        meterIdOrSlug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        clientId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
            v.description('Client ID\nUseful to track progress of a query.'),
            v.metadata({ examples: ['f74e58ed-94ce-4041-ae06-cf45420451a3'] }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Start date-time in RFC 3339 format.\n\nInclusive.'),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('End date-time in RFC 3339 format.\n\nInclusive.'),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        windowSize: v.optional(
          v.pipe(
            WindowSizeSchema,
            v.description(
              'If not specified, a single usage aggregate will be returned for the entirety of the specified period for each subject and group.',
            ),
            v.metadata({ examples: ['DAY'] }),
          ),
        ),
        windowTimeZone: v.pipe(
          v.optional(v.string(), 'UTC'),
          v.description(
            'The value is the name of the time zone as defined in the IANA Time Zone Database (http://www.iana.org/time-zones).\nIf not specified, the UTC timezone will be used.',
          ),
          v.metadata({ examples: ['UTC'] }),
        ),
        subject: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(100)),
            v.description('Filtering by multiple subjects.'),
            v.metadata({ examples: [['subject-1', 'subject-2']] }),
          ),
        ),
        filterCustomerId: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(100)),
            v.description('Filtering by multiple customers.'),
            v.metadata({ examples: [['id-1', 'id-2']] }),
          ),
        ),
        filterGroupBy: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description('Simple filter for group bys with exact match.'),
            v.metadata({ examples: [{ model: ['gpt-4-turbo', 'gpt-4o'], type: ['prompt'] }] }),
          ),
        ),
        advancedMeterGroupByFilters: v.optional(
          v.pipe(
            v.record(v.string(), FilterStringSchema),
            v.description(
              'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
            ),
            v.metadata({
              examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(100)),
            v.description(
              'If not specified a single aggregate will be returned for each subject and time window.\n`subject` is a reserved group by value.',
            ),
            v.metadata({ examples: [['model', 'type']] }),
          ),
        ),
      }),
    )
    .output(MeterQueryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugSubjects: t.procedure
    .input(
      v.object({
        meterIdOrSlug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationChannels: t.procedure
    .input(
      v.object({
        includeDeleted: v.optional(v.boolean(), false),
        includeDisabled: v.optional(v.boolean(), false),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(NotificationChannelOrderBySchema),
      }),
    )
    .output(NotificationChannelPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationChannels: t.procedure
    .input(NotificationChannelCreateRequestSchema)
    .output(NotificationChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationChannelsChannelId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(NotificationChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationChannelsChannelId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        body: NotificationChannelCreateRequestSchema,
      }),
    )
    .output(NotificationChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationChannelsChannelId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationEvents: t.procedure
    .input(
      v.object({
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        feature: v.optional(v.array(v.string())),
        subject: v.optional(v.array(v.string())),
        rule: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          ),
        ),
        channel: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          ),
        ),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(NotificationEventOrderBySchema),
      }),
    )
    .output(NotificationEventPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationEventsEventId: t.procedure
    .input(v.object({ eventId: v.string() }))
    .output(NotificationEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationEventsEventIdResend: t.procedure
    .input(
      v.object({
        eventId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        channels: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
                v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
                v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
              ),
            ),
            v.description('Notification channels to which the event should be re-sent.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationRules: t.procedure
    .input(
      v.object({
        includeDeleted: v.optional(v.boolean(), false),
        includeDisabled: v.optional(v.boolean(), false),
        feature: v.optional(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                v.minCodePoints(1),
                v.maxCodePoints(64),
              ),
              v.description(
                'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
              ),
            ),
          ),
        ),
        channel: v.optional(v.array(v.string())),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(NotificationRuleOrderBySchema),
      }),
    )
    .output(NotificationRulePaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationRules: t.procedure
    .input(NotificationRuleCreateRequestSchema)
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationRulesRuleId: t.procedure
    .input(
      v.object({
        ruleId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(NotificationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationRulesRuleId: t.procedure
    .input(
      v.object({
        ruleId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        body: NotificationRuleCreateRequestSchema,
      }),
    )
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationRulesRuleId: t.procedure
    .input(
      v.object({
        ruleId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationRulesRuleIdTest: t.procedure
    .input(
      v.object({
        ruleId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(NotificationEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Plans: t.procedure
    .input(
      v.object({
        includeDeleted: v.optional(v.boolean(), false),
        id: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          ),
        ),
        key: v.optional(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                v.minCodePoints(1),
                v.maxCodePoints(64),
              ),
              v.description('A key is a unique string that is used to identify a resource.'),
            ),
          ),
        ),
        keyVersion: v.optional(v.record(v.string(), v.array(v.pipe(v.number(), v.integer())))),
        status: v.optional(v.array(PlanStatusSchema)),
        currency: v.optional(v.array(CurrencyCodeSchema)),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(PlanOrderBySchema),
      }),
    )
    .output(PlanPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Plans: t.procedure
    .input(PlanCreateSchema)
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdOrKeyNext: t.procedure
    .input(
      v.object({
        planIdOrKey: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        includeLatest: v.optional(v.boolean(), false),
      }),
    )
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlansPlanId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Optional description of the resource. Maximum 1024 characters.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(MetadataSchema),
            v.description('Additional metadata for the resource.'),
          ),
        ),
        alignment: v.optional(
          v.pipe(AlignmentSchema, v.description('Alignment configuration for the plan.')),
        ),
        billingCadence: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ),
          v.description(
            'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
          ),
          v.metadata({ examples: ['P1M'] }),
        ),
        proRatingConfig: v.pipe(
          v.optional(ProRatingConfigSchema, { enabled: true, mode: 'prorate_prices' }),
          v.description('Default pro-rating configuration for subscriptions using this plan.'),
        ),
        settlementMode: v.pipe(
          v.optional(BillingSettlementModeSchema, 'credit_then_invoice'),
          v.description(
            'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
          ),
        ),
        phases: v.pipe(
          v.pipe(v.array(PlanPhaseSchema), v.minLength(1)),
          v.description(
            "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
          ),
        ),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PlansPlanId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanIdAddons: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        includeDeleted: v.optional(v.boolean(), false),
        id: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('ULID (Universally Unique Lexicographically Sortable Identifier).'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          ),
        ),
        key: v.optional(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                v.minCodePoints(1),
                v.maxCodePoints(64),
              ),
              v.description('A key is a unique string that is used to identify a resource.'),
            ),
          ),
        ),
        keyVersion: v.optional(v.record(v.string(), v.array(v.pipe(v.number(), v.integer())))),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(PlanAddonOrderBySchema),
      }),
    )
    .output(PlanAddonPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdAddons: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        metadata: v.optional(
          v.pipe(MetadataSchema, v.description('Additional metadata for the resource.')),
        ),
        fromPlanPhase: v.pipe(
          v.string(),
          v.description(
            'The key of the plan phase from the add-on becomes available for purchase.',
          ),
        ),
        maxQuantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
            ),
          ),
        ),
        addonId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.description('The add-on unique identifier in ULID format.'),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(PlanAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        planAddonId: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(PlanAddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        planAddonId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        metadata: v.optional(
          v.pipe(MetadataSchema, v.description('Additional metadata for the resource.')),
        ),
        fromPlanPhase: v.pipe(
          v.string(),
          v.description(
            'The key of the plan phase from the add-on becomes available for purchase.',
          ),
        ),
        maxQuantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
            ),
          ),
        ),
      }),
    )
    .output(PlanAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        planAddonId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdArchive: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdPublish: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PortalMetersMeterSlugQuery: t.procedure
    .input(
      v.object({
        meterSlug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        clientId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        windowSize: v.optional(WindowSizeSchema),
        windowTimeZone: v.optional(v.string(), 'UTC'),
        filterCustomerId: v.optional(v.pipe(v.array(v.string()), v.maxLength(100))),
        filterGroupBy: v.optional(v.record(v.string(), v.string())),
        groupBy: v.optional(v.array(v.string())),
      }),
    )
    .output(MeterQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PortalTokens: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
      }),
    )
    .output(v.array(PortalTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PortalTokens: t.procedure
    .input(PortalTokenSchema)
    .output(PortalTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PortalTokensInvalidate: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Invalidate a portal token by ID.')),
          subject: v.pipe(v.string(), v.description('Invalidate all portal tokens for a subject.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StripeCheckoutSessions: t.procedure
    .input(CreateStripeCheckoutSessionRequestSchema)
    .output(CreateStripeCheckoutSessionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Subjects: t.procedure.output(v.array(SubjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Subjects: t.procedure
    .input(v.array(SubjectUpsertSchema))
    .output(v.array(SubjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKey: t.procedure
    .input(v.object({ subjectIdOrKey: v.string() }))
    .output(SubjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubjectsSubjectIdOrKey: t.procedure
    .input(v.object({ subjectIdOrKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlements: t.procedure
    .input(v.object({ subjectIdOrKey: v.string(), includeDeleted: v.optional(v.boolean(), false) }))
    .output(v.array(EntitlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlements: t.procedure
    .input(v.object({ subjectIdOrKey: v.string(), body: EntitlementCreateInputsSchema }))
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      v.object({
        subjectIdOrKey: v.string(),
        entitlementIdOrFeatureKey: v.string(),
        includeDeleted: v.optional(v.boolean(), false),
        orderBy: v.optional(GrantOrderBySchema, 'updatedAt'),
      }),
    )
    .output(v.array(EntitlementGrantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      v.object({
        subjectIdOrKey: v.string(),
        entitlementIdOrFeatureKey: v.string(),
        amount: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('The amount to grant. Should be a positive number.'),
          v.metadata({ examples: [100] }),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
            v.description(
              'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        effectiveAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
          ),
          v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        expiration: v.pipe(
          ExpirationPeriodSchema,
          v.description('The grant expiration definition'),
        ),
        maxRolloverAmount: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
          ),
          v.metadata({ examples: [100] }),
        ),
        minRolloverAmount: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
          ),
          v.metadata({ examples: [100] }),
        ),
        metadata: v.optional(
          v.pipe(
            MetadataSchema,
            v.description('The grant metadata.'),
            v.metadata({ examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }] }),
          ),
        ),
        recurrence: v.optional(
          v.pipe(RecurringPeriodCreateInputSchema, v.description('The subject of the grant.')),
        ),
      }),
    )
    .output(EntitlementGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride: t.procedure
    .input(
      v.object({
        subjectIdOrKey: v.string(),
        entitlementIdOrFeatureKey: v.string(),
        body: EntitlementCreateInputsSchema,
      }),
    )
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue: t.procedure
    .input(
      v.object({
        subjectIdOrKey: v.string(),
        entitlementIdOrFeatureKey: v.string(),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
      }),
    )
    .output(EntitlementValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId: t.procedure
    .input(v.object({ subjectIdOrKey: v.string(), entitlementId: v.string() }))
    .output(EntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId: t.procedure
    .input(v.object({ subjectIdOrKey: v.string(), entitlementId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistory: t.procedure
    .input(
      v.object({
        subjectIdOrKey: v.string(),
        entitlementId: v.string(),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        windowSize: WindowSizeSchema,
        windowTimeZone: v.optional(v.string(), 'UTC'),
      }),
    )
    .output(WindowedBalanceHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdReset: t.procedure
    .input(
      v.object({
        subjectIdOrKey: v.string(),
        entitlementId: v.string(),
        effectiveAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        retainAnchor: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
            ),
          ),
        ),
        preserveOverage: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Subscriptions: t.procedure
    .input(SubscriptionCreateSchema)
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
      }),
    )
    .output(SubscriptionExpandedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        customizations: v.pipe(
          v.pipe(v.array(SubscriptionEditOperationSchema), v.maxLength(100)),
          v.description(
            'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
          ),
        ),
        timing: v.optional(
          v.pipe(
            SubscriptionTimingSchema,
            v.description(
              'Whether the billing period should be restarted.Timing configuration to allow for the changes to take effect at different times.',
            ),
          ),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionIdAddons: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(v.array(SubscriptionAddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdAddons: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Optional description of the resource. Maximum 1024 characters.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(MetadataSchema),
            v.description('Additional metadata for the resource.'),
          ),
        ),
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The quantity of the add-on. Always 1 for single instance add-ons.'),
          v.metadata({ examples: [1] }),
        ),
        timing: v.pipe(
          SubscriptionTimingSchema,
          v.description(
            'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
          ),
        ),
        addon: v.pipe(
          v.object({
            id: v.pipe(
              v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
              v.description('The ID of the add-on.'),
              v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
            ),
          }),
          v.description('The add-on to create.'),
        ),
      }),
    )
    .output(SubscriptionAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        subscriptionAddonId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(SubscriptionAddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        subscriptionAddonId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('Human-readable name for the resource. Between 1 and 256 characters.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Optional description of the resource. Maximum 1024 characters.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(MetadataSchema),
            v.description('Additional metadata for the resource.'),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The quantity of the add-on. Always 1 for single instance add-ons.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        timing: v.optional(
          v.pipe(
            SubscriptionTimingSchema,
            v.description(
              'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
            ),
          ),
        ),
      }),
    )
    .output(SubscriptionAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        timing: v.optional(
          v.pipe(
            SubscriptionTimingSchema,
            v.description('If not provided the subscription is canceled immediately.'),
          ),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdChange: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        body: SubscriptionChangeSchema,
      }),
    )
    .output(SubscriptionChangeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdMigrate: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
        timing: v.pipe(
          v.optional(SubscriptionTimingSchema, 'immediate'),
          v.description(
            'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
          ),
        ),
        targetVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
            ),
          ),
        ),
        startingPhase: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
            ),
          ),
        ),
        billingAnchor: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
      }),
    )
    .output(SubscriptionChangeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdRestore: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdUnscheduleCancelation: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlements: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        includeDeleted: v.optional(v.boolean(), false),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(EntitlementOrderBySchema),
      }),
    )
    .output(EntitlementV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlements: t.procedure
    .input(
      v.object({ customerIdOrKey: ULIDOrExternalKeySchema, body: EntitlementV2CreateInputsSchema }),
    )
    .output(EntitlementV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(EntitlementV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        includeDeleted: v.optional(v.boolean(), false),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(GrantOrderBySchema),
      }),
    )
    .output(GrantV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        amount: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('The amount to grant. Should be a positive number.'),
          v.metadata({ examples: [100] }),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
            v.description(
              'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        effectiveAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
          ),
          v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        minRolloverAmount: v.pipe(
          v.optional(v.number(), 0),
          v.description(
            'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
          ),
          v.metadata({ examples: [100] }),
        ),
        metadata: v.optional(
          v.pipe(
            MetadataSchema,
            v.description('The grant metadata.'),
            v.metadata({ examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }] }),
          ),
        ),
        recurrence: v.optional(
          v.pipe(RecurringPeriodCreateInputSchema, v.description('The subject of the grant.')),
        ),
        maxRolloverAmount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            ExpirationPeriodSchema,
            v.description(
              'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
            ),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            AnnotationsSchema,
            v.description('Grant annotations'),
            v.metadata({ examples: [{ internal_reference: 'internal_reference' }] }),
          ),
        ),
      }),
    )
    .output(EntitlementGrantV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistory: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        windowSize: WindowSizeSchema,
        windowTimeZone: v.optional(v.string(), 'UTC'),
      }),
    )
    .output(WindowedBalanceHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
        body: EntitlementV2CreateInputsSchema,
      }),
    )
    .output(EntitlementV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyReset: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        effectiveAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
        retainAnchor: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
            ),
          ),
        ),
        preserveOverage: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue: t.procedure
    .input(
      v.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        ),
      }),
    )
    .output(EntitlementValueV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Entitlements: t.procedure
    .input(
      v.object({
        feature: v.optional(v.array(v.string())),
        customerKeys: v.optional(v.array(v.string())),
        customerIds: v.optional(v.array(v.string())),
        entitlementType: v.optional(v.array(EntitlementTypeSchema)),
        excludeInactive: v.optional(v.boolean(), false),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(EntitlementOrderBySchema),
      }),
    )
    .output(EntitlementV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EntitlementsEntitlementId: t.procedure
    .input(
      v.object({
        entitlementId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)),
          v.metadata({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        ),
      }),
    )
    .output(EntitlementV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Events: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        clientId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))),
      }),
    )
    .output(IngestedEventCursorPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Grants: t.procedure
    .input(
      v.object({
        feature: v.optional(v.array(v.string())),
        customer: v.optional(v.array(ULIDOrExternalKeySchema)),
        includeDeleted: v.optional(v.boolean(), false),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        order: v.optional(SortOrderSchema, 'ASC'),
        orderBy: v.optional(GrantOrderBySchema),
      }),
    )
    .output(GrantV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
