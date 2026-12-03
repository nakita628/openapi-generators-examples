import { os } from '@orpc/server'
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
  CustomerAppDataPaginatedResponseSchema,
  CustomerAppDataSchema,
  CustomerCreateSchema,
  CustomerExpandSchema,
  CustomerOrderBySchema,
  CustomerPaginatedResponseSchema,
  CustomerSchema,
  CustomerSubscriptionOrderBySchema,
  CustomerUsageAttributionSchema,
  EntitlementGrantSchema,
  EntitlementGrantV2Schema,
  EntitlementOrderBySchema,
  EntitlementSchema,
  EntitlementTypeSchema,
  EntitlementV2PaginatedResponseSchema,
  EntitlementV2Schema,
  EntitlementValueSchema,
  EntitlementValueV2Schema,
  ExpirationPeriodSchema,
  FeatureCreateInputsSchema,
  FeatureOrderBySchema,
  FeatureSchema,
  FilterIDExactSchema,
  FilterStringSchema,
  FilterTimeSchema,
  GrantOrderBySchema,
  GrantPaginatedResponseSchema,
  GrantV2PaginatedResponseSchema,
  IngestEventsBodySchema,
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

export const getApiV1Addons = os
  .route({
    method: 'GET',
    path: '/api/v1/addons',
    tags: ['Product Catalog'],
    summary: 'List add-ons',
    description: 'List all add-ons.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      includeDeleted: z.stringbool().default(false).exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          ),
        )
        .exactOptional(),
      key: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
              .min(1)
              .max(64)
              .meta({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
          ),
        )
        .exactOptional(),
      keyVersion: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          ),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AddonStatusSchema),
        )
        .exactOptional(),
      currency: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CurrencyCodeSchema),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: AddonOrderBySchema.exactOptional(),
    }),
  )
  .output(AddonPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Addons = os
  .route({
    method: 'POST',
    path: '/api/v1/addons',
    tags: ['Product Catalog'],
    summary: 'Create an add-on',
    description: 'Create a new add-on.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(AddonCreateSchema)
  .output(AddonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AddonsAddonId = os
  .route({
    method: 'GET',
    path: '/api/v1/addons/{addonId}',
    tags: ['Product Catalog'],
    summary: 'Get add-on',
    description:
      'Get add-on by id or key. The latest published version is returned if latter is used.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      addonId: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
      includeLatest: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(AddonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AddonsAddonId = os
  .route({
    method: 'PUT',
    path: '/api/v1/addons/{addonId}',
    tags: ['Product Catalog'],
    summary: 'Update add-on',
    description: 'Update add-on by id.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AddonsAddonId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/addons/{addonId}',
    tags: ['Product Catalog'],
    summary: 'Delete add-on',
    description: 'Soft delete add-on by id.\n\nOnce a add-on is deleted it cannot be undeleted.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      addonId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AddonsAddonIdArchive = os
  .route({
    method: 'POST',
    path: '/api/v1/addons/{addonId}/archive',
    tags: ['Product Catalog'],
    summary: 'Archive add-on version',
    description: 'Archive a add-on version.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      addonId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(AddonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AddonsAddonIdPublish = os
  .route({
    method: 'POST',
    path: '/api/v1/addons/{addonId}/publish',
    tags: ['Product Catalog'],
    summary: 'Publish add-on',
    description: 'Publish a add-on version.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      addonId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(AddonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Apps = os
  .route({
    method: 'GET',
    path: '/api/v1/apps',
    tags: ['Apps'],
    summary: 'List apps',
    description: 'List apps.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(AppPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppsCustomInvoicingInvoiceIdDraftSynchronized = os
  .route({
    method: 'POST',
    path: '/api/v1/apps/custom-invoicing/{invoiceId}/draft/synchronized',
    tags: ['App: Custom Invoicing'],
    summary: 'Submit draft synchronization results',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronized = os
  .route({
    method: 'POST',
    path: '/api/v1/apps/custom-invoicing/{invoiceId}/issuing/synchronized',
    tags: ['App: Custom Invoicing'],
    summary: 'Submit issuing synchronization results',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppsCustomInvoicingInvoiceIdPaymentStatus = os
  .route({
    method: 'POST',
    path: '/api/v1/apps/custom-invoicing/{invoiceId}/payment/status',
    tags: ['App: Custom Invoicing'],
    summary: 'Update payment status',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppsId = os
  .route({
    method: 'GET',
    path: '/api/v1/apps/{id}',
    tags: ['Apps'],
    summary: 'Get app',
    description: 'Get the app.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(AppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/apps/{id}',
    tags: ['Apps'],
    summary: 'Update app',
    description: 'Update an app.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(AppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AppsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/apps/{id}',
    tags: ['Apps'],
    summary: 'Uninstall app',
    description: 'Uninstall an app.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AppsIdStripeApiKey = os
  .route({
    method: 'PUT',
    path: '/api/v1/apps/{id}/stripe/api-key',
    tags: ['App: Stripe'],
    summary: 'Update Stripe API key',
    description:
      'Update the Stripe API key.\n\n⚠️ __Deprecated__: Use [`PUT /api/v1/apps/{id}`](#tag/apps/put/api/v1/apps/{id}) instead.',
    deprecated: true,
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      secretAPIKey: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AppsIdStripeWebhook = os
  .route({
    method: 'POST',
    path: '/api/v1/apps/{id}/stripe/webhook',
    tags: ['App: Stripe'],
    summary: 'Stripe webhook',
    description: 'Handle stripe webhooks for apps.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillingCustomers = os
  .route({
    method: 'GET',
    path: '/api/v1/billing/customers',
    tags: ['Billing'],
    summary: 'List customer overrides',
    description:
      'List customer overrides using the specified filters.\n\nThe response will include the customer override values and the merged billing profile values.\n\nIf the includeAllCustomers is set to true, the list contains all customers. This mode is\nuseful for getting the current effective billing workflow settings for all users regardless\nif they have customer orverrides or not.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      billingProfile: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          ),
        )
        .exactOptional(),
      customersWithoutPinnedProfile: z.stringbool().exactOptional(),
      includeAllCustomers: z.stringbool().default(true).exactOptional(),
      customerId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          ),
        )
        .exactOptional(),
      customerName: z.string().exactOptional(),
      customerKey: z.string().exactOptional(),
      customerPrimaryEmail: z.string().exactOptional(),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BillingProfileCustomerOverrideExpandSchema),
        )
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: BillingProfileCustomerOverrideOrderBySchema.exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillingCustomersCustomerId = os
  .route({
    method: 'GET',
    path: '/api/v1/billing/customers/{customerId}',
    tags: ['Billing'],
    summary: 'Get a customer override',
    description:
      "Get a customer override by customer id.\n\nThe response will include the customer override values and the merged billing profile values.\n\nIf the customer override is not found, the default billing profile's values are returned. This behavior\nallows for getting a merged profile regardless of the customer override existence.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      customerId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BillingProfileCustomerOverrideExpandSchema),
        )
        .exactOptional(),
    }),
  )
  .output(BillingProfileCustomerOverrideWithDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BillingCustomersCustomerId = os
  .route({
    method: 'PUT',
    path: '/api/v1/billing/customers/{customerId}',
    tags: ['Billing'],
    summary: 'Create a new or update a customer override',
    description:
      'The customer override can be used to pin a given customer to a billing profile\ndifferent from the default one.\n\nThis can be used to test the effect of different billing profiles before making them\nthe default ones or have different workflow settings for example for enterprise customers.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BillingCustomersCustomerId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/billing/customers/{customerId}',
    tags: ['Billing'],
    summary: 'Delete a customer override',
    description:
      "Delete a customer override by customer id.\n\nThis will remove the customer override and the customer will be subject to the default\nbilling profile's settings again.",
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      customerId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BillingCustomersCustomerIdInvoicesPendingLines = os
  .route({
    method: 'POST',
    path: '/api/v1/billing/customers/{customerId}/invoices/pending-lines',
    tags: ['Billing'],
    summary: 'Create pending line items',
    description:
      "Create a new pending line item (charge).\n\nThis call is used to create a new pending line item for the customer if required a new\ngathering invoice will be created.\n\nA new invoice will be created if:\n- there is no invoice in gathering state\n- the currency of the line item doesn't match the currency of any invoices in gathering state",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BillingCustomersCustomerIdInvoicesSimulate = os
  .route({
    method: 'POST',
    path: '/api/v1/billing/customers/{customerId}/invoices/simulate',
    tags: ['Billing'],
    summary: 'Simulate an invoice for a customer',
    description:
      'Simulate an invoice for a customer.\n\nThis call will simulate an invoice for a customer based on the pending line items.\n\nThe call will return the total amount of the invoice and the line items that will be included in the invoice.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillingInvoices = os
  .route({
    method: 'GET',
    path: '/api/v1/billing/invoices',
    tags: ['Billing'],
    summary: 'List invoices',
    description:
      'List invoices based on the specified filters.\n\nThe expand option can be used to include additional information (besides the invoice header and totals)\nin the response. For example by adding the expand=lines option the invoice lines will be included in the response.\n\nGathering invoices will always show the current usage calculated on the fly.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InvoiceStatusSchema),
        )
        .exactOptional(),
      extendedStatuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InvoiceExpandSchema),
        )
        .exactOptional(),
      customers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          ),
        )
        .exactOptional(),
      includeDeleted: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: InvoiceOrderBySchema.exactOptional(),
    }),
  )
  .output(InvoicePaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BillingInvoicesInvoice = os
  .route({
    method: 'POST',
    path: '/api/v1/billing/invoices/invoice',
    tags: ['Billing'],
    summary: 'Invoice a customer based on the pending line items',
    description:
      "Create a new invoice from the pending line items.\n\nThis should be only called if for some reason we need to invoice a customer outside of the normal billing cycle.\n\nWhen creating an invoice, the pending line items will be marked as invoiced and the invoice will be created with the total amount of the pending items.\n\nNew pending line items will be created for the period between now() and the next billing cycle's begining date for any metered item.\n\nThe call can return multiple invoices if the pending line items are in different currencies.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(InvoicePendingLinesActionInputSchema)
  .output(z.array(InvoiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillingInvoicesInvoiceId = os
  .route({
    method: 'GET',
    path: '/api/v1/billing/invoices/{invoiceId}',
    tags: ['Billing'],
    summary: 'Get an invoice',
    description:
      'Get an invoice by ID.\n\nGathering invoices will always show the current usage calculated on the fly.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      invoiceId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InvoiceExpandSchema),
        )
        .default(['lines'])
        .exactOptional(),
      includeDeletedLines: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BillingInvoicesInvoiceId = os
  .route({
    method: 'PUT',
    path: '/api/v1/billing/invoices/{invoiceId}',
    tags: ['Billing'],
    summary: 'Update an invoice',
    description: 'Update an invoice\n\nOnly invoices in draft or earlier status can be updated.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BillingInvoicesInvoiceId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/billing/invoices/{invoiceId}',
    tags: ['Billing'],
    summary: 'Delete an invoice',
    description:
      'Delete an invoice\n\nOnly invoices that are in the draft (or earlier) status can be deleted.\n\nInvoices that are post finalization can only be voided.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      invoiceId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BillingInvoicesInvoiceIdAdvance = os
  .route({
    method: 'POST',
    path: '/api/v1/billing/invoices/{invoiceId}/advance',
    tags: ['Billing'],
    summary: "Advance the invoice's state to the next status",
    description:
      'Advance the invoice\'s state to the next status.\n\nThe call doesn\'t "approve the invoice", it only advances the invoice to the next status if the transition would be automatic.\n\nThe action can be called when the invoice\'s statusDetails\' actions field contain the "advance" action.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      invoiceId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BillingInvoicesInvoiceIdApprove = os
  .route({
    method: 'POST',
    path: '/api/v1/billing/invoices/{invoiceId}/approve',
    tags: ['Billing'],
    summary: 'Send the invoice to the customer',
    description:
      'Approve an invoice and start executing the payment workflow.\n\nThis call instantly sends the invoice to the customer using the configured billing profile app.\n\nThis call is valid in two invoice statuses:\n- `draft`: the invoice will be sent to the customer, the invluce state becomes issued\n- `manual_approval_needed`: the invoice will be sent to the customer, the invoice state becomes issued',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      invoiceId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BillingInvoicesInvoiceIdRetry = os
  .route({
    method: 'POST',
    path: '/api/v1/billing/invoices/{invoiceId}/retry',
    tags: ['Billing'],
    summary: 'Retry advancing the invoice after a failed attempt.',
    description:
      'Retry advancing the invoice after a failed attempt.\n\nThe action can be called when the invoice\'s statusDetails\' actions field contain the "retry" action.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      invoiceId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BillingInvoicesInvoiceIdSnapshotQuantities = os
  .route({
    method: 'POST',
    path: '/api/v1/billing/invoices/{invoiceId}/snapshot-quantities',
    tags: ['Billing'],
    summary: 'Snapshot quantities for usage based line items',
    description:
      'Snapshot quantities for usage based line items.\n\nThis call will snapshot the quantities for all usage based line items in the invoice.\n\nThis call is only valid in `draft.waiting_for_collection` status, where the collection period\ncan be skipped using this action.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      invoiceId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BillingInvoicesInvoiceIdTaxesRecalculate = os
  .route({
    method: 'POST',
    path: '/api/v1/billing/invoices/{invoiceId}/taxes/recalculate',
    tags: ['Billing'],
    summary: "Recalculate an invoice's tax amounts",
    description:
      "Recalculate an invoice's tax amounts (using the app set in the customer's billing profile)\n\nNote: charges might apply, depending on the tax provider.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      invoiceId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BillingInvoicesInvoiceIdVoid = os
  .route({
    method: 'POST',
    path: '/api/v1/billing/invoices/{invoiceId}/void',
    tags: ['Billing'],
    summary: 'Void an invoice',
    description:
      'Void an invoice\n\nOnly invoices that have been alread issued can be voided.\n\nVoiding an invoice will mark it as voided, the user can specify how to handle the voided line items.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillingProfiles = os
  .route({
    method: 'GET',
    path: '/api/v1/billing/profiles',
    tags: ['Billing'],
    summary: 'List billing profiles',
    description:
      'List all billing profiles matching the specified filters.\n\nThe expand option can be used to include additional information (besides the billing profile)\nin the response. For example by adding the expand=apps option the apps used by the billing profile\nwill be included in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      includeArchived: z.stringbool().default(false).exactOptional(),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BillingProfileExpandSchema),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: BillingProfileOrderBySchema.exactOptional(),
    }),
  )
  .output(BillingProfilePaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BillingProfiles = os
  .route({
    method: 'POST',
    path: '/api/v1/billing/profiles',
    tags: ['Billing'],
    summary: 'Create a new billing profile',
    description:
      "Create a new billing profile\n\nBilling profiles are representations of a customer's billing information. Customer overrides\ncan be applied to a billing profile to customize the billing behavior for a specific customer.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(BillingProfileCreateSchema)
  .output(BillingProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillingProfilesId = os
  .route({
    method: 'GET',
    path: '/api/v1/billing/profiles/{id}',
    tags: ['Billing'],
    summary: 'Get a billing profile',
    description:
      'Get a billing profile by id.\n\nThe expand option can be used to include additional information (besides the billing profile)\nin the response. For example by adding the expand=apps option the apps used by the billing profile\nwill be included in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BillingProfileExpandSchema),
        )
        .exactOptional(),
    }),
  )
  .output(BillingProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1BillingProfilesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/billing/profiles/{id}',
    tags: ['Billing'],
    summary: 'Update a billing profile',
    description:
      'Update a billing profile by id.\n\nThe apps field cannot be updated directly, if an app change is desired a new\nprofile should be created.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1BillingProfilesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/billing/profiles/{id}',
    tags: ['Billing'],
    summary: 'Delete a billing profile',
    description:
      'Delete a billing profile by id.\n\nOnly such billing profiles can be deleted that are:\n- not the default one\n- not pinned to any customer using customer overrides\n- only have finalized invoices',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Customers = os
  .route({
    method: 'GET',
    path: '/api/v1/customers',
    tags: ['Customers'],
    summary: 'List customers',
    description: 'List customers.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: CustomerOrderBySchema.exactOptional(),
      includeDeleted: z.stringbool().default(false).exactOptional(),
      key: z.string().exactOptional(),
      name: z.string().exactOptional(),
      primaryEmail: z.string().exactOptional(),
      subject: z.string().exactOptional(),
      planKey: z.string().exactOptional(),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CustomerExpandSchema),
        )
        .exactOptional(),
    }),
  )
  .output(CustomerPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Customers = os
  .route({
    method: 'POST',
    path: '/api/v1/customers',
    tags: ['Customers'],
    summary: 'Create customer',
    description: 'Create a new customer.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(CustomerCreateSchema)
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomersCustomerIdOrKey = os
  .route({
    method: 'GET',
    path: '/api/v1/customers/{customerIdOrKey}',
    tags: ['Customers'],
    summary: 'Get customer',
    description: 'Get a customer by ID or key.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CustomerExpandSchema),
        )
        .exactOptional(),
    }),
  )
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomersCustomerIdOrKey = os
  .route({
    method: 'PUT',
    path: '/api/v1/customers/{customerIdOrKey}',
    tags: ['Customers'],
    summary: 'Update customer',
    description: 'Update a customer by ID.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CustomersCustomerIdOrKey = os
  .route({
    method: 'DELETE',
    path: '/api/v1/customers/{customerIdOrKey}',
    tags: ['Customers'],
    summary: 'Delete customer',
    description: 'Delete a customer by ID.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(z.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomersCustomerIdOrKeyAccess = os
  .route({
    method: 'GET',
    path: '/api/v1/customers/{customerIdOrKey}/access',
    tags: ['Entitlements', 'Customers'],
    summary: 'Get customer access',
    description: 'Get the overall access of a customer.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
  .output(CustomerAccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomersCustomerIdOrKeyApps = os
  .route({
    method: 'GET',
    path: '/api/v1/customers/{customerIdOrKey}/apps',
    tags: ['Customers', 'Apps'],
    summary: 'List customer app data',
    description: 'List customers app data.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      type: AppTypeSchema.exactOptional(),
    }),
  )
  .output(CustomerAppDataPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomersCustomerIdOrKeyApps = os
  .route({
    method: 'PUT',
    path: '/api/v1/customers/{customerIdOrKey}/apps',
    tags: ['Customers', 'Apps'],
    summary: 'Upsert customer app data',
    description: 'Upsert customer app data.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
  .output(z.array(CustomerAppDataSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CustomersCustomerIdOrKeyAppsAppId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/customers/{customerIdOrKey}/apps/{appId}',
    tags: ['Customers', 'Apps'],
    summary: 'Delete customer app data',
    description: 'Delete customer app data.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      appId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValue = os
  .route({
    method: 'GET',
    path: '/api/v1/customers/{customerIdOrKey}/entitlements/{featureKey}/value',
    tags: ['Entitlements', 'Customers'],
    summary: 'Get customer entitlement value',
    description:
      'Checks customer access to a given feature (by key). All entitlement types share the hasAccess property in their value response, but multiple other properties are returned based on the entitlement type.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomersCustomerIdOrKeyStripe = os
  .route({
    method: 'GET',
    path: '/api/v1/customers/{customerIdOrKey}/stripe',
    tags: ['Customers', 'Apps'],
    summary: 'Get customer stripe app data',
    description:
      'Get stripe app data for a customer.\nOnly returns data if the customer billing profile is linked to a stripe app.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
  .output(StripeCustomerAppDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1CustomersCustomerIdOrKeyStripe = os
  .route({
    method: 'PUT',
    path: '/api/v1/customers/{customerIdOrKey}/stripe',
    tags: ['Customers', 'Apps'],
    summary: 'Upsert customer stripe app data',
    description:
      'Upsert stripe app data for a customer.\nOnly updates data if the customer billing profile is linked to a stripe app.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CustomersCustomerIdOrKeyStripePortal = os
  .route({
    method: 'POST',
    path: '/api/v1/customers/{customerIdOrKey}/stripe/portal',
    tags: ['Customers', 'Apps'],
    summary: 'Create Stripe customer portal session',
    description:
      'Create Stripe customer portal session.\nOnly returns URL if the customer billing profile is linked to a stripe app and customer.\n\nUseful to redirect the customer to the Stripe customer portal to manage their payment methods,\nchange their billing address and access their invoice history.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomersCustomerIdOrKeySubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/customers/{customerIdOrKey}/subscriptions',
    tags: ['Customers'],
    summary: 'List customer subscriptions',
    description: 'Lists all subscriptions for a customer.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SubscriptionStatusSchema),
        )
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: CustomerSubscriptionOrderBySchema.exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(SubscriptionPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DebugMetrics = os
  .route({
    method: 'GET',
    path: '/api/v1/debug/metrics',
    tags: ['Debug'],
    summary: 'Get event metrics',
    description:
      'Returns debug metrics (in OpenMetrics format) like the number of ingested events since mindnight UTC.\n\nThe OpenMetrics Counter(s) reset every day at midnight UTC.',
    successDescription: 'The request has succeeded.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Entitlements = os
  .route({
    method: 'GET',
    path: '/api/v1/entitlements',
    tags: ['Entitlements'],
    summary: 'List all entitlements',
    description:
      'List all entitlements for all the subjects and features. This endpoint is intended for administrative purposes only.\nTo fetch the entitlements of a specific subject please use the /api/v1/subjects/{subjectKeyOrID}/entitlements endpoint.\nIf page is provided that takes precedence and the paginated response is returned.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/entitlements`](#tag/entitlements/get/api/v2/entitlements) instead.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feature: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      subject: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      entitlementType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EntitlementTypeSchema),
        )
        .exactOptional(),
      excludeInactive: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: EntitlementOrderBySchema.exactOptional(),
    }),
  )
  .output(ListEntitlementsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EntitlementsEntitlementId = os
  .route({
    method: 'GET',
    path: '/api/v1/entitlements/{entitlementId}',
    tags: ['Entitlements'],
    summary: 'Get entitlement by ID',
    description:
      'Get entitlement by ID.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/entitlements/{entitlementId}`](#tag/entitlements/get/api/v2/entitlements/{entitlementId}) instead.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      entitlementId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(EntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Events = os
  .route({
    method: 'GET',
    path: '/api/v1/events',
    tags: ['Events'],
    summary: 'List ingested events',
    description:
      'List ingested events within a time range.\n\nIf the from query param is not provided it defaults to last 72 hours.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      clientId: z.string().min(1).max(36).exactOptional(),
      ingestedAtFrom: z.iso.datetime({ offset: true }).exactOptional(),
      ingestedAtTo: z.iso.datetime({ offset: true }).exactOptional(),
      id: z.string().exactOptional(),
      subject: z.string().exactOptional(),
      customerId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          ),
        )
        .exactOptional(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(z.array(IngestedEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Events = os
  .route({
    method: 'POST',
    path: '/api/v1/events',
    tags: ['Events'],
    summary: 'Ingest events',
    description: 'Ingests an event or batch of events following the CloudEvents specification.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(IngestEventsBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Features = os
  .route({
    method: 'GET',
    path: '/api/v1/features',
    tags: ['Product Catalog'],
    summary: 'List features',
    description: 'List features.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      meterSlug: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      includeArchived: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: FeatureOrderBySchema.exactOptional(),
    }),
  )
  .output(ListFeaturesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Features = os
  .route({
    method: 'POST',
    path: '/api/v1/features',
    tags: ['Product Catalog'],
    summary: 'Create feature',
    description:
      "Features are either metered or static. A feature is metered if meterSlug is provided at creation.\nFor metered features you can pass additional filters that will be applied when calculating feature usage, based on the meter's groupBy fields.\nMeters with SUM, COUNT, UNIQUE_COUNT and LATEST aggregations are supported for features.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(FeatureCreateInputsSchema)
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FeaturesFeatureId = os
  .route({
    method: 'GET',
    path: '/api/v1/features/{featureId}',
    tags: ['Product Catalog'],
    summary: 'Get feature',
    description: 'Get a feature by ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ featureId: z.string() }))
  .output(FeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1FeaturesFeatureId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/features/{featureId}',
    tags: ['Product Catalog'],
    summary: 'Delete feature',
    description:
      'Archive a feature by ID.\n\nOnce a feature is archived it cannot be unarchived. If a feature is archived, new entitlements cannot be created for it, but archiving the feature does not affect existing entitlements.\nThis means, if you want to create a new feature with the same key, and then create entitlements for it, the previous entitlements have to be deleted first on a per subject basis.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(z.object({ featureId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Grants = os
  .route({
    method: 'GET',
    path: '/api/v1/grants',
    tags: ['Entitlements'],
    summary: 'List grants',
    description:
      'List all grants for all the subjects and entitlements. This endpoint is intended for administrative purposes only.\nTo fetch the grants of a specific entitlement please use the /api/v1/subjects/{subjectKeyOrID}/entitlements/{entitlementOrFeatureID}/grants endpoint.\nIf page is provided that takes precedence and the paginated response is returned.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/grants`](#tag/entitlements/get/api/v2/grants) instead.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feature: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      subject: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      includeDeleted: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: GrantOrderBySchema.exactOptional(),
    }),
  )
  .output(z.union([z.array(EntitlementGrantSchema), GrantPaginatedResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1GrantsGrantId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/grants/{grantId}',
    tags: ['Entitlements'],
    summary: 'Void grant',
    description:
      "Voiding a grant means it is no longer valid, it doesn't take part in further balance calculations. Voiding a grant does not retroactively take effect, meaning any usage that has already been attributed to the grant will remain, but future usage cannot be burnt down from the grant.\nFor example, if you have a single grant for your metered entitlement with an initial amount of 100, and so far 60 usage has been metered, the grant (and the entitlement itself) would have a balance of 40. If you then void that grant, balance becomes 0, but the 60 previous usage will not be affected.",
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      grantId: z.string(),
      at: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-01-01T01:01:01.001Z'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InfoCurrencies = os
  .route({
    method: 'GET',
    path: '/api/v1/info/currencies',
    tags: ['Lookup Information'],
    summary: 'List supported currencies',
    description: 'List all supported currencies.',
    successDescription: 'The request has succeeded.',
  })
  .output(z.array(CurrencySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InfoProgressId = os
  .route({
    method: 'GET',
    path: '/api/v1/info/progress/{id}',
    tags: ['Lookup Information'],
    summary: 'Get progress',
    description: 'Get progress',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(ProgressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MarketplaceListings = os
  .route({
    method: 'GET',
    path: '/api/v1/marketplace/listings',
    tags: ['Apps'],
    summary: 'List available apps',
    description: 'List available apps of the app marketplace.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(MarketplaceListingPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MarketplaceListingsType = os
  .route({
    method: 'GET',
    path: '/api/v1/marketplace/listings/{type}',
    tags: ['Apps'],
    summary: 'Get app details by type',
    description: 'Get a marketplace listing by type.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ type: AppTypeSchema }))
  .output(MarketplaceListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MarketplaceListingsTypeInstall = os
  .route({
    method: 'POST',
    path: '/api/v1/marketplace/listings/{type}/install',
    tags: ['Apps'],
    summary: 'Install app',
    description: 'Install an app from the marketplace.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MarketplaceListingsTypeInstallApikey = os
  .route({
    method: 'POST',
    path: '/api/v1/marketplace/listings/{type}/install/apikey',
    tags: ['Apps'],
    summary: 'Install app via API key',
    description: 'Install an marketplace app via API Key.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MarketplaceListingsTypeInstallOauth2 = os
  .route({
    method: 'GET',
    path: '/api/v1/marketplace/listings/{type}/install/oauth2',
    tags: ['Apps'],
    summary: 'Get OAuth2 install URL',
    description: 'Install an app via OAuth.\nReturns a URL to start the OAuth 2.0 flow.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ type: AppTypeSchema }))
  .output(ClientAppStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MarketplaceListingsTypeInstallOauth2Authorize = os
  .route({
    method: 'GET',
    path: '/api/v1/marketplace/listings/{type}/install/oauth2/authorize',
    tags: ['Apps'],
    summary: 'Install app via OAuth2',
    description:
      'Authorize OAuth2 code.\nVerifies the OAuth code and exchanges it for a token and refresh token',
  })
  .input(
    z.object({
      type: AppTypeSchema,
      state: z.string().exactOptional(),
      code: z.string().exactOptional(),
      error: OAuth2AuthorizationCodeGrantErrorTypeSchema.exactOptional(),
      error_description: z.string().exactOptional(),
      error_uri: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Meters = os
  .route({
    method: 'GET',
    path: '/api/v1/meters',
    tags: ['Meters'],
    summary: 'List meters',
    description: 'List meters.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: MeterOrderBySchema.exactOptional(),
      includeDeleted: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(MeterSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Meters = os
  .route({
    method: 'POST',
    path: '/api/v1/meters',
    tags: ['Meters'],
    summary: 'Create meter',
    description: 'Create a meter.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(MeterCreateSchema)
  .output(MeterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetersMeterIdOrSlug = os
  .route({
    method: 'GET',
    path: '/api/v1/meters/{meterIdOrSlug}',
    tags: ['Meters'],
    summary: 'Get meter',
    description: 'Get a meter by ID or slug.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MetersMeterIdOrSlug = os
  .route({
    method: 'PUT',
    path: '/api/v1/meters/{meterIdOrSlug}',
    tags: ['Meters'],
    summary: 'Update meter',
    description: 'Update a meter.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MetersMeterIdOrSlug = os
  .route({
    method: 'DELETE',
    path: '/api/v1/meters/{meterIdOrSlug}',
    tags: ['Meters'],
    summary: 'Delete meter',
    description: 'Delete a meter.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      meterIdOrSlug: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValues = os
  .route({
    method: 'GET',
    path: '/api/v1/meters/{meterIdOrSlug}/group-by/{groupByKey}/values',
    tags: ['Meters'],
    summary: 'List meter group by values',
    description: 'List meter group by values.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetersMeterIdOrSlugQuery = os
  .route({
    method: 'GET',
    path: '/api/v1/meters/{meterIdOrSlug}/query',
    tags: ['Meters'],
    summary: 'Query meter',
    description: 'Query meter for usage.',
    successDescription: 'The request has succeeded.',
  })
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
      subject: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      filterCustomerId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(100),
        )
        .exactOptional(),
      filterGroupBy: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(z.string(), z.string()),
        )
        .exactOptional(),
      advancedMeterGroupByFilters: z.record(z.string(), FilterStringSchema).exactOptional(),
      groupBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(MeterQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MetersMeterIdOrSlugQuery = os
  .route({
    method: 'POST',
    path: '/api/v1/meters/{meterIdOrSlug}/query',
    tags: ['Meters'],
    summary: 'Query meter',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MetersMeterIdOrSlugSubjects = os
  .route({
    method: 'GET',
    path: '/api/v1/meters/{meterIdOrSlug}/subjects',
    tags: ['Meters'],
    summary: 'List meter subjects',
    description: 'List subjects for a meter.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationChannels = os
  .route({
    method: 'GET',
    path: '/api/v1/notification/channels',
    tags: ['Notifications'],
    summary: 'List notification channels',
    description: 'List all notification channels.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      includeDeleted: z.stringbool().default(false).exactOptional(),
      includeDisabled: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: NotificationChannelOrderBySchema.exactOptional(),
    }),
  )
  .output(NotificationChannelPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationChannels = os
  .route({
    method: 'POST',
    path: '/api/v1/notification/channels',
    tags: ['Notifications'],
    summary: 'Create a notification channel',
    description: 'Create a new notification channel.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(NotificationChannelCreateRequestSchema)
  .output(NotificationChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/api/v1/notification/channels/{channelId}',
    tags: ['Notifications'],
    summary: 'Get notification channel',
    description: 'Get a notification channel by id.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      channelId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(NotificationChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1NotificationChannelsChannelId = os
  .route({
    method: 'PUT',
    path: '/api/v1/notification/channels/{channelId}',
    tags: ['Notifications'],
    summary: 'Update a notification channel',
    description: 'Update notification channel.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      channelId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(NotificationChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1NotificationChannelsChannelId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/notification/channels/{channelId}',
    tags: ['Notifications'],
    summary: 'Delete a notification channel',
    description:
      'Soft delete notification channel by id.\n\nOnce a notification channel is deleted it cannot be undeleted.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      channelId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationEvents = os
  .route({
    method: 'GET',
    path: '/api/v1/notification/events',
    tags: ['Notifications'],
    summary: 'List notification events',
    description: 'List all notification events.',
    successDescription: 'The request has succeeded.',
  })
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
      feature: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      subject: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      rule: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          ),
        )
        .exactOptional(),
      channel: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: NotificationEventOrderBySchema.exactOptional(),
    }),
  )
  .output(NotificationEventPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationEventsEventId = os
  .route({
    method: 'GET',
    path: '/api/v1/notification/events/{eventId}',
    tags: ['Notifications'],
    summary: 'Get notification event',
    description: 'Get a notification event by id.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ eventId: z.string() }))
  .output(NotificationEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationEventsEventIdResend = os
  .route({
    method: 'POST',
    path: '/api/v1/notification/events/{eventId}/resend',
    tags: ['Notifications'],
    summary: 'Re-send notification event',
    successStatus: 202,
    successDescription:
      'The request has been accepted for processing, but processing has not yet completed.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationRules = os
  .route({
    method: 'GET',
    path: '/api/v1/notification/rules',
    tags: ['Notifications'],
    summary: 'List notification rules',
    description: 'List all notification rules.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      includeDeleted: z.stringbool().default(false).exactOptional(),
      includeDisabled: z.stringbool().default(false).exactOptional(),
      feature: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .min(1)
              .max(64)
              .meta({
                description:
                  'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
              }),
          ),
        )
        .exactOptional(),
      channel: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: NotificationRuleOrderBySchema.exactOptional(),
    }),
  )
  .output(NotificationRulePaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationRules = os
  .route({
    method: 'POST',
    path: '/api/v1/notification/rules',
    tags: ['Notifications'],
    summary: 'Create a notification rule',
    description: 'Create a new notification rule.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(NotificationRuleCreateRequestSchema)
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationRulesRuleId = os
  .route({
    method: 'GET',
    path: '/api/v1/notification/rules/{ruleId}',
    tags: ['Notifications'],
    summary: 'Get notification rule',
    description: 'Get a notification rule by id.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      ruleId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1NotificationRulesRuleId = os
  .route({
    method: 'PUT',
    path: '/api/v1/notification/rules/{ruleId}',
    tags: ['Notifications'],
    summary: 'Update a notification rule',
    description: 'Update notification rule.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      ruleId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1NotificationRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/notification/rules/{ruleId}',
    tags: ['Notifications'],
    summary: 'Delete a notification rule',
    description:
      'Soft delete notification rule by id.\n\nOnce a notification rule is deleted it cannot be undeleted.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      ruleId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationRulesRuleIdTest = os
  .route({
    method: 'POST',
    path: '/api/v1/notification/rules/{ruleId}/test',
    tags: ['Notifications'],
    summary: 'Test notification rule',
    description: 'Test a notification rule by sending a test event with random data.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(
    z.object({
      ruleId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(NotificationEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Plans = os
  .route({
    method: 'GET',
    path: '/api/v1/plans',
    tags: ['Product Catalog'],
    summary: 'List plans',
    description: 'List all plans.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      includeDeleted: z.stringbool().default(false).exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          ),
        )
        .exactOptional(),
      key: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
              .min(1)
              .max(64)
              .meta({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
          ),
        )
        .exactOptional(),
      keyVersion: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          ),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PlanStatusSchema),
        )
        .exactOptional(),
      currency: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CurrencyCodeSchema),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: PlanOrderBySchema.exactOptional(),
    }),
  )
  .output(PlanPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Plans = os
  .route({
    method: 'POST',
    path: '/api/v1/plans',
    tags: ['Product Catalog'],
    summary: 'Create a plan',
    description: 'Create a new plan.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(PlanCreateSchema)
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PlansPlanIdOrKeyNext = os
  .route({
    method: 'POST',
    path: '/api/v1/plans/{planIdOrKey}/next',
    tags: ['Product Catalog'],
    summary: 'New draft plan',
    description:
      'Create a new draft version from plan.\nIt returns error if there is already a plan in draft or planId does not reference the latest published version.',
    deprecated: true,
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PlansPlanId = os
  .route({
    method: 'GET',
    path: '/api/v1/plans/{planId}',
    tags: ['Product Catalog'],
    summary: 'Get plan',
    description:
      'Get a plan by id or key. The latest published version is returned if latter is used.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      planId: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
      includeLatest: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PlansPlanId = os
  .route({
    method: 'PUT',
    path: '/api/v1/plans/{planId}',
    tags: ['Product Catalog'],
    summary: 'Update a plan',
    description: 'Update plan by id.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1PlansPlanId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/plans/{planId}',
    tags: ['Product Catalog'],
    summary: 'Delete plan',
    description: 'Soft delete plan by plan.id.\n\nOnce a plan is deleted it cannot be undeleted.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      planId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PlansPlanIdAddons = os
  .route({
    method: 'GET',
    path: '/api/v1/plans/{planId}/addons',
    tags: ['Product Catalog'],
    summary: 'List all available add-ons for plan',
    description: 'List all available add-ons for plan.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      planId: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
      includeDeleted: z.stringbool().default(false).exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
              .meta({
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
          ),
        )
        .exactOptional(),
      key: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$/)
              .min(1)
              .max(64)
              .meta({
                description: 'A key is a unique string that is used to identify a resource.',
              }),
          ),
        )
        .exactOptional(),
      keyVersion: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: PlanAddonOrderBySchema.exactOptional(),
    }),
  )
  .output(PlanAddonPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PlansPlanIdAddons = os
  .route({
    method: 'POST',
    path: '/api/v1/plans/{planId}/addons',
    tags: ['Product Catalog'],
    summary: 'Create new add-on assignment for plan',
    description: 'Create new add-on assignment for plan.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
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
          description: 'The key of the plan phase from the add-on becomes available for purchase.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PlansPlanIdAddonsPlanAddonId = os
  .route({
    method: 'GET',
    path: '/api/v1/plans/{planId}/addons/{planAddonId}',
    tags: ['Product Catalog'],
    summary: 'Get add-on assignment for plan',
    description: 'Get add-on assignment for plan by id.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PlansPlanIdAddonsPlanAddonId = os
  .route({
    method: 'PUT',
    path: '/api/v1/plans/{planId}/addons/{planAddonId}',
    tags: ['Product Catalog'],
    summary: 'Update add-on assignment for plan',
    description: 'Update add-on assignment for plan.',
    successDescription: 'The request has succeeded.',
  })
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
          description: 'The key of the plan phase from the add-on becomes available for purchase.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1PlansPlanIdAddonsPlanAddonId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/plans/{planId}/addons/{planAddonId}',
    tags: ['Product Catalog'],
    summary: 'Delete add-on assignment for plan',
    description:
      'Delete add-on assignment for plan.\n\nOnce a plan is deleted it cannot be undeleted.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PlansPlanIdArchive = os
  .route({
    method: 'POST',
    path: '/api/v1/plans/{planId}/archive',
    tags: ['Product Catalog'],
    summary: 'Archive plan version',
    description: 'Archive a plan version.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      planId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PlansPlanIdPublish = os
  .route({
    method: 'POST',
    path: '/api/v1/plans/{planId}/publish',
    tags: ['Product Catalog'],
    summary: 'Publish plan',
    description: 'Publish a plan version.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      planId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PortalMetersMeterSlugQuery = os
  .route({
    method: 'GET',
    path: '/api/v1/portal/meters/{meterSlug}/query',
    tags: ['Portal'],
    summary: 'Query meter Query meter',
    description:
      'Query meter for consumer portal. This endpoint is publicly exposable to consumers. Query meter for consumer portal. This endpoint is publicly exposable to consumers.',
    successDescription: 'The request has succeeded.',
  })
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
      filterCustomerId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(100),
        )
        .exactOptional(),
      filterGroupBy: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(z.string(), z.string()),
        )
        .exactOptional(),
      advancedMeterGroupByFilters: z.record(z.string(), FilterStringSchema).exactOptional(),
      groupBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(MeterQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PortalTokens = os
  .route({
    method: 'GET',
    path: '/api/v1/portal/tokens',
    tags: ['Portal'],
    summary: 'List consumer portal tokens',
    description: 'List tokens.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(z.array(PortalTokenSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PortalTokens = os
  .route({
    method: 'POST',
    path: '/api/v1/portal/tokens',
    tags: ['Portal'],
    summary: 'Create consumer portal token',
    description: 'Create a consumer portal token.',
    successDescription: 'The request has succeeded.',
  })
  .input(PortalTokenSchema)
  .output(PortalTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PortalTokensInvalidate = os
  .route({
    method: 'POST',
    path: '/api/v1/portal/tokens/invalidate',
    tags: ['Portal'],
    summary: 'Invalidate portal tokens',
    description: 'Invalidates consumer portal tokens by ID or subject.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Invalidate a portal token by ID.' }).exactOptional(),
      subject: z
        .string()
        .meta({ description: 'Invalidate all portal tokens for a subject.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StripeCheckoutSessions = os
  .route({
    method: 'POST',
    path: '/api/v1/stripe/checkout/sessions',
    tags: ['App: Stripe'],
    summary: 'Create checkout session',
    description: 'Create checkout session.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(CreateStripeCheckoutSessionRequestSchema)
  .output(CreateStripeCheckoutSessionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Subjects = os
  .route({
    method: 'GET',
    path: '/api/v1/subjects',
    tags: ['Subjects'],
    summary: 'List subjects',
    description:
      'List subjects.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
  .output(z.array(SubjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Subjects = os
  .route({
    method: 'POST',
    path: '/api/v1/subjects',
    tags: ['Subjects'],
    summary: 'Upsert subject',
    description:
      "Upserts a subject. Creates or updates subject.\n\nIf the subject doesn't exist, it will be created.\nIf the subject exists, it will be partially updated with the provided fields.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.",
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
  .input(z.array(SubjectUpsertSchema))
  .output(z.array(SubjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubjectsSubjectIdOrKey = os
  .route({
    method: 'GET',
    path: '/api/v1/subjects/{subjectIdOrKey}',
    tags: ['Subjects'],
    summary: 'Get subject',
    description:
      'Get subject by ID or key.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ subjectIdOrKey: z.string() }))
  .output(SubjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SubjectsSubjectIdOrKey = os
  .route({
    method: 'DELETE',
    path: '/api/v1/subjects/{subjectIdOrKey}',
    tags: ['Subjects'],
    summary: 'Delete subject',
    description:
      'Delete subject by ID or key.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
    deprecated: true,
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(z.object({ subjectIdOrKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubjectsSubjectIdOrKeyEntitlements = os
  .route({
    method: 'GET',
    path: '/api/v1/subjects/{subjectIdOrKey}/entitlements',
    tags: ['Entitlements'],
    summary: 'List subject entitlements',
    description:
      'List all entitlements for a subject. For checking entitlement access, use the /value endpoint instead.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/customers/{customerIdOrKey}/entitlements`](#tag/entitlements/get/api/v2/customers/{customerIdOrKey}/entitlements) instead.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subjectIdOrKey: z.string(),
      includeDeleted: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(EntitlementSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubjectsSubjectIdOrKeyEntitlements = os
  .route({
    method: 'POST',
    path: '/api/v1/subjects/{subjectIdOrKey}/entitlements',
    tags: ['Entitlements'],
    summary: 'Create a subject entitlement',
    description:
      'OpenMeter has three types of entitlements: metered, boolean, and static. The type property determines the type of entitlement. The underlying feature has to be compatible with the entitlement type specified in the request (e.g., a metered entitlement needs a feature associated with a meter).\n\n- Boolean entitlements define static feature access, e.g. "Can use SSO authentication".\n- Static entitlements let you pass along a configuration while granting access, e.g. "Using this feature with X Y settings" (passed in the config).\n- Metered entitlements have many use cases, from setting up usage-based access to implementing complex credit systems.  Example: The customer can use 10000 AI tokens during the usage period of the entitlement.\n\nA given subject can only have one active (non-deleted) entitlement per featureKey. If you try to create a new entitlement for a featureKey that already has an active entitlement, the request will fail with a 409 error.\n\nOnce an entitlement is created you cannot modify it, only delete it.\n\n⚠️ __Deprecated__: Use [`POST /api/v2/customers/{customerIdOrKey}/entitlements`](#tag/entitlements/post/api/v2/customers/{customerIdOrKey}/entitlements) instead.',
    deprecated: true,
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(z.object({ subjectIdOrKey: z.string() }))
  .output(EntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants = os
  .route({
    method: 'GET',
    path: '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    tags: ['Entitlements'],
    summary: 'List subject entitlement grants',
    description:
      'List all grants issued for an entitlement. The entitlement can be defined either by its id or featureKey.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants`](#tag/entitlements/get/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants) instead.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subjectIdOrKey: z.string(),
      entitlementIdOrFeatureKey: z.string(),
      includeDeleted: z.stringbool().default(false).exactOptional(),
      orderBy: GrantOrderBySchema.default('updatedAt').exactOptional(),
    }),
  )
  .output(z.array(EntitlementGrantSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants = os
  .route({
    method: 'POST',
    path: '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    tags: ['Entitlements'],
    summary: 'Create subject entitlement grant',
    description:
      "Grants define a behavior of granting usage for a metered entitlement. They can have complicated recurrence and rollover rules, thanks to which you can define a wide range of access patterns with a single grant, in most cases you don't have to periodically create new grants. You can only issue grants for active metered entitlements.\n\nA grant defines a given amount of usage that can be consumed for the entitlement. The grant is in effect between its effective date and its expiration date. Specifying both is mandatory for new grants.\n\nGrants have a priority setting that determines their order of use. Lower numbers have higher priority, with 0 being the highest priority.\n\nGrants can have a recurrence setting intended to automate the manual reissuing of grants. For example, a daily recurrence is equal to reissuing that same grant every day (ignoring rollover settings).\n\nRollover settings define what happens to the remaining balance of a grant at a reset. Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))\n\nGrants cannot be changed once created, only deleted. This is to ensure that balance is deterministic regardless of when it is queried.\n\n⚠️ __Deprecated__: Use [`POST /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants`](#tag/entitlements/post/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants) instead.",
    deprecated: true,
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride = os
  .route({
    method: 'PUT',
    path: '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/override',
    tags: ['Entitlements'],
    summary: 'Override subject entitlement',
    description:
      'Overriding an entitlement creates a new entitlement from the provided inputs and soft deletes the previous entitlement for the provided subject-feature pair. If the previous entitlement is already deleted or otherwise doesnt exist, the override will fail.\n\nThis endpoint is useful for upgrades, downgrades, or other changes to entitlements that require a new entitlement to be created with zero downtime.\n\n⚠️ __Deprecated__: Use [`PUT /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/override`](#tag/entitlements/put/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/override) instead.',
    deprecated: true,
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(z.object({ subjectIdOrKey: z.string(), entitlementIdOrFeatureKey: z.string() }))
  .output(EntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue = os
  .route({
    method: 'GET',
    path: '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value',
    tags: ['Entitlements'],
    summary: 'Get subject entitlement value',
    description:
      'This endpoint should be used for access checks and enforcement. All entitlement types share the hasAccess property in their value response, but multiple other properties are returned based on the entitlement type.\n\nFor convenience reasons, /value works with both entitlementId and featureKey.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value`](#tag/entitlements/get/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value) instead.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId = os
  .route({
    method: 'GET',
    path: '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}',
    tags: ['Entitlements'],
    summary: 'Get subject entitlement',
    description:
      'Get entitlement by id. For checking entitlement access, use the /value endpoint instead.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}`](#tag/entitlements/get/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}) instead.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() }))
  .output(EntitlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}',
    tags: ['Entitlements'],
    summary: 'Delete subject entitlement',
    description:
      'Deleting an entitlement revokes access to the associated feature. As a single subject can only have one entitlement per featureKey, when "migrating" features you have to delete the old entitlements as well.\nAs access and status checks can be historical queries, deleting an entitlement populates the deletedAt timestamp. When queried for a time before that, the entitlement is still considered active, you cannot have retroactive changes to access, which is important for, among other things, auditing.\n\n⚠️ __Deprecated__: Use [`DELETE /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}`](#tag/entitlements/delete/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}) instead.',
    deprecated: true,
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(z.object({ subjectIdOrKey: z.string(), entitlementId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}/history',
    tags: ['Entitlements'],
    summary: 'Get subject entitlement history',
    description:
      'Returns historical balance and usage data for the entitlement. The queried history can span accross multiple reset events.\n\nBurndownHistory returns a continous history of segments, where the segments are seperated by events that changed either the grant burndown priority or the usage period.\n\nWindowedHistory returns windowed usage data for the period enriched with balance information and the list of grants that were being burnt down in that window.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/history`](#tag/entitlements/get/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/history) instead.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdReset = os
  .route({
    method: 'POST',
    path: '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}/reset',
    tags: ['Entitlements'],
    summary: 'Reset subject entitlement',
    description:
      'Reset marks the start of a new usage period for the entitlement and initiates grant rollover. At the start of a period usage is zerod out and grants are rolled over based on their rollover settings. It would typically be synced with the subjects billing period to enforce usage based on their subscription.\n\nUsage is automatically reset for metered entitlements based on their usage period, but this endpoint allows to manually reset it at any time. When doing so the period anchor of the entitlement can be changed if needed.\n\n⚠️ __Deprecated__: Use [`POST /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/reset`](#tag/entitlements/post/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/reset) instead.',
    deprecated: true,
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Subscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions',
    tags: ['Subscriptions'],
    summary: 'Create subscription',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(SubscriptionCreateSchema)
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/api/v1/subscriptions/{subscriptionId}',
    tags: ['Subscriptions'],
    summary: 'Get subscription',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/subscriptions/{subscriptionId}',
    tags: ['Subscriptions'],
    summary: 'Delete subscription',
    description: 'Deletes a subscription. Only scheduled subscriptions can be deleted.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
  .input(
    z.object({
      subscriptionId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1SubscriptionsSubscriptionId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/subscriptions/{subscriptionId}',
    tags: ['Subscriptions'],
    summary: 'Edit subscription',
    description:
      'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubscriptionsSubscriptionIdAddons = os
  .route({
    method: 'GET',
    path: '/api/v1/subscriptions/{subscriptionId}/addons',
    tags: ['Subscriptions'],
    summary: 'List subscription addons',
    description:
      'List all addons of a subscription. In the returned list will match to a set unique by addonId.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscriptionId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(z.array(SubscriptionAddonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdAddons = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions/{subscriptionId}/addons',
    tags: ['Subscriptions'],
    summary: 'Create subscription addon',
    description:
      'Create a new subscription addon, either providing the key or the id of the addon.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId = os
  .route({
    method: 'GET',
    path: '/api/v1/subscriptions/{subscriptionId}/addons/{subscriptionAddonId}',
    tags: ['Subscriptions'],
    summary: 'Get subscription addon',
    description: 'Get a subscription addon by id.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/subscriptions/{subscriptionId}/addons/{subscriptionAddonId}',
    tags: ['Subscriptions'],
    summary: 'Update subscription addon',
    description:
      'Updates a subscription addon (allows changing the quantity: purchasing more instances or cancelling the current instances)',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdCancel = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions/{subscriptionId}/cancel',
    tags: ['Subscriptions'],
    summary: 'Cancel subscription',
    description:
      'Cancels the subscription.\nWill result in a scheduling conflict if there are other subscriptions scheduled to start after the cancellation time.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdChange = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions/{subscriptionId}/change',
    tags: ['Subscriptions'],
    summary: 'Change subscription',
    description:
      'Closes a running subscription and starts a new one according to the specification.\nCan be used for upgrades, downgrades, and plan changes.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscriptionId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(SubscriptionChangeResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdMigrate = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions/{subscriptionId}/migrate',
    tags: ['Subscriptions'],
    summary: 'Migrate subscription',
    description:
      'Migrates a running subscription to a later version of its current plan.\nIf startingPhase is omitted and billingAnchor is omitted or unchanged, the subscription is amended in place.\nUnchanged items retain their service periods. Changed or removed items end at\nthe effective time; replacements and additions start from that time.\nFor in-place migrations, existing addons must be compatible with the target plan version.\nThe phase timeline, billing anchor, and subscription-level billing settings\nare preserved. Both response entries refer to the same subscription:\ncurrent is the before snapshot and next is the amended view.\nProviding startingPhase or a different billingAnchor uses subscription change: the current subscription\nends and a replacement starts at the effective time. This resets the phase timeline\nand can produce billing adjustments. Addons are not transferred to the replacement.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdRestore = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions/{subscriptionId}/restore',
    tags: ['Subscriptions'],
    summary: 'Restore subscription',
    description:
      'Restores a canceled subscription.\nAny subscription scheduled to start later will be deleted and this subscription will be continued indefinitely.',
    deprecated: true,
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscriptionId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsSubscriptionIdUnscheduleCancelation = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions/{subscriptionId}/unschedule-cancelation',
    tags: ['Subscriptions'],
    summary: 'Unschedule cancelation',
    description: 'Cancels the scheduled cancelation.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      subscriptionId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomersCustomerIdOrKeyEntitlements = os
  .route({
    method: 'GET',
    path: '/api/v2/customers/{customerIdOrKey}/entitlements',
    tags: ['Entitlements'],
    summary: 'List customer entitlements',
    description:
      'List all entitlements for a customer. For checking entitlement access, use the /value endpoint instead.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      includeDeleted: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: EntitlementOrderBySchema.exactOptional(),
    }),
  )
  .output(EntitlementV2PaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomersCustomerIdOrKeyEntitlements = os
  .route({
    method: 'POST',
    path: '/api/v2/customers/{customerIdOrKey}/entitlements',
    tags: ['Entitlements', 'Customers'],
    summary: 'Create a customer entitlement',
    description:
      'OpenMeter has three types of entitlements: metered, boolean, and static. The type property determines the type of entitlement. The underlying feature has to be compatible with the entitlement type specified in the request (e.g., a metered entitlement needs a feature associated with a meter).\n\n- Boolean entitlements define static feature access, e.g. "Can use SSO authentication".\n- Static entitlements let you pass along a configuration while granting access, e.g. "Using this feature with X Y settings" (passed in the config).\n- Metered entitlements have many use cases, from setting up usage-based access to implementing complex credit systems.  Example: The customer can use 10000 AI tokens during the usage period of the entitlement.\n\nA given customer can only have one active (non-deleted) entitlement per featureKey. If you try to create a new entitlement for a featureKey that already has an active entitlement, the request will fail with a 409 error.\n\nOnce an entitlement is created you cannot modify it, only delete it.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(z.object({ customerIdOrKey: ULIDOrExternalKeySchema }))
  .output(EntitlementV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey = os
  .route({
    method: 'GET',
    path: '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}',
    tags: ['Entitlements'],
    summary: 'Get customer entitlement',
    description:
      'Get entitlement by feature key. For checking entitlement access, use the /value endpoint instead.\nIf featureKey is used, the entitlement is resolved for the current timestamp.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}',
    tags: ['Entitlements'],
    summary: 'Delete customer entitlement',
    description:
      'Deleting an entitlement revokes access to the associated feature. As a single customer can only have one entitlement per featureKey, when "migrating" features you have to delete the old entitlements as well.\nAs access and status checks can be historical queries, deleting an entitlement populates the deletedAt timestamp. When queried for a time before that, the entitlement is still considered active, you cannot have retroactive changes to access, which is important for, among other things, auditing.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants = os
  .route({
    method: 'GET',
    path: '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    tags: ['Entitlements', 'Customers'],
    summary: 'List customer entitlement grants',
    description:
      'List all grants issued for an entitlement. The entitlement can be defined either by its id or featureKey.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: z
        .string()
        .regex(/^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .min(1)
        .max(64),
      includeDeleted: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: GrantOrderBySchema.exactOptional(),
    }),
  )
  .output(GrantV2PaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants = os
  .route({
    method: 'POST',
    path: '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    tags: ['Entitlements', 'Customers'],
    summary: 'Create customer entitlement grant',
    description:
      "Grants define a behavior of granting usage for a metered entitlement. They can have complicated recurrence and rollover rules, thanks to which you can define a wide range of access patterns with a single grant, in most cases you don't have to periodically create new grants. You can only issue grants for active metered entitlements.\n\nA grant defines a given amount of usage that can be consumed for the entitlement. The grant is in effect between its effective date and its expiration date. Specifying both is mandatory for new grants.\n\nGrants have a priority setting that determines their order of use. Lower numbers have higher priority, with 0 being the highest priority.\n\nGrants can have a recurrence setting intended to automate the manual reissuing of grants. For example, a daily recurrence is equal to reissuing that same grant every day (ignoring rollover settings).\n\nRollover settings define what happens to the remaining balance of a grant at a reset. Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))\n\nGrants cannot be changed once created, only deleted. This is to ensure that balance is deterministic regardless of when it is queried.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistory = os
  .route({
    method: 'GET',
    path: '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/history',
    tags: ['Entitlements', 'Customers'],
    summary: 'Get customer entitlement history',
    description:
      'Returns historical balance and usage data for the entitlement. The queried history can span accross multiple reset events.\n\nBurndownHistory returns a continous history of segments, where the segments are seperated by events that changed either the grant burndown priority or the usage period.\n\nWindowedHistory returns windowed usage data for the period enriched with balance information and the list of grants that were being burnt down in that window.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride = os
  .route({
    method: 'PUT',
    path: '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/override',
    tags: ['Entitlements'],
    summary: 'Override customer entitlement',
    description:
      'Overriding an entitlement creates a new entitlement from the provided inputs and soft deletes the previous entitlement for the provided customer-feature pair. If the previous entitlement is already deleted or otherwise doesnt exist, the override will fail.\n\nThis endpoint is useful for upgrades, downgrades, or other changes to entitlements that require a new entitlement to be created with zero downtime.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(
    z.object({
      customerIdOrKey: ULIDOrExternalKeySchema,
      entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
    }),
  )
  .output(EntitlementV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyReset = os
  .route({
    method: 'POST',
    path: '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/reset',
    tags: ['Entitlements', 'Customers'],
    summary: 'Reset customer entitlement',
    description:
      'Reset marks the start of a new usage period for the entitlement and initiates grant rollover. At the start of a period usage is zerod out and grants are rolled over based on their rollover settings. It would typically be synced with the customers billing period to enforce usage based on their subscription.\n\nUsage is automatically reset for metered entitlements based on their usage period, but this endpoint allows to manually reset it at any time. When doing so the period anchor of the entitlement can be changed if needed.',
    successStatus: 204,
    successDescription:
      'There is no content to send for this request, but the headers may be useful. ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue = os
  .route({
    method: 'GET',
    path: '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value',
    tags: ['Entitlements', 'Customers'],
    summary: 'Get customer entitlement value',
    description:
      'Checks customer access to a given feature (by key). All entitlement types share the hasAccess property in their value response, but multiple other properties are returned based on the entitlement type.',
    successDescription: 'The request has succeeded.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Entitlements = os
  .route({
    method: 'GET',
    path: '/api/v2/entitlements',
    tags: ['Entitlements'],
    summary: 'List all entitlements',
    description:
      'List all entitlements for all the customers and features. This endpoint is intended for administrative purposes only.\nTo fetch the entitlements of a specific subject please use the /api/v2/customers/{customerIdOrKey}/entitlements endpoint.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feature: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      customerKeys: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      customerIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      entitlementType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EntitlementTypeSchema),
        )
        .exactOptional(),
      excludeInactive: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: EntitlementOrderBySchema.exactOptional(),
    }),
  )
  .output(EntitlementV2PaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EntitlementsEntitlementId = os
  .route({
    method: 'GET',
    path: '/api/v2/entitlements/{entitlementId}',
    tags: ['Entitlements'],
    summary: 'Get entitlement by ID',
    description: 'Get entitlement by ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      entitlementId: z
        .string()
        .regex(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
        .meta({ examples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
    }),
  )
  .output(EntitlementV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Events = os
  .route({
    method: 'GET',
    path: '/api/v2/events',
    tags: ['Events'],
    summary: 'List ingested events',
    description: 'List ingested events with advanced filtering and cursor pagination.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      clientId: z.string().min(1).max(36).exactOptional(),
      filter: z
        .object({
          id: FilterStringSchema.exactOptional(),
          source: FilterStringSchema.exactOptional(),
          subject: FilterStringSchema.exactOptional(),
          customerId: FilterIDExactSchema.exactOptional(),
          type: FilterStringSchema.exactOptional(),
          time: FilterTimeSchema.exactOptional(),
          ingestedAt: FilterTimeSchema.exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(IngestedEventCursorPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Grants = os
  .route({
    method: 'GET',
    path: '/api/v2/grants',
    tags: ['Entitlements'],
    summary: 'List grants',
    description:
      'List all grants for all the customers and entitlements. This endpoint is intended for administrative purposes only.\nTo fetch the grants of a specific entitlement please use the /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants endpoint.\nIf page is provided that takes precedence and the paginated response is returned.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      feature: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      customer: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ULIDOrExternalKeySchema),
        )
        .exactOptional(),
      includeDeleted: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: SortOrderSchema.default('ASC').exactOptional(),
      orderBy: GrantOrderBySchema.exactOptional(),
    }),
  )
  .output(GrantV2PaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
