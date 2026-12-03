import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        includeDeleted: z.boolean().default(false).exactOptional(),
        id: z
          .array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          )
          .exactOptional(),
        key: z
          .array(
            z
              .string()
              .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
              .min(1)
              .max(64)
              .meta({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
          )
          .exactOptional(),
        keyVersion: z.record(z.string(), z.array(z.int())).exactOptional(),
        status: z.array(AddonStatusSchema).exactOptional(),
        currency: z.array(CurrencyCodeSchema).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: AddonOrderBySchema.exactOptional(),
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
      z.object({
        addonId: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        includeLatest: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AddonsAddonId: t.procedure
    .input(
      z.object({
        addonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        name: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          }),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
          .exactOptional(),
        metadata: MetadataSchema.nullable()
          .meta({ description: 'Additional metadata for the resource.' })
          .exactOptional(),
        instanceType: AddonInstanceTypeSchema.meta({
          description: 'The instanceType of the add-ons. Can be "single" or "multiple".',
        }),
        rateCards: z.array(RateCardSchema).meta({ description: 'The rate cards of the add-on.' }),
      }),
    )
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AddonsAddonId: t.procedure
    .input(
      z.object({
        addonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AddonsAddonIdArchive: t.procedure
    .input(
      z.object({
        addonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AddonsAddonIdPublish: t.procedure
    .input(
      z.object({
        addonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(AddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Apps: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(AppPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronized: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        invoicing: CustomInvoicingSyncResultSchema.meta({
          description: 'The result of the synchronization.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronized: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        invoicing: CustomInvoicingFinalizedInvoicingRequestSchema.meta({
          description: 'The result of the synchronization.',
        }).exactOptional(),
        payment: CustomInvoicingFinalizedPaymentRequestSchema.meta({
          description: 'The result of the payment synchronization.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsCustomInvoicingInvoiceIdPaymentStatus: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        trigger: CustomInvoicingPaymentTriggerSchema.meta({
          description: 'The trigger to be executed on the invoice.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(AppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        body: AppReplaceUpdateSchema,
      }),
    )
    .output(AppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppsIdStripeApiKey: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        secretAPIKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AppsIdStripeWebhook: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        type: z.string().meta({ description: 'The event type.' }),
        livemode: z.boolean().meta({ description: 'Live mode.' }),
        created: z.int32().meta({ description: 'The event created timestamp.' }),
        data: z.object({ object: z.any() }).meta({ description: 'The event data.' }),
      }),
    )
    .output(StripeWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingCustomers: t.procedure
    .input(
      z.object({
        billingProfile: z
          .array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          )
          .exactOptional(),
        customersWithoutPinnedProfile: z.boolean().exactOptional(),
        includeAllCustomers: z.boolean().default(true).exactOptional(),
        customerId: z
          .array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          )
          .exactOptional(),
        customerName: z.string().exactOptional(),
        customerKey: z.string().exactOptional(),
        customerPrimaryEmail: z.string().exactOptional(),
        expand: z.array(BillingProfileCustomerOverrideExpandSchema).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: BillingProfileCustomerOverrideOrderBySchema.exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingCustomersCustomerId: t.procedure
    .input(
      z.object({
        customerId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        expand: z.array(BillingProfileCustomerOverrideExpandSchema).exactOptional(),
      }),
    )
    .output(BillingProfileCustomerOverrideWithDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingCustomersCustomerId: t.procedure
    .input(
      z.object({
        customerId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        billingProfileId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({
            description:
              'The billing profile this override is associated with.\n\nIf not provided, the default billing profile is chosen if available.',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          })
          .exactOptional(),
      }),
    )
    .output(BillingProfileCustomerOverrideWithDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingCustomersCustomerId: t.procedure
    .input(
      z.object({
        customerId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingCustomersCustomerIdInvoicesPendingLines: t.procedure
    .input(
      z.object({
        customerId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        currency: CurrencyCodeSchema.meta({
          description: 'The currency of the lines to be created.',
        }),
        lines: z
          .array(InvoicePendingLineCreateSchema)
          .min(1)
          .meta({ description: 'The lines to be created.' }),
      }),
    )
    .output(InvoicePendingLineCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingCustomersCustomerIdInvoicesSimulate: t.procedure
    .input(
      z.object({
        customerId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        number: InvoiceNumberSchema.meta({
          description: 'The number of the invoice.',
        }).exactOptional(),
        currency: CurrencyCodeSchema.meta({
          description:
            'Currency for all invoice line items.\n\nMulti currency invoices are not supported yet.',
        }),
        lines: z
          .array(InvoiceSimulationLineSchema)
          .meta({ description: 'Lines to be included in the generated invoice.' }),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingInvoices: t.procedure
    .input(
      z.object({
        statuses: z.array(InvoiceStatusSchema).exactOptional(),
        extendedStatuses: z.array(z.string()).exactOptional(),
        issuedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        issuedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        periodStartAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        periodStartBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        expand: z.array(InvoiceExpandSchema).exactOptional(),
        customers: z
          .array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          )
          .exactOptional(),
        includeDeleted: z.boolean().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: InvoiceOrderBySchema.exactOptional(),
      }),
    )
    .output(InvoicePaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoice: t.procedure
    .input(InvoicePendingLinesActionInputSchema)
    .output(z.array(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        expand: z.array(InvoiceExpandSchema).default(['lines']).exactOptional(),
        includeDeletedLines: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
          .exactOptional(),
        metadata: MetadataSchema.nullable()
          .meta({ description: 'Additional metadata for the resource.' })
          .exactOptional(),
        supplier: BillingPartyReplaceUpdateSchema.meta({
          description: 'The supplier of the lines included in the invoice.',
        }),
        customer: BillingPartyReplaceUpdateSchema.meta({
          description: 'The customer the invoice is sent to.',
        }),
        lines: z
          .array(InvoiceLineReplaceUpdateSchema)
          .meta({ description: 'The lines included in the invoice.' }),
        workflow: InvoiceWorkflowReplaceUpdateSchema.meta({
          description: 'The workflow settings for the invoice.',
        }),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingInvoicesInvoiceId: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdAdvance: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdApprove: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdRetry: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdSnapshotQuantities: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdTaxesRecalculate: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BillingInvoicesInvoiceIdVoid: t.procedure
    .input(
      z.object({
        invoiceId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        action: VoidInvoiceActionCreateSchema.meta({
          description: 'The action to take on the voided line items.',
        }),
        reason: z.string().meta({ description: 'The reason for voiding the invoice.' }),
        overrides: z
          .array(VoidInvoiceActionLineOverrideSchema)
          .nullable()
          .meta({
            description:
              'Per line item overrides for the action.\n\nIf not specified, the `action` will be applied to all line items.',
          })
          .exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingProfiles: t.procedure
    .input(
      z.object({
        includeArchived: z.boolean().default(false).exactOptional(),
        expand: z.array(BillingProfileExpandSchema).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: BillingProfileOrderBySchema.exactOptional(),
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
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        expand: z.array(BillingProfileExpandSchema).exactOptional(),
      }),
    )
    .output(BillingProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BillingProfilesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        name: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          }),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
          .exactOptional(),
        metadata: MetadataSchema.nullable()
          .meta({ description: 'Additional metadata for the resource.' })
          .exactOptional(),
        supplier: BillingPartySchema.meta({
          description:
            'The name and contact information for the supplier this billing profile represents',
        }),
        default: z.boolean().meta({ description: 'Is this the default profile?' }),
        workflow: BillingWorkflowSchema.meta({
          description: 'The billing workflow settings for this profile.',
        }),
      }),
    )
    .output(BillingProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BillingProfilesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customers: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: CustomerOrderBySchema.exactOptional(),
        includeDeleted: z.boolean().default(false).exactOptional(),
        key: z.string().exactOptional(),
        name: z.string().exactOptional(),
        primaryEmail: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        planKey: z.string().exactOptional(),
        expand: z.array(CustomerExpandSchema).exactOptional(),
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
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        expand: z.array(CustomerExpandSchema).exactOptional(),
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKey: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        name: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          }),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
          .exactOptional(),
        metadata: MetadataSchema.nullable()
          .meta({ description: 'Additional metadata for the resource.' })
          .exactOptional(),
        key: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'An optional unique key of the customer.\nEither key or usageAttribution.subjectKeys must be provided.\nUseful to reference the customer in external systems.\nFor example, your database ID.',
          })
          .exactOptional(),
        usageAttribution: CustomerUsageAttributionSchema.meta({
          description:
            'Mapping to attribute metered usage to the customer\nEither key or usageAttribution.subjectKeys must be provided.',
        }).exactOptional(),
        primaryEmail: z
          .string()
          .meta({ description: 'The primary email address of the customer.' })
          .exactOptional(),
        currency: CurrencyCodeSchema.meta({
          description: 'Currency of the customer.\nUsed for billing, tax and invoicing.',
        }).exactOptional(),
        billingAddress: AddressSchema.meta({
          description: 'The billing address of the customer.\nUsed for tax and invoicing.',
        }).exactOptional(),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomersCustomerIdOrKey: t.procedure
    .input(z.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyAccess: t.procedure
    .input(z.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
    .output(CustomerAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyApps: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        type: AppTypeSchema.exactOptional(),
      }),
    )
    .output(CustomerAppDataPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKeyApps: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        body: z.array(CustomerAppDataCreateOrUpdateItemSchema),
      }),
    )
    .output(z.array(CustomerAppDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CustomersCustomerIdOrKeyAppsAppId: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        appId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValue: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        featureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
          .min(1)
          .max(64),
        time: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    )
    .output(EntitlementValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeyStripe: t.procedure
    .input(z.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
    .output(StripeCustomerAppDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomersCustomerIdOrKeyStripe: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        stripeCustomerId: z.string().meta({ description: 'The Stripe customer ID.' }),
        stripeDefaultPaymentMethodId: z
          .string()
          .meta({ description: 'The Stripe default payment method ID.' })
          .exactOptional(),
      }),
    )
    .output(StripeCustomerAppDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomersCustomerIdOrKeyStripePortal: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        configurationId: z
          .string()
          .meta({
            description:
              'The ID of an existing configuration to use for this session,\ndescribing its functionality and features.\nIf not specified, the session uses the default configuration.\n\nSee https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-configuration',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'The IETF language tag of the locale customer portal is displayed in.\nIf blank or auto, the customer’s preferred_locales or browser’s locale is used.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-locale',
          })
          .exactOptional(),
        returnUrl: z
          .string()
          .meta({
            description:
              'The URL to redirect the customer to after they have completed\ntheir requested actions.\n\nSee: https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url',
          })
          .exactOptional(),
      }),
    )
    .output(StripeCustomerPortalSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomersCustomerIdOrKeySubscriptions: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        status: z.array(SubscriptionStatusSchema).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: CustomerSubscriptionOrderBySchema.exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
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
      z.object({
        feature: z.array(z.string()).exactOptional(),
        subject: z.array(z.string()).exactOptional(),
        entitlementType: z.array(EntitlementTypeSchema).exactOptional(),
        excludeInactive: z.boolean().default(false).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: EntitlementOrderBySchema.exactOptional(),
      }),
    )
    .output(ListEntitlementsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EntitlementsEntitlementId: t.procedure
    .input(
      z.object({
        entitlementId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(EntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Events: t.procedure
    .input(
      z.object({
        clientId: z.string().min(1).max(36).exactOptional(),
        ingestedAtFrom: z.iso.datetime({ offset: true }).exactOptional(),
        ingestedAtTo: z.iso.datetime({ offset: true }).exactOptional(),
        id: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        customerId: z
          .array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(z.array(IngestedEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Events: t.procedure.input(EventSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Features: t.procedure
    .input(
      z.object({
        meterSlug: z.array(z.string()).exactOptional(),
        includeArchived: z.boolean().default(false).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: FeatureOrderBySchema.exactOptional(),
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
    .input(z.object({ featureId: z.string() }))
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FeaturesFeatureId: t.procedure
    .input(z.object({ featureId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Grants: t.procedure
    .input(
      z.object({
        feature: z.array(z.string()).exactOptional(),
        subject: z.array(z.string()).exactOptional(),
        includeDeleted: z.boolean().default(false).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: GrantOrderBySchema.exactOptional(),
      }),
    )
    .output(z.union([z.array(EntitlementGrantSchema), GrantPaginatedResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GrantsGrantId: t.procedure
    .input(
      z.object({
        grantId: z.string(),
        at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1InfoCurrencies: t.procedure.output(z.array(CurrencySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InfoProgressId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListings: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(MarketplaceListingPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsType: t.procedure
    .input(z.object({ type: AppTypeSchema }))
    .output(MarketplaceListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MarketplaceListingsTypeInstall: t.procedure
    .input(
      z.object({
        type: AppTypeSchema,
        name: z
          .string()
          .meta({
            description:
              "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
          })
          .exactOptional(),
        createBillingProfile: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
          })
          .exactOptional(),
      }),
    )
    .output(MarketplaceInstallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MarketplaceListingsTypeInstallApikey: t.procedure
    .input(
      z.object({
        type: AppTypeSchema,
        name: z
          .string()
          .meta({
            description:
              "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
          })
          .exactOptional(),
        createBillingProfile: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
          })
          .exactOptional(),
        apiKey: z
          .string()
          .meta({ description: 'The API key for the provider.\nFor example, the Stripe API key.' }),
      }),
    )
    .output(MarketplaceInstallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsTypeInstallOauth2: t.procedure
    .input(z.object({ type: AppTypeSchema }))
    .output(ClientAppStartResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MarketplaceListingsTypeInstallOauth2Authorize: t.procedure
    .input(
      z.object({
        state: z.string().exactOptional(),
        code: z.string().exactOptional(),
        error: OAuth2AuthorizationCodeGrantErrorTypeSchema.exactOptional(),
        error_description: z.string().exactOptional(),
        error_uri: z.string().exactOptional(),
        type: AppTypeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Meters: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: MeterOrderBySchema.exactOptional(),
        includeDeleted: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(MeterSchema))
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
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    )
    .output(MeterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
          .exactOptional(),
        metadata: MetadataSchema.nullable()
          .meta({ description: 'Additional metadata for the resource.' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'Human-readable name for the resource. Between 1 and 256 characters.\nDefaults to the slug if not specified.',
          })
          .exactOptional(),
        groupBy: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Named JSONPath expressions to extract the group by values from the event data.\n\nKeys must be unique and consist only alphanumeric and underscore characters.',
            examples: [{ type: '$.type' }],
          })
          .exactOptional(),
      }),
    )
    .output(MeterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetersMeterIdOrSlug: t.procedure
    .input(
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValues: t.procedure
    .input(
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        groupByKey: z.string(),
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugQuery: t.procedure
    .input(
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        clientId: z.string().min(1).max(36).exactOptional(),
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        windowSize: WindowSizeSchema.exactOptional(),
        windowTimeZone: z.string().default('UTC').exactOptional(),
        subject: z.array(z.string()).exactOptional(),
        filterCustomerId: z.array(z.string()).max(100).exactOptional(),
        filterGroupBy: z.record(z.string(), z.string()).exactOptional(),
        groupBy: z.array(z.string()).exactOptional(),
      }),
    )
    .output(MeterQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetersMeterIdOrSlugQuery: t.procedure
    .input(
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        clientId: z
          .string()
          .min(1)
          .max(36)
          .meta({
            description: 'Client ID\nUseful to track progress of a query.',
            examples: ['f74e58ed-94ce-4041-ae06-cf45420451a3'],
          })
          .exactOptional(),
        from: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Start date-time in RFC 3339 format.\n\nInclusive.',
            examples: ['2023-01-01T01:01:01.001Z'],
          })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'End date-time in RFC 3339 format.\n\nInclusive.',
            examples: ['2023-01-01T01:01:01.001Z'],
          })
          .exactOptional(),
        windowSize: WindowSizeSchema.meta({
          description:
            'If not specified, a single usage aggregate will be returned for the entirety of the specified period for each subject and group.',
          examples: ['DAY'],
        }).exactOptional(),
        windowTimeZone: z
          .string()
          .default('UTC')
          .meta({
            description:
              'The value is the name of the time zone as defined in the IANA Time Zone Database (http://www.iana.org/time-zones).\nIf not specified, the UTC timezone will be used.',
            examples: ['UTC'],
          })
          .exactOptional(),
        subject: z
          .array(z.string())
          .max(100)
          .meta({
            description: 'Filtering by multiple subjects.',
            examples: [['subject-1', 'subject-2']],
          })
          .exactOptional(),
        filterCustomerId: z
          .array(z.string())
          .max(100)
          .meta({ description: 'Filtering by multiple customers.', examples: [['id-1', 'id-2']] })
          .exactOptional(),
        filterGroupBy: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description: 'Simple filter for group bys with exact match.',
            examples: [{ model: ['gpt-4-turbo', 'gpt-4o'], type: ['prompt'] }],
          })
          .exactOptional(),
        advancedMeterGroupByFilters: z
          .record(z.string(), FilterStringSchema)
          .meta({
            description:
              'Optional advanced meter group by filters.\nYou can use this to filter for values of the meter groupBy fields.',
            examples: [{ model: { $in: ['gpt-4', 'gpt-4o'] }, type: { $eq: 'input' } }],
          })
          .exactOptional(),
        groupBy: z
          .array(z.string())
          .max(100)
          .meta({
            description:
              'If not specified a single aggregate will be returned for each subject and time window.\n`subject` is a reserved group by value.',
            examples: [['model', 'type']],
          })
          .exactOptional(),
      }),
    )
    .output(MeterQueryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetersMeterIdOrSlugSubjects: t.procedure
    .input(
      z.object({
        meterIdOrSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationChannels: t.procedure
    .input(
      z.object({
        includeDeleted: z.boolean().default(false).exactOptional(),
        includeDisabled: z.boolean().default(false).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: NotificationChannelOrderBySchema.exactOptional(),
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
      z.object({
        channelId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(NotificationChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationChannelsChannelId: t.procedure
    .input(
      z.object({
        channelId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        body: NotificationChannelCreateRequestSchema,
      }),
    )
    .output(NotificationChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationChannelsChannelId: t.procedure
    .input(
      z.object({
        channelId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationEvents: t.procedure
    .input(
      z.object({
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        feature: z.array(z.string()).exactOptional(),
        subject: z.array(z.string()).exactOptional(),
        rule: z
          .array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          )
          .exactOptional(),
        channel: z
          .array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          )
          .exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: NotificationEventOrderBySchema.exactOptional(),
      }),
    )
    .output(NotificationEventPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationEventsEventId: t.procedure
    .input(z.object({ eventId: z.string() }))
    .output(NotificationEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationEventsEventIdResend: t.procedure
    .input(
      z.object({
        eventId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        channels: z
          .array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          )
          .meta({ description: 'Notification channels to which the event should be re-sent.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationRules: t.procedure
    .input(
      z.object({
        includeDeleted: z.boolean().default(false).exactOptional(),
        includeDisabled: z.boolean().default(false).exactOptional(),
        feature: z
          .array(
            z
              .string()
              .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .min(1)
              .max(64)
              .meta({
                description:
                  'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
              }),
          )
          .exactOptional(),
        channel: z.array(z.string()).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: NotificationRuleOrderBySchema.exactOptional(),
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
      z.object({
        ruleId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(NotificationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationRulesRuleId: t.procedure
    .input(
      z.object({
        ruleId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        body: NotificationRuleCreateRequestSchema,
      }),
    )
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationRulesRuleId: t.procedure
    .input(
      z.object({
        ruleId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationRulesRuleIdTest: t.procedure
    .input(
      z.object({
        ruleId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(NotificationEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Plans: t.procedure
    .input(
      z.object({
        includeDeleted: z.boolean().default(false).exactOptional(),
        id: z
          .array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          )
          .exactOptional(),
        key: z
          .array(
            z
              .string()
              .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
              .min(1)
              .max(64)
              .meta({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
          )
          .exactOptional(),
        keyVersion: z.record(z.string(), z.array(z.int())).exactOptional(),
        status: z.array(PlanStatusSchema).exactOptional(),
        currency: z.array(CurrencyCodeSchema).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: PlanOrderBySchema.exactOptional(),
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
      z.object({
        planIdOrKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanId: t.procedure
    .input(
      z.object({
        planId: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        includeLatest: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlansPlanId: t.procedure
    .input(
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        name: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          }),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
          .exactOptional(),
        metadata: MetadataSchema.nullable()
          .meta({ description: 'Additional metadata for the resource.' })
          .exactOptional(),
        alignment: AlignmentSchema.meta({
          description: 'Alignment configuration for the plan.',
        }).exactOptional(),
        billingCadence: z.iso
          .duration()
          .meta({
            description:
              'The default billing cadence for subscriptions using this plan.\nDefines how often customers are billed using ISO8601 duration format.\nExamples: "P1M" (monthly), "P3M" (quarterly), "P1Y" (annually).',
            examples: ['P1M'],
          }),
        proRatingConfig: ProRatingConfigSchema.default({ enabled: true, mode: 'prorate_prices' })
          .meta({
            description: 'Default pro-rating configuration for subscriptions using this plan.',
          })
          .exactOptional(),
        settlementMode: BillingSettlementModeSchema.default('credit_then_invoice')
          .meta({
            description:
              'The settlement mode of the plan.\nIt determines how the billing system generates invoices and credits for the subscriptions using this plan.\n- credit_then_invoice: credits from the previous billing period are applied first, then the remaining balance is invoiced.\n- credit_only: only credits from the previous billing period are generated and applied. No invoices are generated for the subscription.\nThis is the default and most common settlement mode.',
          })
          .exactOptional(),
        phases: z
          .array(PlanPhaseSchema)
          .min(1)
          .meta({
            description:
              "The plan phase or pricing ramp allows changing a plan's rate cards over time as a subscription progresses.\nA phase switch occurs only at the end of a billing period, ensuring that a single subscription invoice will not include charges from different phase prices.",
          }),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PlansPlanId: t.procedure
    .input(
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanIdAddons: t.procedure
    .input(
      z.object({
        planId: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        includeDeleted: z.boolean().default(false).exactOptional(),
        id: z
          .array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          )
          .exactOptional(),
        key: z
          .array(
            z
              .string()
              .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
              .min(1)
              .max(64)
              .meta({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
          )
          .exactOptional(),
        keyVersion: z.record(z.string(), z.array(z.int())).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: PlanAddonOrderBySchema.exactOptional(),
      }),
    )
    .output(PlanAddonPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdAddons: t.procedure
    .input(
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        metadata: MetadataSchema.meta({
          description: 'Additional metadata for the resource.',
        }).exactOptional(),
        fromPlanPhase: z
          .string()
          .meta({
            description:
              'The key of the plan phase from the add-on becomes available for purchase.',
          }),
        maxQuantity: z
          .int()
          .meta({
            description:
              'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
          })
          .exactOptional(),
        addonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({
            description: 'The add-on unique identifier in ULID format.',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
      }),
    )
    .output(PlanAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      z.object({
        planId: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        planAddonId: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    )
    .output(PlanAddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        planAddonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        metadata: MetadataSchema.meta({
          description: 'Additional metadata for the resource.',
        }).exactOptional(),
        fromPlanPhase: z
          .string()
          .meta({
            description:
              'The key of the plan phase from the add-on becomes available for purchase.',
          }),
        maxQuantity: z
          .int()
          .meta({
            description:
              'The maximum number of times the add-on can be purchased for the plan.\nIt is not applicable for add-ons with single instance type.',
          })
          .exactOptional(),
      }),
    )
    .output(PlanAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PlansPlanIdAddonsPlanAddonId: t.procedure
    .input(
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        planAddonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdArchive: t.procedure
    .input(
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PlansPlanIdPublish: t.procedure
    .input(
      z.object({
        planId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PortalMetersMeterSlugQuery: t.procedure
    .input(
      z.object({
        meterSlug: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
          .min(1)
          .max(64),
        clientId: z.string().min(1).max(36).exactOptional(),
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        windowSize: WindowSizeSchema.exactOptional(),
        windowTimeZone: z.string().default('UTC').exactOptional(),
        filterCustomerId: z.array(z.string()).max(100).exactOptional(),
        filterGroupBy: z.record(z.string(), z.string()).exactOptional(),
        groupBy: z.array(z.string()).exactOptional(),
      }),
    )
    .output(MeterQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PortalTokens: t.procedure
    .input(z.object({ limit: z.int().min(1).max(100).default(25).exactOptional() }))
    .output(z.array(PortalTokenSchema))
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
      z.object({
        id: z.string().meta({ description: 'Invalidate a portal token by ID.' }).exactOptional(),
        subject: z
          .string()
          .meta({ description: 'Invalidate all portal tokens for a subject.' })
          .exactOptional(),
      }),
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
  getApiV1Subjects: t.procedure.output(z.array(SubjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Subjects: t.procedure
    .input(z.array(SubjectUpsertSchema))
    .output(z.array(SubjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKey: t.procedure
    .input(z.object({ subjectIdOrKey: z.string() }))
    .output(SubjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubjectsSubjectIdOrKey: t.procedure
    .input(z.object({ subjectIdOrKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlements: t.procedure
    .input(
      z.object({
        subjectIdOrKey: z.string(),
        includeDeleted: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(EntitlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlements: t.procedure
    .input(z.object({ subjectIdOrKey: z.string(), body: EntitlementCreateInputsSchema }))
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      z.object({
        subjectIdOrKey: z.string(),
        entitlementIdOrFeatureKey: z.string(),
        includeDeleted: z.boolean().default(false).exactOptional(),
        orderBy: GrantOrderBySchema.default('updatedAt').exactOptional(),
      }),
    )
    .output(z.array(EntitlementGrantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      z.object({
        subjectIdOrKey: z.string(),
        entitlementIdOrFeatureKey: z.string(),
        amount: z
          .number()
          .min(0)
          .meta({
            description: 'The amount to grant. Should be a positive number.',
            examples: [100],
          }),
        priority: z
          .int()
          .min(1)
          .max(255)
          .meta({
            description:
              'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
            examples: [1],
          })
          .exactOptional(),
        effectiveAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
            examples: ['2023-01-01T01:01:01.001Z'],
          }),
        expiration: ExpirationPeriodSchema.meta({ description: 'The grant expiration definition' }),
        maxRolloverAmount: z
          .number()
          .default(0)
          .meta({
            description:
              'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
            examples: [100],
          })
          .exactOptional(),
        minRolloverAmount: z
          .number()
          .default(0)
          .meta({
            description:
              'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
            examples: [100],
          })
          .exactOptional(),
        metadata: MetadataSchema.meta({
          description: 'The grant metadata.',
          examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
        }).exactOptional(),
        recurrence: RecurringPeriodCreateInputSchema.meta({
          description: 'The subject of the grant.',
        }).exactOptional(),
      }),
    )
    .output(EntitlementGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride: t.procedure
    .input(
      z.object({
        subjectIdOrKey: z.string(),
        entitlementIdOrFeatureKey: z.string(),
        body: EntitlementCreateInputsSchema,
      }),
    )
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue: t.procedure
    .input(
      z.object({
        subjectIdOrKey: z.string(),
        entitlementIdOrFeatureKey: z.string(),
        time: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    )
    .output(EntitlementValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId: t.procedure
    .input(z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() }))
    .output(EntitlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId: t.procedure
    .input(z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistory: t.procedure
    .input(
      z.object({
        subjectIdOrKey: z.string(),
        entitlementId: z.string(),
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        windowSize: WindowSizeSchema,
        windowTimeZone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(WindowedBalanceHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdReset: t.procedure
    .input(
      z.object({
        subjectIdOrKey: z.string(),
        entitlementId: z.string(),
        effectiveAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
            examples: ['2023-01-01T01:01:01.001Z'],
          })
          .exactOptional(),
        retainAnchor: z
          .boolean()
          .meta({
            description:
              'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
          })
          .exactOptional(),
        preserveOverage: z
          .boolean()
          .meta({
            description:
              "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
          })
          .exactOptional(),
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
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionExpandedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        customizations: z
          .array(SubscriptionEditOperationSchema)
          .max(100)
          .meta({
            description:
              'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
          }),
        timing: SubscriptionTimingSchema.meta({
          description:
            'Whether the billing period should be restarted.Timing configuration to allow for the changes to take effect at different times.',
        }).exactOptional(),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionIdAddons: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(z.array(SubscriptionAddonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdAddons: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        name: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          }),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
          .exactOptional(),
        metadata: MetadataSchema.nullable()
          .meta({ description: 'Additional metadata for the resource.' })
          .exactOptional(),
        quantity: z
          .int()
          .min(0)
          .meta({
            description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
            examples: [1],
          }),
        timing: SubscriptionTimingSchema.meta({
          description:
            'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
        }),
        addon: z
          .object({
            id: z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'The ID of the add-on.',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          })
          .meta({ description: 'The add-on to create.' }),
      }),
    )
    .output(SubscriptionAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        subscriptionAddonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(SubscriptionAddonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        subscriptionAddonId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        name: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: 'Human-readable name for the resource. Between 1 and 256 characters.',
          })
          .exactOptional(),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'Optional description of the resource. Maximum 1024 characters.' })
          .exactOptional(),
        metadata: MetadataSchema.nullable()
          .meta({ description: 'Additional metadata for the resource.' })
          .exactOptional(),
        quantity: z
          .int()
          .min(0)
          .meta({
            description: 'The quantity of the add-on. Always 1 for single instance add-ons.',
            examples: [1],
          })
          .exactOptional(),
        timing: SubscriptionTimingSchema.meta({
          description:
            'The timing of the operation. After the create or update, a new entry will be created in the timeline.',
        }).exactOptional(),
      }),
    )
    .output(SubscriptionAddonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        timing: SubscriptionTimingSchema.meta({
          description: 'If not provided the subscription is canceled immediately.',
        }).exactOptional(),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdChange: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        body: SubscriptionChangeSchema,
      }),
    )
    .output(SubscriptionChangeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdMigrate: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        timing: SubscriptionTimingSchema.default('immediate')
          .meta({
            description:
              'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
          })
          .exactOptional(),
        targetVersion: z
          .int()
          .min(1)
          .meta({
            description:
              'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
          })
          .exactOptional(),
        startingPhase: z
          .string()
          .min(1)
          .meta({
            description:
              'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
          })
          .exactOptional(),
        billingAnchor: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
            examples: ['2023-01-01T01:01:01.001Z'],
          })
          .exactOptional(),
      }),
    )
    .output(SubscriptionChangeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdRestore: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdUnscheduleCancelation: t.procedure
    .input(
      z.object({
        subscriptionId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlements: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        includeDeleted: z.boolean().default(false).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: EntitlementOrderBySchema.exactOptional(),
      }),
    )
    .output(EntitlementV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlements: t.procedure
    .input(
      z.object({ customerIdOrKey: ULIDOrExternalKeySchema, body: EntitlementV2CreateInputsSchema }),
    )
    .output(EntitlementV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    )
    .output(EntitlementV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        includeDeleted: z.boolean().default(false).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: GrantOrderBySchema.exactOptional(),
      }),
    )
    .output(GrantV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        amount: z
          .number()
          .min(0)
          .meta({
            description: 'The amount to grant. Should be a positive number.',
            examples: [100],
          }),
        priority: z
          .int()
          .min(1)
          .max(255)
          .meta({
            description:
              'The priority of the grant. Grants with higher priority are applied first.\nPriority is a positive decimal numbers. With lower numbers indicating higher importance.\nFor example, a priority of 1 is more urgent than a priority of 2.\nWhen there are several grants available for the same subject, the system selects the grant with the highest priority.\nIn cases where grants share the same priority level, the grant closest to its expiration will be used first.\nIn the case of two grants have identical priorities and expiration dates, the system will use the grant that was created first.',
            examples: [1],
          })
          .exactOptional(),
        effectiveAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Effective date for grants and anchor for recurring grants. Provided value will be ceiled to metering windowSize (minute).',
            examples: ['2023-01-01T01:01:01.001Z'],
          }),
        minRolloverAmount: z
          .number()
          .default(0)
          .meta({
            description:
              'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
            examples: [100],
          })
          .exactOptional(),
        metadata: MetadataSchema.meta({
          description: 'The grant metadata.',
          examples: [{ stripePaymentId: 'pi_4OrAkhLvyihio9p51h9iiFnB' }],
        }).exactOptional(),
        recurrence: RecurringPeriodCreateInputSchema.meta({
          description: 'The subject of the grant.',
        }).exactOptional(),
        maxRolloverAmount: z
          .number()
          .meta({
            description:
              'Grants are rolled over at reset, after which they can have a different balance compared to what they had before the reset. The default value equals grant amount.\nBalance after the reset is calculated as: Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))',
            examples: [100],
          })
          .exactOptional(),
        expiration: ExpirationPeriodSchema.meta({
          description:
            'The grant expiration definition. If no expiration is provided, the grant can be active indefinitely.',
        }).exactOptional(),
        annotations: AnnotationsSchema.meta({
          description: 'Grant annotations',
          examples: [{ internal_reference: 'internal_reference' }],
        }).exactOptional(),
      }),
    )
    .output(EntitlementGrantV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistory: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
        windowSize: WindowSizeSchema,
        windowTimeZone: z.string().default('UTC').exactOptional(),
      }),
    )
    .output(WindowedBalanceHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride: t.procedure
    .input(
      z.object({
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
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        effectiveAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which the reset takes effect, defaults to now. The reset cannot be in the future. The provided value is truncated to the minute due to how historical meter data is stored.',
            examples: ['2023-01-01T01:01:01.001Z'],
          })
          .exactOptional(),
        retainAnchor: z
          .boolean()
          .meta({
            description:
              'Determines whether the usage period anchor is retained or reset to the effectiveAt time.\n- If true, the usage period anchor is retained.\n- If false, the usage period anchor is reset to the effectiveAt time.',
          })
          .exactOptional(),
        preserveOverage: z
          .boolean()
          .meta({
            description:
              "Determines whether the overage is preserved or forgiven, overriding the entitlement's default behavior.\n- If true, the overage is preserved.\n- If false, the overage is forgiven.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue: t.procedure
    .input(
      z.object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: z
          .string()
          .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .min(1)
          .max(64),
        time: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
          .exactOptional(),
      }),
    )
    .output(EntitlementValueV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Entitlements: t.procedure
    .input(
      z.object({
        feature: z.array(z.string()).exactOptional(),
        customerKeys: z.array(z.string()).exactOptional(),
        customerIds: z.array(z.string()).exactOptional(),
        entitlementType: z.array(EntitlementTypeSchema).exactOptional(),
        excludeInactive: z.boolean().default(false).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: EntitlementOrderBySchema.exactOptional(),
      }),
    )
    .output(EntitlementV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EntitlementsEntitlementId: t.procedure
    .input(
      z.object({
        entitlementId: z
          .string()
          .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
          .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      }),
    )
    .output(EntitlementV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Events: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        clientId: z.string().min(1).max(36).exactOptional(),
      }),
    )
    .output(IngestedEventCursorPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Grants: t.procedure
    .input(
      z.object({
        feature: z.array(z.string()).exactOptional(),
        customer: z.array(ULIDOrExternalKeySchema).exactOptional(),
        includeDeleted: z.boolean().default(false).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        order: SortOrderSchema.default('ASC').exactOptional(),
        orderBy: GrantOrderBySchema.exactOptional(),
      }),
    )
    .output(GrantV2PaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
