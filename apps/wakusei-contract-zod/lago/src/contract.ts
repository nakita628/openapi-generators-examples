import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ActivityLogSchema,
  ActivityLogsPaginatedSchema,
  AddOnBaseInputSchema,
  AddOnCreateInputSchema,
  AddOnObjectSchema,
  AddOnSchema,
  AddOnsPaginatedSchema,
  AlertBaseInputSchema,
  AlertSchema,
  AlertsSchema,
  ApiLogSchema,
  ApiLogsPaginatedSchema,
  AppliedCouponInputSchema,
  AppliedCouponSchema,
  AppliedCouponsPaginatedSchema,
  AttributedUsageSchema,
  BillableMetricBaseInputSchema,
  BillableMetricCreateInputSchema,
  BillableMetricEvaluateExpressionInputSchema,
  BillableMetricEvaluateExpressionResultSchema,
  BillableMetricObjectSchema,
  BillableMetricSchema,
  BillableMetricsPaginatedSchema,
  BillingEntityCreateInputSchema,
  BillingEntityObjectExtendedSchema,
  BillingEntityObjectSchema,
  ChargeFilterInputSchema,
  ChargeFilterResponseSchema,
  ChargeFiltersPaginatedSchema,
  ChargeInputSchema,
  ChargeModelEnumSchema,
  ChargeObjectPropertiesSchema,
  ChargeOverridableInputSchema,
  ChargePropertiesSchema,
  ChargeSchema,
  ChargesPaginatedSchema,
  CountryOrNullSchema,
  CountrySchema,
  CouponBaseInputSchema,
  CouponCreateInputSchema,
  CouponObjectSchema,
  CouponSchema,
  CouponsPaginatedSchema,
  CreditNoteCreateInputSchema,
  CreditNoteEstimateInputSchema,
  CreditNoteEstimatedSchema,
  CreditNoteExtendedObjectSchema,
  CreditNoteExtendedSchema,
  CreditNoteMetadataResponseSchema,
  CreditNotePaymentProviderRefundErrorSchema,
  CreditNoteSchema,
  CreditNotesPaginatedSchema,
  CurrencySchema,
  CustomerCheckoutUrlSchema,
  CustomerCreateInputSchema,
  CustomerIntegrationErrorObjectSchema,
  CustomerObjectSchema,
  CustomerPastUsageSchema,
  CustomerPaymentProviderErrorObjectSchema,
  CustomerProjectedUsageSchema,
  CustomerSchema,
  CustomerTaxProviderErrorObjectSchema,
  CustomerUsageSchema,
  CustomerViesCheckObjectSchema,
  CustomersPaginatedSchema,
  DunningCampaignFinishedObjectSchema,
  EventBatchEstimateInstantFeesInputSchema,
  EventBatchInputSchema,
  EventCreatedSchema,
  EventErrorsObjectSchema,
  EventEstimateFeesInputSchema,
  EventEstimateInstantFeesInputSchema,
  EventInputSchema,
  EventSchema,
  EventsCreatedSchema,
  EventsErrorsObjectSchema,
  EventsPaginatedSchema,
  FeatureBaseInputSchema,
  FeatureCreateInputSchema,
  FeatureObjectSchema,
  FeatureSchema,
  FeaturesPaginatedSchema,
  FeeObjectSchema,
  FeeSchema,
  FeeTaxProviderErrorObjectSchema,
  FeesEstimateSchema,
  FeesPaginatedSchema,
  FeesSchema,
  FixedChargeInputSchema,
  FixedChargeOverridableInputSchema,
  FixedChargePropertiesSchema,
  FixedChargeSchema,
  FixedChargesPaginatedSchema,
  GrossRevenuesSchema,
  IntegrationProviderErrorObjectSchema,
  InvoiceCollectionsSchema,
  InvoiceCustomSectionInputSchema,
  InvoiceObjectExtendedSchema,
  InvoiceOneOffCreateInputSchema,
  InvoicePaymentDisputeLostObjectSchema,
  InvoicePaymentFailureObjectSchema,
  InvoicePaymentUrlSchema,
  InvoicePreviewInputSchema,
  InvoiceSchema,
  InvoicedUsagesSchema,
  InvoicesPaginatedSchema,
  LifetimeUsageSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  MinimumCommitmentInputSchema,
  MrrsSchema,
  OrderExecutionModeEnumSchema,
  OrderFormObjectSchema,
  OrderFormSchema,
  OrderFormsPaginatedSchema,
  OrderObjectSchema,
  OrderSchema,
  OrdersPaginatedSchema,
  OrganizationSchema,
  OrganizationUpdateInputSchema,
  OverdueBalancesSchema,
  PaymentCreateInputSchema,
  PaymentMethodReferenceSchema,
  PaymentMethodSchema,
  PaymentMethodsPaginatedSchema,
  PaymentObjectSchema,
  PaymentProviderErrorObjectSchema,
  PaymentReceiptObjectSchema,
  PaymentReceiptSchema,
  PaymentReceiptsPaginatedSchema,
  PaymentRequestCreateInputSchema,
  PaymentRequestObjectSchema,
  PaymentRequestPaymentFailureObjectSchema,
  PaymentRequestSchema,
  PaymentRequestsPaginatedSchema,
  PaymentSchema,
  PaymentTermObjectSchema,
  PaymentsPaginatedSchema,
  PlanCreateInputSchema,
  PlanEntitlementSchema,
  PlanEntitlementsSchema,
  PlanMetadataResponseSchema,
  PlanObjectSchema,
  PlanOverridesObjectSchema,
  PlanSchema,
  PlansPaginatedSchema,
  QuoteSchema,
  QuoteVersionSchema,
  QuoteVersionsPaginatedSchema,
  QuoteWithVersionObjectSchema,
  QuotesPaginatedSchema,
  ResolvedAlertObjectSchema,
  SubscriptionActivationRuleInputSchema,
  SubscriptionCreateInputSchema,
  SubscriptionEntitlementsSchema,
  SubscriptionExtendedSchema,
  SubscriptionWithCustomerObjectSchema,
  SubscriptionWithThresholdObjectSchema,
  SubscriptionsPaginatedSchema,
  TaxBaseInputSchema,
  TaxCodesSchema,
  TaxCreateInputSchema,
  TaxSchema,
  TaxesPaginatedSchema,
  TimezoneSchema,
  TriggeredAlertObjectSchema,
  UsageAttributionTypeBaseInputSchema,
  UsageAttributionTypeCreateInputSchema,
  UsageAttributionTypeRoleEnumSchema,
  UsageAttributionTypeSchema,
  UsageAttributionTypesPaginatedSchema,
  UsageThresholdInputSchema,
  UsagesSchema,
  WalletAlertSchema,
  WalletAlertsSchema,
  WalletBaseInputSchema,
  WalletCreateInputSchema,
  WalletFeeTypeEnumSchema,
  WalletMetadataResponseSchema,
  WalletObjectSchema,
  WalletSchema,
  WalletTransactionConsumptionsPaginatedSchema,
  WalletTransactionCreateInputSchema,
  WalletTransactionFundingsPaginatedSchema,
  WalletTransactionObjectExtendedSchema,
  WalletTransactionPaymentFailureObjectSchema,
  WalletTransactionPaymentUrlSchema,
  WalletTransactionSchema,
  WalletTransactionsPaginatedSchema,
  WalletTransactionsSchema,
  WalletsPaginatedSchema,
  WebhookEndpointCreateInputSchema,
  WebhookEndpointSchema,
  WebhookEndpointsPaginatedSchema,
  WebhookPublicKeySchema,
} from './components'

export const contract = {
  getBillingEntities: oc
    .route({
      method: 'GET',
      path: '/billing_entities',
      tags: ['billing_entities'],
      summary: 'List all billing entities',
      description: 'This endpoint returns a list of all billing entities in the organization',
      successDescription: 'List of billing entities',
    })
    .output(z.object({ billing_entities: z.array(BillingEntityObjectSchema) })),
  postBillingEntities: oc
    .route({
      method: 'POST',
      path: '/billing_entities',
      tags: ['billing_entities'],
      summary: 'Create a billing entity',
      description: 'This endpoint is used to create a new billing entity',
      successDescription: 'Billing entity created',
    })
    .input(BillingEntityCreateInputSchema)
    .output(z.object({ billing_entity: BillingEntityObjectSchema })),
  getBillingEntitiesCode: oc
    .route({
      method: 'GET',
      path: '/billing_entities/{code}',
      tags: ['billing_entities'],
      summary: 'Retrieve a billing entity',
      description: 'This endpoint returns a specific billing entity by its code',
      successDescription: 'Billing entity details',
    })
    .input(z.object({ code: z.string().meta({ examples: ['acme_corp'] }) }))
    .output(z.object({ billing_entity: BillingEntityObjectExtendedSchema })),
  putBillingEntitiesCode: oc
    .route({
      method: 'PUT',
      path: '/billing_entities/{code}',
      tags: ['billing_entities'],
      summary: 'Update a billing entity',
      description: 'This endpoint is used to update an existing billing entity',
      successDescription: 'Billing entity updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['acme_corp'] }),
        billing_entity: z.object({
          name: z
            .string()
            .meta({ description: 'The name of the billing entity', examples: ['Acme Corp'] })
            .exactOptional(),
          default_currency: CurrencySchema.meta({
            description: 'The default currency of the billing entity',
            examples: ['USD'],
          }).exactOptional(),
          document_numbering: z
            .enum(['per_customer', 'per_billing_entity'])
            .meta({
              description:
                'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
            })
            .exactOptional(),
          document_number_prefix: z
            .string()
            .min(1)
            .max(10)
            .meta({
              description:
                'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
              examples: ['ABC-123'],
            })
            .exactOptional(),
          finalize_zero_amount_invoice: z
            .boolean()
            .meta({
              description: 'Whether to finalize invoices with zero amount for this billing entity',
              examples: [true],
            })
            .exactOptional(),
          billing_configuration: z
            .object({
              invoice_footer: z
                .string()
                .max(600)
                .meta({
                  description:
                    'The footer text to be displayed on invoices for this billing entity (600 characters max).',
                  examples: ['Thank you for your business'],
                })
                .exactOptional(),
              document_locale: z
                .string()
                .meta({
                  description:
                    'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
                  examples: ['en'],
                })
                .exactOptional(),
              invoice_grace_period: z
                .int()
                .meta({
                  description:
                    'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
                  examples: [0],
                })
                .exactOptional(),
              subscription_invoice_issuing_date_anchor: z
                .enum(['current_period_end', 'next_period_start'])
                .default('next_period_start')
                .meta({
                  description:
                    "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
                })
                .exactOptional(),
              subscription_invoice_issuing_date_adjustment: z
                .enum(['align_with_finalization_date', 'keep_anchor'])
                .default('align_with_finalization_date')
                .meta({
                  description:
                    'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          payment_term: z
            .xor([PaymentTermObjectSchema, z.null()])
            .meta({
              description:
                'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
            })
            .exactOptional(),
          net_payment_term: z
            .int()
            .min(0)
            .max(365)
            .nullable()
            .meta({
              description:
                "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
              examples: [0],
              deprecated: true,
            })
            .exactOptional(),
          address_line1: z
            .string()
            .nullable()
            .meta({
              description: 'The first line of the billing address',
              examples: ['5230 Penfield Ave'],
            })
            .exactOptional(),
          address_line2: z
            .string()
            .nullable()
            .meta({
              description: 'The second line of the billing address',
              examples: ['Suite 100'],
            })
            .exactOptional(),
          phone: z
            .string()
            .nullable()
            .meta({
              description: 'The phone number of the billing entity',
              examples: ['1-171-883-3711 x245'],
            })
            .exactOptional(),
          city: z
            .string()
            .nullable()
            .meta({ description: 'The city of the billing address', examples: ['Woodland Hills'] })
            .exactOptional(),
          state: z
            .string()
            .nullable()
            .meta({ description: 'The state of the billing address', examples: ['CA'] })
            .exactOptional(),
          country: CountryOrNullSchema.meta({
            description: 'The country code of the billing address',
          }).exactOptional(),
          zipcode: z
            .string()
            .nullable()
            .meta({ description: 'The zipcode of the billing address', examples: ['91364'] })
            .exactOptional(),
          email: z
            .email()
            .nullable()
            .meta({
              description: 'The email address of the billing entity',
              examples: ['billing@acme.com'],
            })
            .exactOptional(),
          legal_name: z
            .string()
            .nullable()
            .meta({
              description: 'The legal name of the billing entity',
              examples: ['Acme Corporation'],
            })
            .exactOptional(),
          legal_number: z
            .string()
            .nullable()
            .meta({
              description: 'The legal registration number of the billing entity',
              examples: ['US123456789'],
            })
            .exactOptional(),
          tax_identification_number: z
            .string()
            .nullable()
            .meta({
              description: 'The tax identification number of the billing entity',
              examples: ['EU123456789'],
            })
            .exactOptional(),
          timezone: TimezoneSchema.meta({
            description:
              'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
            examples: ['UTC'],
          }).exactOptional(),
          tax_codes: TaxCodesSchema.meta({
            description:
              'The tax codes that should be associated with this billing entity. Codes are matched without case sensitivity, and two codes that differ only by case count as one. An unknown code returns a `404` error.',
          }).exactOptional(),
          email_settings: z
            .array(z.enum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']))
            .meta({
              description:
                'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
            })
            .exactOptional(),
          eu_tax_management: z
            .boolean()
            .meta({
              description:
                'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
              examples: [false],
            })
            .exactOptional(),
          einvoicing: z
            .boolean()
            .meta({
              description:
                'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
              examples: [false],
            })
            .exactOptional(),
          logo: z
            .url()
            .nullable()
            .meta({
              description:
                'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
              examples: ['data:image/png;base64,...'],
            })
            .exactOptional(),
          invoice_custom_section_codes: z
            .array(z.string())
            .meta({
              description:
                'The codes of the invoice custom section that should be associated with this billing entity',
              examples: [['custom_section_1', 'custom_section_2']],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(z.object({ billing_entity: BillingEntityObjectExtendedSchema })),
  getActivityLogs: oc
    .route({
      method: 'GET',
      path: '/activity_logs',
      tags: ['activity_logs'],
      summary: 'List all activity logs',
      description:
        'This endpoint retrieves all existing activity logs that represent actions performed on application resources. Logs are returned from the most recent to the oldest.',
      successDescription: 'List of activity logs',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        from_date: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        to_date: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        'activity_types[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billable_metric.created', 'billable_metric.updated']] })
          .exactOptional(),
        'activity_sources[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['api', 'front', 'system'])),
          )
          .meta({ examples: [['api', 'front']] })
          .exactOptional(),
        'user_emails[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['dinesh@piedpiper.example']] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        external_subscription_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        'resource_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({
            examples: [
              ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba', '1a901a90-1a90-1a90-1a90-1a901a901a90'],
            ],
          })
          .exactOptional(),
        'resource_types[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['BillableMetric', 'Invoice']] })
          .exactOptional(),
      }),
    )
    .output(ActivityLogsPaginatedSchema),
  getActivityLogsActivityId: oc
    .route({
      method: 'GET',
      path: '/activity_logs/{activity_id}',
      tags: ['activity_logs'],
      summary: 'Retrieve an activity log',
      description:
        'This endpoint retrieves an existing activity log that represents an action performed on some resource. The activity log is identified by its unique activity_id.',
      successDescription: 'Activity log',
    })
    .input(
      z.object({
        activity_id: z.uuid().meta({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
      }),
    )
    .output(ActivityLogSchema),
  getAddOns: oc
    .route({
      method: 'GET',
      path: '/add_ons',
      tags: ['add_ons'],
      summary: 'List all add-ons',
      description: 'This endpoint is used to list all existing add-ons.',
      successDescription: 'Add-ons',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(AddOnsPaginatedSchema),
  postAddOns: oc
    .route({
      method: 'POST',
      path: '/add_ons',
      tags: ['add_ons'],
      summary: 'Create an add-on',
      description:
        'This endpoint is used to create an add-on that can be then attached to a one-off invoice.',
      successDescription: 'Add-on created',
    })
    .input(AddOnCreateInputSchema)
    .output(AddOnSchema),
  getAddOnsCode: oc
    .route({
      method: 'GET',
      path: '/add_ons/{code}',
      tags: ['add_ons'],
      summary: 'Retrieve an add-on',
      description: 'This endpoint is used to retrieve a specific add-on.',
      successDescription: 'Add-on',
    })
    .input(z.object({ code: z.string().meta({ examples: ['setup_fee'] }) }))
    .output(AddOnSchema),
  putAddOnsCode: oc
    .route({
      method: 'PUT',
      path: '/add_ons/{code}',
      tags: ['add_ons'],
      summary: 'Update an add-on',
      description: 'This endpoint is used to update an existing add-on.',
      successDescription: 'Add-on updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['setup_fee'] }),
        add_on: AddOnBaseInputSchema,
      }),
    )
    .output(AddOnSchema),
  deleteAddOnsCode: oc
    .route({
      method: 'DELETE',
      path: '/add_ons/{code}',
      tags: ['add_ons'],
      summary: 'Delete an add-on',
      description:
        'This endpoint is used to delete an existing add-on. The fixed charges that use this add-on are deleted too.',
      successDescription: 'Add-on deleted',
    })
    .input(z.object({ code: z.string().meta({ examples: ['setup_fee'] }) }))
    .output(AddOnSchema),
  getApiLogs: oc
    .route({
      method: 'GET',
      path: '/api_logs',
      tags: ['api_logs'],
      summary: 'List all API logs',
      description:
        "This endpoint retrieves all existing API logs, which represent the requests made to Lago's API. Logs are returned from the most recent to the oldest. Logs older than the retention period of your organization are left out. The retention period is 30 days unless another one was set for your organization.",
      successDescription: 'List of API logs',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        from_date: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        to_date: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        'http_methods[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['post', 'put', 'patch', 'delete'])),
          )
          .meta({ examples: [['post', 'put']] })
          .exactOptional(),
        'http_statuses[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.enum(['succeeded', 'failed']),
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(100).max(599),
                ),
              ]),
            ),
          )
          .meta({ examples: [['failed', 'succeeded', 404]] })
          .exactOptional(),
        api_version: z
          .string()
          .meta({ examples: ['v1'] })
          .exactOptional(),
        'request_paths[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['/api/v1/billable_metrics', '*billable_metrics*']] })
          .exactOptional(),
        'clients[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['Lago Ruby v1.26.0']] })
          .exactOptional(),
      }),
    )
    .output(ApiLogsPaginatedSchema),
  getApiLogsRequestId: oc
    .route({
      method: 'GET',
      path: '/api_logs/{request_id}',
      tags: ['api_logs'],
      summary: 'Retrieve an API log',
      description:
        "This endpoint retrieves an existing API log, which represents a request made to Lago's API. The API log is identified by its request id.",
      successDescription: 'API log',
    })
    .input(
      z.object({
        request_id: z.string().meta({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
      }),
    )
    .output(ApiLogSchema),
  getAnalyticsGrossRevenue: oc
    .route({
      method: 'GET',
      path: '/analytics/gross_revenue',
      tags: ['analytics'],
      summary: 'List gross revenue',
      description:
        'Gross revenue is the monthly sum of the totals of `finalized` invoices and of the amounts of the fees paid in advance that are not attached to an invoice. Invoice totals include taxes, are net of coupons, and are reduced by the amounts refunded through credit notes. Self-billed invoices and invoices with a lost payment dispute are excluded. Only months with revenue are returned, from the oldest to the most recent.',
      successDescription: 'Gross revenue',
    })
    .input(
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    )
    .output(GrossRevenuesSchema),
  getAnalyticsInvoiceCollection: oc
    .route({
      method: 'GET',
      path: '/analytics/invoice_collection',
      tags: ['analytics'],
      summary: 'List of finalized invoices',
      description:
        'Represents a monthly aggregation, detailing both the total count and the cumulative amount of invoices that have been marked as `finalized`. This report sorts invoices categorically based on their `payment_status`. Self-billed invoices and invoices with a lost payment dispute are excluded. Every month is returned, including the months without a finalized invoice, from the oldest to the most recent, and within a month by payment status and currency.\nThis is a premium feature.',
      successDescription: 'Finalized invoice collection',
    })
    .input(
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    )
    .output(InvoiceCollectionsSchema),
  getAnalyticsInvoicedUsage: oc
    .route({
      method: 'GET',
      path: '/analytics/invoiced_usage',
      tags: ['analytics'],
      summary: 'List usage revenue',
      description:
        'Reports the monthly revenue generated by usage-based fees, broken down by billable metric. It only counts usage that has already been invoiced, so the usage of the current billing period is not included. Amounts exclude taxes and are net of coupons. Fees on self-billed invoices and on invoices with a lost payment dispute are left out. Only months with invoiced usage are returned, from the most recent to the oldest, and within a month by decreasing amount. This is a premium feature.',
      successDescription: 'Invoiced usage',
    })
    .input(
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    )
    .output(InvoicedUsagesSchema),
  getAnalyticsMrr: oc
    .route({
      method: 'GET',
      path: '/analytics/mrr',
      tags: ['analytics'],
      summary: 'List MRR',
      description:
        'Quantifies the revenue generated from `subscription` fees on a monthly basis. This figure is calculated post-application of applicable taxes and deduction of any applicable discounts. The method of calculation varies based on the subscription billing cycle:\n\n- Revenue from `monthly` subscription invoices is included in the MRR for the month in which the invoice is issued.\n- Revenue from `quarterly` subscription invoices is distributed evenly over three months. This distribution applies to fees paid in advance (allocated to the next remaining months depending on calendar or anniversary billing) as well as to fees paid in arrears (allocated to the preceding months depending on calendar or anniversary billing).\n- Revenue from `yearly` subscription invoices is distributed evenly over twelve months. This allocation is applicable for fees paid in advance (spread over the next remaining months depending on calendar or anniversary billing) and for fees paid in arrears (spread over the previous months depending on calendar or anniversary billing).\n- Revenue from `semiannual` subscription invoices is distributed evenly over six months. This allocation is applicable for fees paid in advance (spread over the next remaining months depending on calendar or anniversary billing) and for fees paid in arrears (spread over the previous months depending on calendar or anniversary billing).\n- Revenue from `weekly` subscription invoices, the total revenue from all invoices issued within a month is summed up. This total is then divided by the number of invoices issued during that month, and the result is multiplied by 4.33, representing the average number of weeks in a month.\n\nEvery month is returned, including the months without a subscription fee, from the oldest to the most recent. This is a premium feature.',
      successDescription: 'MRR',
    })
    .input(
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    )
    .output(MrrsSchema),
  getAnalyticsOverdueBalance: oc
    .route({
      method: 'GET',
      path: '/analytics/overdue_balance',
      tags: ['analytics'],
      summary: 'List overdue balance',
      description:
        'Overdue balance is the amount still due on invoices that are past their payment due date. Each entry covers one month of payment due dates and sums the invoice totals minus the amounts already paid and minus the credits applied by finalized credit notes. Self-billed invoices are excluded. Only months with an overdue amount are returned, from the oldest to the most recent.',
      successDescription: 'Overdue balance',
    })
    .input(
      z.object({
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({ examples: ['acme_corp'] })
          .exactOptional(),
        months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [12] })
          .exactOptional(),
      }),
    )
    .output(OverdueBalancesSchema),
  getAnalyticsUsage: oc
    .route({
      method: 'GET',
      path: '/analytics/usage',
      tags: ['analytics'],
      summary: 'List usage',
      description:
        'Returns the usage billed by each billable metric, aggregated over the requested period and time granularity.\nThis is a premium feature. On a non-premium license the response always covers the last 30 days with a daily granularity, and only the `billable_metric_code` filter is applied.',
      successDescription: 'Usage',
    })
    .input(
      z.object({
        time_granularity: z
          .enum(['daily', 'weekly', 'monthly'])
          .default('daily')
          .meta({ examples: ['monthly'] })
          .exactOptional(),
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        from_date: z.iso
          .date()
          .meta({ examples: ['2023-11-01'] })
          .exactOptional(),
        to_date: z.iso
          .date()
          .meta({ examples: ['2023-11-30'] })
          .exactOptional(),
        customer_type: z
          .enum(['individual', 'company'])
          .meta({ examples: ['individual'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['ext-customer-123'] })
          .exactOptional(),
        customer_country: z
          .intersection(CountrySchema, z.any().meta({ examples: ['US'] }))
          .exactOptional(),
        external_subscription_id: z
          .string()
          .meta({ examples: ['ext-subscription-123'] })
          .exactOptional(),
        is_billable_metric_recurring: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        plan_code: z
          .string()
          .meta({ examples: ['plan-code-123'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['code1'] })
          .exactOptional(),
      }),
    )
    .output(UsagesSchema),
  getAppliedCoupons: oc
    .route({
      method: 'GET',
      path: '/applied_coupons',
      tags: ['coupons'],
      summary: 'List all applied coupons',
      description:
        'This endpoint is used to list all applied coupons. You can filter by coupon status and by customer.',
      successDescription: 'Applied Coupons',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        status: z
          .enum(['active', 'terminated'])
          .meta({ examples: ['active'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        'coupon_code[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] })
          .exactOptional(),
      }),
    )
    .output(AppliedCouponsPaginatedSchema),
  postAppliedCoupons: oc
    .route({
      method: 'POST',
      path: '/applied_coupons',
      tags: ['coupons'],
      summary: 'Apply a coupon to a customer',
      description:
        'This endpoint is used to apply a specific coupon to a customer, before or during a subscription.',
      successDescription: 'Coupon applied',
    })
    .input(AppliedCouponInputSchema)
    .output(AppliedCouponSchema),
  getBillableMetrics: oc
    .route({
      method: 'GET',
      path: '/billable_metrics',
      tags: ['billable_metrics'],
      summary: 'List all billable metrics',
      description:
        'This endpoint retrieves all existing billable metrics that represent pricing components of your application.',
      successDescription: 'List of billable metrics',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(BillableMetricsPaginatedSchema),
  postBillableMetrics: oc
    .route({
      method: 'POST',
      path: '/billable_metrics',
      tags: ['billable_metrics'],
      summary: 'Create a billable metric',
      description:
        'This endpoint creates a new billable metric representing a pricing component of your application.',
      successDescription: 'Billable metric created',
    })
    .input(BillableMetricCreateInputSchema)
    .output(BillableMetricSchema),
  postBillableMetricsEvaluateExpression: oc
    .route({
      method: 'POST',
      path: '/billable_metrics/evaluate_expression',
      tags: ['billable_metrics'],
      summary: 'Evaluate an expression for a billable metric',
      description:
        'This endpoint evaluates an expression against a test event. Use it to check an expression before you set it on a billable metric.',
      successDescription: 'Billable metric expression evaluation result',
    })
    .input(BillableMetricEvaluateExpressionInputSchema)
    .output(BillableMetricEvaluateExpressionResultSchema),
  getBillableMetricsCode: oc
    .route({
      method: 'GET',
      path: '/billable_metrics/{code}',
      tags: ['billable_metrics'],
      summary: 'Retrieve a billable metric',
      description:
        'This endpoint retrieves an existing billable metric that represents a pricing component of your application. The billable metric is identified by its unique code.',
      successDescription: 'Billable metric',
    })
    .input(z.object({ code: z.string().meta({ examples: ['storage'] }) }))
    .output(BillableMetricSchema),
  putBillableMetricsCode: oc
    .route({
      method: 'PUT',
      path: '/billable_metrics/{code}',
      tags: ['billable_metrics'],
      summary: 'Update a billable metric',
      description:
        'This endpoint updates an existing billable metric representing a pricing component of your application.\n\nOnce the billable metric is used by a plan charge, only `name`, `description` and `filters` are applied. The other fields are ignored.',
      successDescription: 'Billable metric updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['storage'] }),
        billable_metric: BillableMetricBaseInputSchema,
      }),
    )
    .output(BillableMetricSchema),
  deleteBillableMetricsCode: oc
    .route({
      method: 'DELETE',
      path: '/billable_metrics/{code}',
      tags: ['billable_metrics'],
      summary: 'Delete a billable metric',
      description:
        'This endpoint deletes an existing billable metric representing a pricing component of your application.',
      successDescription: 'Billable metric deleted',
    })
    .input(z.object({ code: z.string().meta({ examples: ['storage'] }) }))
    .output(BillableMetricSchema),
  getFeatures: oc
    .route({
      method: 'GET',
      path: '/features',
      tags: ['features'],
      summary: 'List all features',
      description:
        'This endpoint retrieves all existing features that represent entitlement components of your application.',
      successDescription: 'List of features',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['seats'] })
          .exactOptional(),
      }),
    )
    .output(FeaturesPaginatedSchema),
  postFeatures: oc
    .route({
      method: 'POST',
      path: '/features',
      tags: ['features'],
      summary: 'Create a feature',
      description:
        'This endpoint creates a new feature representing an entitlement component of your application.',
      successDescription: 'Feature created',
    })
    .input(FeatureCreateInputSchema)
    .output(FeatureSchema),
  getFeaturesCode: oc
    .route({
      method: 'GET',
      path: '/features/{code}',
      tags: ['features'],
      summary: 'Retrieve a feature',
      description:
        'This endpoint retrieves an existing feature that represents an entitlement component of your application. The feature is identified by its unique code.',
      successDescription: 'Feature',
    })
    .input(z.object({ code: z.string().meta({ examples: ['seats'] }) }))
    .output(FeatureSchema),
  putFeaturesCode: oc
    .route({
      method: 'PUT',
      path: '/features/{code}',
      tags: ['features'],
      summary: 'Update a feature',
      description:
        'This endpoint updates an existing feature representing an entitlement component of your application. Only the fields present in the payload are updated. Privileges are matched by their code, an unknown code adds a new privilege and a known one updates its name and adds the select options of the payload to the existing ones. The value type of an existing privilege cannot be changed. Privileges left out of the payload are kept, use the delete privilege endpoint to remove one.',
      successDescription: 'Feature updated',
    })
    .input(
      z.object({ code: z.string().meta({ examples: ['seats'] }), feature: FeatureBaseInputSchema }),
    )
    .output(FeatureSchema),
  deleteFeaturesCode: oc
    .route({
      method: 'DELETE',
      path: '/features/{code}',
      tags: ['features'],
      summary: 'Delete a feature',
      description:
        'This endpoint deletes an existing feature representing an entitlement component of your application. Deleting a feature will remove it from all plans and subscriptions.',
      successDescription: 'Feature deleted',
    })
    .input(z.object({ code: z.string().meta({ examples: ['seats'] }) }))
    .output(FeatureSchema),
  deleteFeaturesCodePrivilegesPrivilegeCode: oc
    .route({
      method: 'DELETE',
      path: '/features/{code}/privileges/{privilege_code}',
      tags: ['features'],
      summary: 'Delete a privilege',
      description:
        'This endpoint deletes a privilege from a feature. Deleting a privilege removes it from all plans and subscriptions.',
      successDescription: 'The feature without the deleted privilege.',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['seats'] }),
        privilege_code: z.string().meta({ examples: ['max_admins'] }),
      }),
    )
    .output(FeatureSchema),
  getCoupons: oc
    .route({
      method: 'GET',
      path: '/coupons',
      tags: ['coupons'],
      summary: 'List all coupons',
      description: 'This endpoint is used to list all existing coupons.',
      successDescription: 'Coupons',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(CouponsPaginatedSchema),
  postCoupons: oc
    .route({
      method: 'POST',
      path: '/coupons',
      tags: ['coupons'],
      summary: 'Create a coupon',
      description:
        'This endpoint is used to create a coupon that can be then attached to a customer to create a discount.',
      successDescription: 'Coupon created',
    })
    .input(CouponCreateInputSchema)
    .output(CouponSchema),
  getCouponsCode: oc
    .route({
      method: 'GET',
      path: '/coupons/{code}',
      tags: ['coupons'],
      summary: 'Retrieve a coupon',
      description: 'This endpoint is used to retrieve a specific coupon.',
      successDescription: 'Coupon',
    })
    .input(z.object({ code: z.string().meta({ examples: ['startup_deal'] }) }))
    .output(CouponSchema),
  putCouponsCode: oc
    .route({
      method: 'PUT',
      path: '/coupons/{code}',
      tags: ['coupons'],
      summary: 'Update a coupon',
      description:
        'This endpoint is used to update a coupon that can be then attached to a customer to create a discount.\n\nOnce the coupon has been applied to at least one customer, only `name`, `description`, `expiration` and `expiration_at` are updated. The other fields in the payload are ignored.',
      successDescription: 'Coupon updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup_deal'] }),
        coupon: CouponBaseInputSchema,
      }),
    )
    .output(CouponSchema),
  deleteCouponsCode: oc
    .route({
      method: 'DELETE',
      path: '/coupons/{code}',
      tags: ['coupons'],
      summary: 'Delete a coupon',
      description: 'This endpoint is used to delete a coupon.',
      successDescription: 'Coupon deleted',
    })
    .input(z.object({ code: z.string().meta({ examples: ['startup_deal'] }) }))
    .output(CouponSchema),
  getCreditNotes: oc
    .route({
      method: 'GET',
      path: '/credit_notes',
      tags: ['credit_notes'],
      summary: 'List all credit notes',
      description: 'This endpoint lists all existing credit notes.',
      successDescription: 'Credit notes',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        issuing_date_from: z.iso
          .date()
          .meta({ examples: ['2022-07-08'] })
          .exactOptional(),
        issuing_date_to: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['Jane'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        reason: z
          .enum([
            'product_unsatisfactory',
            'order_change',
            'order_cancellation',
            'fraudulent_charge',
            'duplicated_charge',
            'other',
          ])
          .exactOptional(),
        credit_status: z.enum(['available', 'consumed', 'voided']).exactOptional(),
        refund_status: z.enum(['pending', 'succeeded', 'failed']).exactOptional(),
        invoice_number: z
          .string()
          .meta({ examples: ['INV-001-002'] })
          .exactOptional(),
        purchase_order_number: z
          .string()
          .meta({ examples: ['PO-123'] })
          .exactOptional(),
        amount_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [9000] })
          .exactOptional(),
        amount_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100000] })
          .exactOptional(),
        'types[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['credit', 'refund', 'offset'])),
          )
          .meta({ examples: [['credit', 'refund']] })
          .exactOptional(),
        self_billed: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    )
    .output(CreditNotesPaginatedSchema),
  postCreditNotes: oc
    .route({
      method: 'POST',
      path: '/credit_notes',
      tags: ['credit_notes'],
      summary: 'Create a credit note',
      description:
        'This endpoint creates a new credit note.\nThis is a premium feature.\nA credit note cannot be issued on an invoice in a `pending` or `failed` status. In that case the endpoint returns a `405` error with the `invalid_type_or_status` code.',
      successDescription: 'Credit note created',
    })
    .input(CreditNoteCreateInputSchema)
    .output(CreditNoteExtendedSchema),
  getCreditNotesLagoId: oc
    .route({
      method: 'GET',
      path: '/credit_notes/{lago_id}',
      tags: ['credit_notes'],
      summary: 'Retrieve a credit note',
      description: 'This endpoint retrieves an existing credit note.',
      successDescription: 'Credit note',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(CreditNoteExtendedSchema),
  putCreditNotesLagoId: oc
    .route({
      method: 'PUT',
      path: '/credit_notes/{lago_id}',
      tags: ['credit_notes'],
      summary: 'Update a credit note',
      description: 'This endpoint updates an existing credit note.',
      successDescription: 'Credit note updated',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        credit_note: z.object({
          refund_status: z
            .enum(['pending', 'succeeded', 'failed'])
            .meta({
              description:
                'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
              examples: ['succeeded'],
            })
            .exactOptional(),
          metadata: MetadataInputSchema.meta({
            description:
              'Metadata to merge with the metadata already stored on the credit note. Keys that are not in the request are kept, new keys are added and existing keys are updated. To replace every key at once, use the credit note metadata endpoint.',
          }).exactOptional(),
        }),
      }),
    )
    .output(CreditNoteExtendedSchema),
  postCreditNotesLagoIdDownload: oc
    .route({
      method: 'POST',
      path: '/credit_notes/{lago_id}/download',
      tags: ['credit_notes'],
      summary: 'Download a credit note PDF',
      description:
        'This endpoint downloads the PDF of an existing credit note. Only `finalized` credit notes can be downloaded; any other credit note returns a `404` error.\nWhen the PDF has already been generated, the credit note object is returned and its `file_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the credit note object with its `file_url`.',
      successDescription: 'Credit note PDF',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(CreditNoteSchema),
  postCreditNotesLagoIdDownloadXml: oc
    .route({
      method: 'POST',
      path: '/credit_notes/{lago_id}/download_xml',
      tags: ['credit_notes'],
      summary: 'Download a credit note XML',
      description:
        'This endpoint downloads the e-invoicing XML document of an existing credit note. Only `finalized` credit notes can be downloaded; any other credit note returns a `404` error.\nWhen the XML has already been generated, the credit note object is returned and its `xml_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the credit note object with its `xml_url`.',
      successDescription: 'Credit note XML',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(CreditNoteSchema),
  postCreditNotesEstimate: oc
    .route({
      method: 'POST',
      path: '/credit_notes/estimate',
      tags: ['credit_notes'],
      summary: 'Estimate amounts for a new credit note',
      description:
        'This endpoint allows you to retrieve amounts for a new credit note creation.\nThis is a premium feature.\nAmounts cannot be estimated on an invoice in a `pending` or `failed` status. In that case the endpoint returns a `405` error with the `invalid_type_or_status` code.',
      successDescription: 'Credit note amounts',
    })
    .input(CreditNoteEstimateInputSchema)
    .output(CreditNoteEstimatedSchema),
  putCreditNotesLagoIdVoid: oc
    .route({
      method: 'PUT',
      path: '/credit_notes/{lago_id}/void',
      tags: ['credit_notes'],
      summary: 'Void available credit',
      description: 'This endpoint voids the available credit linked to a specific credit note.',
      successDescription: 'Credit note voided',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(CreditNoteExtendedSchema),
  postCreditNotesLagoIdMetadata: oc
    .route({
      method: 'POST',
      path: '/credit_notes/{lago_id}/metadata',
      tags: ['credit_notes'],
      summary: 'Replace credit note metadata',
      description:
        'This endpoint replaces all existing metadata on a credit note with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      successDescription: 'Credit note metadata replaced',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1f615414-ceb0-11f0-94bf-0f2d5b311aba'] }),
        metadata: MetadataInputSchema.exactOptional(),
      }),
    )
    .output(CreditNoteMetadataResponseSchema),
  deleteCreditNotesLagoIdMetadata: oc
    .route({
      method: 'DELETE',
      path: '/credit_notes/{lago_id}/metadata',
      tags: ['credit_notes'],
      summary: 'Delete all credit note metadata',
      description: 'This endpoint removes all metadata from a credit note.',
      successDescription: 'Credit note metadata deleted',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(CreditNoteMetadataResponseSchema),
  patchCreditNotesLagoIdMetadata: oc
    .route({
      method: 'PATCH',
      path: '/credit_notes/{lago_id}/metadata',
      tags: ['credit_notes'],
      summary: 'Merge credit note metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the credit note.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      successDescription: 'Credit note metadata merged',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        metadata: MetadataInputSchema.exactOptional(),
      }),
    )
    .output(CreditNoteMetadataResponseSchema),
  deleteCreditNotesLagoIdMetadataKey: oc
    .route({
      method: 'DELETE',
      path: '/credit_notes/{lago_id}/metadata/{key}',
      tags: ['credit_notes'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a credit note.',
      successDescription: 'Metadata key deleted',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        key: z.string().meta({ examples: ['external_id'] }),
      }),
    )
    .output(CreditNoteMetadataResponseSchema),
  getCustomers: oc
    .route({
      method: 'GET',
      path: '/customers',
      tags: ['customers'],
      summary: 'List all customers',
      description: 'This endpoint retrieves all existing customers.',
      successDescription: 'List of customers',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        'account_type[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['customer', 'partner'])),
          )
          .meta({ examples: [['customer', 'partner']] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['John Doe'] })
          .exactOptional(),
        'countries[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CountrySchema),
          )
          .meta({ examples: [['US', 'FR']] })
          .exactOptional(),
        'states[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['CA', 'Paris']] })
          .exactOptional(),
        'zipcodes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['10115', '75001']] })
          .exactOptional(),
        'currencies[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CurrencySchema),
          )
          .meta({ examples: [['USD', 'EUR']] })
          .exactOptional(),
        has_tax_identification_number: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'metadata[key]': z
          .string()
          .meta({ examples: ['value'] })
          .exactOptional(),
        customer_type: z
          .enum(['company', 'individual'])
          .meta({ examples: ['company'] })
          .exactOptional(),
        has_customer_type: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(CustomersPaginatedSchema),
  postCustomers: oc
    .route({
      method: 'POST',
      path: '/customers',
      tags: ['customers'],
      summary: 'Create a customer',
      description:
        'This endpoint creates a customer. When a customer with the same `external_id` already exists, it is updated instead, and only the fields present in the payload are changed.',
      successDescription: 'Customer created or updated',
    })
    .input(CustomerCreateInputSchema)
    .output(CustomerSchema),
  getCustomersExternalCustomerId: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}',
      tags: ['customers'],
      summary: 'Retrieve a customer',
      description: 'This endpoint retrieves an existing customer.',
      successDescription: 'Customer',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    )
    .output(CustomerSchema),
  deleteCustomersExternalCustomerId: oc
    .route({
      method: 'DELETE',
      path: '/customers/{external_customer_id}',
      tags: ['customers'],
      summary: 'Delete a customer',
      description: 'This endpoint deletes an existing customer.',
      successDescription: 'Customer deleted',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    )
    .output(CustomerSchema),
  getCustomersExternalCustomerIdAppliedCoupons: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/applied_coupons',
      tags: ['customers', 'coupons'],
      summary: "List all customer's applied coupons",
      description: 'This endpoint is used to list all applied coupons for a customer.',
      successDescription: 'Applied Coupons',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        status: z
          .enum(['active', 'terminated'])
          .meta({ examples: ['active'] })
          .exactOptional(),
        'coupon_code[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] })
          .exactOptional(),
      }),
    )
    .output(AppliedCouponsPaginatedSchema),
  deleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponId: oc
    .route({
      method: 'DELETE',
      path: '/customers/{external_customer_id}/applied_coupons/{applied_coupon_id}',
      tags: ['coupons', 'customers'],
      summary: 'Delete an applied coupon',
      description:
        'This endpoint is used to delete a specific coupon that has been applied to a customer.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        applied_coupon_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      }),
    )
    .output(AppliedCouponSchema),
  getCustomersExternalCustomerIdCreditNotes: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/credit_notes',
      tags: ['customers', 'credit_notes'],
      summary: "List all customer's credit notes",
      description: 'This endpoint lists all existing credit notes for a customer.',
      successDescription: 'Credit notes',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        issuing_date_from: z.iso
          .date()
          .meta({ examples: ['2022-07-08'] })
          .exactOptional(),
        issuing_date_to: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['Jane'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        reason: z
          .enum([
            'product_unsatisfactory',
            'order_change',
            'order_cancellation',
            'fraudulent_charge',
            'duplicated_charge',
            'other',
          ])
          .exactOptional(),
        credit_status: z.enum(['available', 'consumed', 'voided']).exactOptional(),
        refund_status: z.enum(['pending', 'succeeded', 'failed']).exactOptional(),
        invoice_number: z
          .string()
          .meta({ examples: ['INV-001-002'] })
          .exactOptional(),
        purchase_order_number: z
          .string()
          .meta({ examples: ['PO-123'] })
          .exactOptional(),
        amount_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [9000] })
          .exactOptional(),
        amount_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100000] })
          .exactOptional(),
        'types[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['credit', 'refund', 'offset'])),
          )
          .meta({ examples: [['credit', 'refund']] })
          .exactOptional(),
        self_billed: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    )
    .output(CreditNotesPaginatedSchema),
  getCustomersExternalCustomerIdInvoices: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/invoices',
      tags: ['customers', 'invoices'],
      summary: "List all customer's invoices",
      description: 'This endpoint is used for retrieving all invoices of a customer.',
      successDescription: 'Invoices',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        amount_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [9000] })
          .exactOptional(),
        amount_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100000] })
          .exactOptional(),
        issuing_date_from: z.iso
          .date()
          .meta({ examples: ['2022-07-08'] })
          .exactOptional(),
        issuing_date_to: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        status: z.enum(['draft', 'finalized', 'failed', 'pending', 'voided']).exactOptional(),
        'statuses[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['draft', 'finalized', 'failed', 'pending', 'voided'])),
          )
          .exactOptional(),
        payment_status: z.enum(['pending', 'failed', 'succeeded']).exactOptional(),
        'payment_statuses[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'failed', 'succeeded'])),
          )
          .exactOptional(),
        payment_overdue: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['Jane'] })
          .exactOptional(),
        payment_dispute_lost: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        invoice_type: z
          .enum([
            'subscription',
            'add_on',
            'credit',
            'one_off',
            'advance_charges',
            'progressive_billing',
          ])
          .exactOptional(),
        self_billed: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        partially_paid: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'settlements[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['payment', 'credit_note'])),
          )
          .meta({ examples: [['payment', 'credit_note']] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['acme_corp', 'foo_bar']] })
          .exactOptional(),
        'metadata[key]': z
          .string()
          .meta({ examples: ['someValue'] })
          .exactOptional(),
        purchase_order_number: z
          .string()
          .meta({ examples: ['PO-123'] })
          .exactOptional(),
      }),
    )
    .output(InvoicesPaginatedSchema),
  getCustomersExternalCustomerIdPayments: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/payments',
      tags: ['customers', 'payments'],
      summary: "List all customer's payments",
      description: 'This endpoint is used to list all payments of a customer',
      successDescription: 'Payments',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        invoice_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
      }),
    )
    .output(PaymentsPaginatedSchema),
  getCustomersExternalCustomerIdPaymentRequests: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/payment_requests',
      tags: ['customers', 'payment_requests'],
      summary: "List all customer's payment requests",
      description: 'This endpoint is used to list all existing payment requests of a customer.',
      successDescription: 'Payment requests',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        payment_status: z
          .enum(['pending', 'failed', 'succeeded'])
          .meta({ examples: ['pending'] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    )
    .output(PaymentRequestsPaginatedSchema),
  getCustomersExternalCustomerIdPortalUrl: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/portal_url',
      tags: ['customers'],
      summary: 'Get a customer portal URL',
      description:
        'Retrieves an embeddable link for displaying a customer portal.\n\nThis endpoint allows you to fetch the URL that can be embedded to provide customers access to a dedicated portal.\n\nThe portal lets the customer update their information and top up their wallets, so when API key permissions are enabled, the API key needs the `write` permission on `customer`.',
      successDescription: 'Portal URL',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    )
    .output(
      z.object({
        customer: z.object({
          portal_url: z
            .string()
            .meta({
              description: 'An embeddable link for displaying a customer portal',
              examples: ['https://app.lago.com/customer-portal/1234567890'],
            }),
        }),
      }),
    ),
  getCustomersExternalCustomerIdSubscriptions: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/subscriptions',
      tags: ['customers', 'subscriptions'],
      summary: "List all customer's subscriptions",
      description: 'This endpoint retrieves all active subscriptions for a customer.',
      successDescription: 'List of subscriptions',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ examples: ['subscription_premium'] })
          .exactOptional(),
        plan_code: z
          .string()
          .meta({ examples: ['premium'] })
          .exactOptional(),
        overridden: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'canceled', 'terminated', 'active', 'incomplete'])),
          )
          .meta({ examples: [['active', 'pending']] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionsPaginatedSchema),
  getCustomersExternalCustomerIdWallets: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/wallets',
      tags: ['wallets'],
      summary: "List all customer's wallets",
      description: 'This endpoint is used to list all wallets with prepaid credits of a customer.',
      successDescription: 'Wallets',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    )
    .output(WalletsPaginatedSchema),
  postCustomersExternalCustomerIdWallets: oc
    .route({
      method: 'POST',
      path: '/customers/{external_customer_id}/wallets',
      tags: ['wallets'],
      summary: 'Create a wallet',
      description:
        'This endpoint is used to create a wallet with prepaid credits. The customer comes from the path, so the body takes no `external_customer_id`.',
      successDescription: 'Wallet created',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet: WalletBaseInputSchema,
      }),
    )
    .output(WalletSchema),
  getCustomersExternalCustomerIdWalletsCode: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/wallets/{code}',
      tags: ['wallets'],
      summary: 'Retrieve a wallet',
      description: 'This endpoint is used to retrieve an existing wallet with prepaid credits.',
      successDescription: 'Wallet',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    )
    .output(WalletSchema),
  putCustomersExternalCustomerIdWalletsCode: oc
    .route({
      method: 'PUT',
      path: '/customers/{external_customer_id}/wallets/{code}',
      tags: ['wallets'],
      summary: 'Update a wallet',
      description:
        'This endpoint is used to update an existing wallet with prepaid credits. A terminated wallet cannot be updated and returns a `422` error.',
      successDescription: 'Wallet updated',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['wallet-code'] }),
        wallet: z.object({
          name: z
            .string()
            .nullable()
            .meta({ description: 'The name of the wallet.', examples: ['new_name'] })
            .exactOptional(),
          code: z
            .string()
            .nullable()
            .meta({ description: 'The code of the wallet.', examples: ['prepaid'] })
            .exactOptional(),
          priority: z
            .int()
            .min(1)
            .max(50)
            .meta({
              description:
                'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
              examples: [50],
            })
            .exactOptional(),
          expiration_at: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
              examples: ['2022-07-07T23:59:59Z'],
            })
            .exactOptional(),
          invoice_requires_successful_payment: z
            .boolean()
            .meta({
              description:
                'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
              examples: [false],
            })
            .exactOptional(),
          invoice_usage_on_expiration: z
            .boolean()
            .meta({
              description:
                'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
              examples: [false],
            })
            .exactOptional(),
          paid_top_up_min_amount_cents: z
            .int()
            .nullable()
            .meta({
              description: 'The minimum amount, in cents, of a single paid top-up transaction.',
              examples: [100],
            })
            .exactOptional(),
          paid_top_up_max_amount_cents: z
            .int()
            .nullable()
            .meta({
              description: 'The maximum amount, in cents, of a single paid top-up transaction.',
              examples: [1000],
            })
            .exactOptional(),
          billing_entity_code: z
            .string()
            .meta({
              description: 'The code of the billing entity associated with the wallet.',
              examples: ['default'],
            })
            .exactOptional(),
          purchase_order_number: z
            .string()
            .nullable()
            .meta({
              description:
                'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
              examples: ['PO-123'],
            })
            .exactOptional(),
          payment_term: z
            .xor([PaymentTermObjectSchema, z.null()])
            .meta({
              description:
                'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
            })
            .exactOptional(),
          invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
          recurring_transaction_rules: z
            .array(
              z
                .object({
                  lago_id: z
                    .uuid()
                    .meta({
                      description:
                        'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
                      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                    })
                    .exactOptional(),
                  trigger: z
                    .enum(['interval', 'threshold'])
                    .meta({
                      description: 'The trigger. Possible values are `interval` or `threshold`.',
                      examples: ['interval'],
                    }),
                  method: z
                    .enum(['fixed', 'target'])
                    .meta({
                      description:
                        'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                      examples: ['target'],
                    })
                    .exactOptional(),
                  interval: z
                    .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
                    .meta({
                      description:
                        'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                      examples: ['monthly'],
                    })
                    .exactOptional(),
                  threshold_credits: z
                    .string()
                    .regex(/^[0-9]+.?[0-9]*$/)
                    .meta({
                      description:
                        'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                      examples: ['20.0'],
                    })
                    .exactOptional(),
                  paid_credits: z
                    .string()
                    .regex(/^[0-9]+.?[0-9]*$/)
                    .nullable()
                    .meta({
                      description:
                        'The number of paid credits. Required only if there is no granted credits.',
                      examples: ['20.0'],
                    })
                    .exactOptional(),
                  granted_credits: z
                    .string()
                    .regex(/^[0-9]+.?[0-9]*$/)
                    .nullable()
                    .meta({
                      description:
                        'The number of free granted credits. Required only if there is no paid credits.',
                      examples: ['10.0'],
                    })
                    .exactOptional(),
                  grants_target_top_up: z
                    .boolean()
                    .nullable()
                    .meta({
                      description:
                        'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                      examples: [false],
                    })
                    .exactOptional(),
                  started_at: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({
                      description:
                        'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                      examples: ['2022-08-08T00:00:00Z'],
                    })
                    .exactOptional(),
                  expiration_at: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({
                      description:
                        'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                      examples: ['2023-09-30T23:59:59Z'],
                    })
                    .exactOptional(),
                  target_ongoing_balance: z
                    .string()
                    .regex(/^[0-9]+.?[0-9]*$/)
                    .meta({
                      description:
                        'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                      examples: ['200.0'],
                    })
                    .exactOptional(),
                  invoice_requires_successful_payment: z
                    .boolean()
                    .meta({
                      description:
                        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                      examples: [false],
                    })
                    .exactOptional(),
                  transaction_metadata: z
                    .array(
                      z.object({
                        key: z
                          .string()
                          .meta({ description: 'The unique identifier for the attribute.' })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ description: 'The value associated with the key.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                      examples: [
                        [
                          { key: 'example_key', value: 'example_value' },
                          { key: 'another_key', value: 'another_value' },
                        ],
                      ],
                    })
                    .exactOptional(),
                  transaction_name: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                      examples: ["Tokens for models 'high-fidelity-boost'"],
                    })
                    .exactOptional(),
                  purchase_order_number: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                      examples: ['PO-123'],
                    })
                    .exactOptional(),
                  ignore_paid_top_up_limits: z
                    .boolean()
                    .meta({
                      description:
                        'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                      examples: [false],
                    })
                    .exactOptional(),
                  invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
                  payment_method: PaymentMethodReferenceSchema.meta({
                    description:
                      'Optional payment method to use for processing recurring top-up payments.',
                  }).exactOptional(),
                })
                .meta({
                  description: 'Object that represents rule for wallet recurring transactions.',
                }),
            )
            .meta({
              description:
                'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
            })
            .exactOptional(),
          payment_method: PaymentMethodReferenceSchema.meta({
            description: 'Optional payment method to use for processing wallet top-up payments.',
          }).exactOptional(),
          applies_to: z
            .object({
              fee_types: z
                .array(WalletFeeTypeEnumSchema)
                .nullable()
                .meta({
                  description:
                    "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                  examples: [['charge']],
                })
                .exactOptional(),
              billable_metric_codes: z
                .array(z.string())
                .nullable()
                .meta({
                  description:
                    "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                  examples: [[]],
                })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description:
                'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
            })
            .exactOptional(),
          metadata: MetadataInputSchema.exactOptional(),
        }),
      }),
    )
    .output(WalletSchema),
  deleteCustomersExternalCustomerIdWalletsCode: oc
    .route({
      method: 'DELETE',
      path: '/customers/{external_customer_id}/wallets/{code}',
      tags: ['wallets'],
      summary: 'Terminate a wallet',
      description: 'This endpoint is used to terminate an existing wallet with prepaid credits.',
      successDescription: 'Wallet terminated',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    )
    .output(WalletSchema),
  postCustomersExternalCustomerIdWalletsWalletCodeMetadata: oc
    .route({
      method: 'POST',
      path: '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
      tags: ['wallets'],
      summary: 'Replace wallet metadata',
      description:
        'This endpoint replaces all existing metadata on a wallet with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      successDescription: 'Wallet metadata replaced',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        metadata: MetadataObjectSchema,
      }),
    )
    .output(WalletMetadataResponseSchema),
  deleteCustomersExternalCustomerIdWalletsWalletCodeMetadata: oc
    .route({
      method: 'DELETE',
      path: '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
      tags: ['wallets'],
      summary: 'Delete all wallet metadata',
      description: 'This endpoint removes all metadata from a wallet.',
      successDescription: 'Wallet metadata deleted',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    )
    .output(WalletMetadataResponseSchema),
  patchCustomersExternalCustomerIdWalletsWalletCodeMetadata: oc
    .route({
      method: 'PATCH',
      path: '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
      tags: ['wallets'],
      summary: 'Merge wallet metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the wallet.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      successDescription: 'Wallet metadata merged',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        metadata: MetadataObjectSchema,
      }),
    )
    .output(WalletMetadataResponseSchema),
  deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKey: oc
    .route({
      method: 'DELETE',
      path: '/customers/{external_customer_id}/wallets/{wallet_code}/metadata/{key}',
      tags: ['wallets'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a wallet.',
      successDescription: 'Metadata key deleted',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        key: z.string().meta({ examples: ['external_id'] }),
      }),
    )
    .output(WalletMetadataResponseSchema),
  getCustomersExternalCustomerIdWalletsWalletCodeAlerts: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
      tags: ['wallets'],
      summary: 'List wallet alerts',
      description: 'This endpoint enables the retrieval of all alerts for a wallet.',
      successDescription: 'Wallet alerts',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(WalletAlertsSchema),
  postCustomersExternalCustomerIdWalletsWalletCodeAlerts: oc
    .route({
      method: 'POST',
      path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
      tags: ['wallets'],
      summary: 'Create wallet alert(s)',
      description:
        'This endpoint allows you to create new alerts for a wallet. Send a single alert object wrapped in `alert` key to create one alert, or an array of alert objects wrapped in `alerts` key to create multiple alerts atomically.',
      successDescription: 'Wallet alert(s) created',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    )
    .output(z.xor([WalletAlertSchema, WalletAlertsSchema])),
  deleteCustomersExternalCustomerIdWalletsWalletCodeAlerts: oc
    .route({
      method: 'DELETE',
      path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
      tags: ['wallets'],
      summary: 'Delete all wallet alerts',
      description: 'This endpoint allows you to delete all alerts for a wallet.',
      successDescription: 'All wallet alerts deleted',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      }),
    ),
  getCustomersExternalCustomerIdWalletsWalletCodeAlertsCode: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
      tags: ['wallets'],
      summary: 'Retrieve a wallet alert',
      description: 'This endpoint enables the retrieval of a specific alert for a wallet.',
      successDescription: 'Wallet alert',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        code: z.string().meta({ examples: ['balance_threshold_alert'] }),
      }),
    )
    .output(WalletAlertSchema),
  putCustomersExternalCustomerIdWalletsWalletCodeAlertsCode: oc
    .route({
      method: 'PUT',
      path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
      tags: ['wallets'],
      summary: 'Update a wallet alert',
      description:
        'This endpoint allows you to update an existing alert for a wallet. A non-empty `thresholds` array replaces the whole set of thresholds on the alert. When `thresholds` is left out, or sent as an empty array, the thresholds already on the alert are kept. A threshold sent with a `code` it already had, and without `notify_on`, keeps the `notify_on` it had.',
      successDescription: 'Wallet alert updated',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        code: z.string().meta({ examples: ['balance_threshold_alert'] }),
        alert: z.intersection(
          AlertBaseInputSchema,
          z.object({
            code: z
              .string()
              .meta({
                description: 'Unique code used to identify the alert.',
                examples: ['wallet_balance_alert'],
              })
              .exactOptional(),
            name: z
              .string()
              .nullable()
              .meta({ description: 'The name of the alert.', examples: ['Wallet Balance Alert'] })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(WalletAlertSchema),
  deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCode: oc
    .route({
      method: 'DELETE',
      path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
      tags: ['wallets'],
      summary: 'Delete a wallet alert',
      description: 'This endpoint allows you to delete an existing alert for a wallet.',
      successDescription: 'Wallet alert deleted',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        wallet_code: z.string().meta({ examples: ['wallet-code'] }),
        code: z.string().meta({ examples: ['balance_threshold_alert'] }),
      }),
    )
    .output(WalletAlertSchema),
  getCustomersExternalCustomerIdCurrentUsage: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/current_usage',
      tags: ['customers'],
      summary: 'Retrieve customer current usage',
      description:
        'This endpoint enables the retrieval of the usage-based billing data for a customer within the current period.',
      successDescription: 'Customer usage',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
        apply_taxes: z
          .stringbool()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        charge_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
        charge_code: z
          .string()
          .meta({ examples: ['storage'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['storage'] })
          .exactOptional(),
        group: z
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
            z.record(z.string(), z.string()).meta({ examples: [{ cloud: 'aws' }] }),
          )
          .exactOptional(),
        filter_by_charge_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
        filter_by_charge_code: z
          .string()
          .meta({ examples: ['storage'] })
          .exactOptional(),
        filter_by_group: z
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
            z.record(z.string(), z.string()).meta({ examples: [{ cloud: 'aws' }] }),
          )
          .exactOptional(),
        full_usage: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
        filter_by_presentation: z
          .string()
          .meta({ examples: ['["engineering", "operations"]'] })
          .exactOptional(),
      }),
    )
    .output(CustomerUsageSchema),
  getCustomersExternalCustomerIdProjectedUsage: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/projected_usage',
      tags: ['customers'],
      summary: 'Retrieve customer current and projected usage',
      description:
        'This endpoint enables the retrieval of the usage-based billing data for a customer within the current period. It also returns the projected usage for the current period based on the current usage.',
      successDescription: 'Customer usage',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
        apply_taxes: z
          .stringbool()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
        charge_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
        charge_code: z
          .string()
          .meta({ examples: ['storage'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['storage'] })
          .exactOptional(),
        group: z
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
            z.record(z.string(), z.string()).meta({ examples: [{ cloud: 'aws' }] }),
          )
          .exactOptional(),
        filter_by_presentation: z
          .string()
          .meta({ examples: ['["engineering", "operations"]'] })
          .exactOptional(),
      }),
    )
    .output(CustomerProjectedUsageSchema),
  getCustomersExternalCustomerIdPastUsage: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/past_usage',
      tags: ['customers'],
      summary: 'Retrieve customer past usage',
      description:
        'This endpoint enables the retrieval of the usage-based billing data for a customer within past periods.',
      successDescription: 'Customer past usage',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
        billable_metric_code: z
          .string()
          .meta({ examples: ['cpu'] })
          .exactOptional(),
        periods_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
      }),
    )
    .output(CustomerPastUsageSchema),
  getCustomersExternalCustomerIdAttributedUsage: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/attributed_usage',
      tags: ['customers'],
      summary: 'Retrieve customer attributed usage',
      description:
        'This endpoint retrieves the usage of an active subscription broken down by the values of a usage attribution type, one level of the account tree at a time. Only charges whose billable metric uses the `count_agg` or `sum_agg` aggregation and is not recurring are included. By default, the usage covers the current billing period, narrowed to its last 31 days when the period is longer.',
      successDescription: 'Customer attributed usage',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
        group_by: z.string().meta({ examples: ['team'] }),
        filters: z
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
            z
              .record(
                z.string(),
                z.union([
                  z.string(),
                  z.preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  ),
                ]),
              )
              .meta({ examples: [{ department: 'rnd' }] }),
          )
          .exactOptional(),
        from_datetime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-04-01T00:00:00Z'] })
          .exactOptional(),
        to_datetime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-04-30T23:59:59Z'] })
          .exactOptional(),
        'charge_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['tokens']] })
          .exactOptional(),
        split_charge_code: z
          .string()
          .meta({ examples: ['tokens'] })
          .exactOptional(),
        split_filters_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(20000),
          )
          .default(0)
          .meta({ examples: [10] })
          .exactOptional(),
        search_term: z
          .string()
          .max(100)
          .meta({ examples: ['eng'] })
          .exactOptional(),
        basis: z
          .enum(['units', 'amount'])
          .default('units')
          .meta({ examples: ['amount'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(AttributedUsageSchema),
  postCustomersExternalCustomerIdCheckoutUrl: oc
    .route({
      method: 'POST',
      path: '/customers/{external_customer_id}/checkout_url',
      tags: ['customers'],
      summary: 'Generate a Customer Payment Provider Checkout URL',
      description: 'This endpoint regenerates the Payment Provider Checkout URL of a Customer.',
      successDescription: 'Customer Checkout URL',
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    )
    .output(z.object({ customer: CustomerCheckoutUrlSchema })),
  getCustomersExternalCustomerIdPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/customers/{external_customer_id}/payment_methods',
      tags: ['payment_methods'],
      summary: 'List all customer payment methods',
      description: 'This endpoint retrieves all payment methods of a customer.',
      successDescription: "List of customer's payment methods",
    })
    .input(
      z.object({
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(PaymentMethodsPaginatedSchema),
  putCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefault: oc
    .route({
      method: 'PUT',
      path: '/customers/{external_customer_id}/payment_methods/{lago_id}/set_as_default',
      tags: ['payment_methods'],
      summary: 'Set the payment method as default',
      description:
        "This endpoint sets a payment method as the customer's default one. It is the payment method Lago uses when a payment is triggered without an explicit one. Any other default payment method of the customer is unset.",
      successDescription: 'Payment method set as default',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    )
    .output(PaymentMethodSchema),
  deleteCustomersExternalCustomerIdPaymentMethodsLagoId: oc
    .route({
      method: 'DELETE',
      path: '/customers/{external_customer_id}/payment_methods/{lago_id}',
      tags: ['payment_methods'],
      summary: 'Delete a payment method',
      description: 'This endpoint deletes a specific payment method for a customer.',
      successDescription: 'Payment method deleted',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    )
    .output(PaymentMethodSchema),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['events'],
      summary: 'List all events',
      description: 'This endpoint is used for retrieving all events.',
      successDescription: 'Events',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_subscription_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        code: z
          .string()
          .meta({ examples: ['event-123'] })
          .exactOptional(),
        timestamp_from_started_at: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        timestamp_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-08-08T00:00:00Z'] })
          .exactOptional(),
        timestamp_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-08-08T00:00:00Z'] })
          .exactOptional(),
      }),
    )
    .output(EventsPaginatedSchema),
  postEvents: oc
    .route({
      method: 'POST',
      path: '/events',
      tags: ['events'],
      summary: 'Send a usage event',
      description:
        'This endpoint is used for transmitting a usage measurement event to a subscription.',
      successDescription: 'Event',
    })
    .input(EventInputSchema)
    .output(EventCreatedSchema),
  postEventsBatch: oc
    .route({
      method: 'POST',
      path: '/events/batch',
      tags: ['events'],
      summary: 'Batch multiple events',
      description:
        'This endpoint can be used to send a batch of usage records. Each request must include at least one event and may include up to 100 events.',
      successDescription: 'Event received',
    })
    .input(EventBatchInputSchema)
    .output(EventsCreatedSchema),
  postEventsEstimateFees: oc
    .route({
      method: 'POST',
      path: '/events/estimate_fees',
      tags: ['events'],
      summary: 'Estimate fees for a pay in advance charge',
      description:
        'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance charges',
      successDescription: 'Fees estimate',
    })
    .input(EventEstimateFeesInputSchema)
    .output(FeesSchema),
  postEventsEstimateInstantFees: oc
    .route({
      method: 'POST',
      path: '/events/estimate_instant_fees',
      tags: ['events'],
      summary: 'Estimate instant fees for a pay in advance charge',
      description:
        'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance standard or percentage charges',
      successDescription: 'Fees estimate',
    })
    .input(EventEstimateInstantFeesInputSchema)
    .output(FeesEstimateSchema),
  postEventsBatchEstimateInstantFees: oc
    .route({
      method: 'POST',
      path: '/events/batch_estimate_instant_fees',
      tags: ['events'],
      summary: 'Batch estimate instant fees for a pay in advance charge',
      description:
        'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance standard or percentage charges',
      successDescription: 'Fees estimate',
    })
    .input(EventBatchEstimateInstantFeesInputSchema)
    .output(FeesEstimateSchema),
  getEventsTransactionId: oc
    .route({
      method: 'GET',
      path: '/events/{transaction_id}',
      tags: ['events'],
      summary: 'Retrieve a specific event',
      description:
        'This endpoint is used for retrieving a specific usage measurement event that has been sent to a subscription.\n\nNote that transaction_id is unique per external_subscription_id so multiple subscriptions can share the same transaction_id. This endpoint will only return the first event found with the given transaction_id.\n\nWARNING: If your Lago organization is configured to use the ClickHouse-based event pipeline, multiple events can share the same `transaction_id` (with different timestamps). This endpoint will only return the first event found.\n',
      successDescription: 'Event',
    })
    .input(z.object({ transaction_id: z.string().meta({ examples: ['transaction_1234567890'] }) }))
    .output(EventSchema),
  getFees: oc
    .route({
      method: 'GET',
      path: '/fees',
      tags: ['fees'],
      summary: 'List all fees',
      description:
        'This endpoint is used for retrieving all fees that have been issued. Fees are returned from the oldest to the most recent.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        external_subscription_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        event_transaction_id: z
          .string()
          .meta({ examples: ['et_12345678'] })
          .exactOptional(),
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        fee_type: z
          .enum(['charge', 'fixed_charge', 'add_on', 'subscription', 'credit', 'commitment'])
          .meta({ examples: ['charge'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['bm_code'] })
          .exactOptional(),
        payment_status: z
          .enum(['pending', 'succeeded', 'failed', 'refunded'])
          .meta({ examples: ['succeeded'] })
          .exactOptional(),
        created_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        created_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        succeeded_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        succeeded_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        failed_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        failed_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        refunded_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        refunded_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
      }),
    )
    .output(FeesPaginatedSchema),
  getFeesLagoId: oc
    .route({
      method: 'GET',
      path: '/fees/{lago_id}',
      tags: ['fees'],
      summary: 'Retrieve a specific fee',
      description: 'This endpoint is used for retrieving a specific fee that has been issued.',
      successDescription: 'Fee',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(FeeSchema),
  putFeesLagoId: oc
    .route({
      method: 'PUT',
      path: '/fees/{lago_id}',
      tags: ['fees'],
      summary: 'Update a fee',
      description:
        'This endpoint is used for updating the payment status of a specific fee. Only a fee that is not attached to an invoice can be updated; once the fee is on an invoice, its payment status follows the invoice and the endpoint returns a `405` error.',
      successDescription: 'Fee updated',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        fee: z.object({
          payment_status: z
            .enum(['pending', 'succeeded', 'failed', 'refunded'])
            .meta({
              description:
                'The payment status of the fee. Possible values are `pending`, `succeeded`, `failed` or `refunded`.',
              examples: ['succeeded'],
            }),
        }),
      }),
    )
    .output(FeeSchema),
  deleteFeesLagoId: oc
    .route({
      method: 'DELETE',
      path: '/fees/{lago_id}',
      tags: ['fees'],
      summary: 'Delete a fee',
      description:
        'This endpoint is used for deleting a specific fee that has not yet been invoiced',
      successDescription: 'Fee deleted',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(FeeSchema),
  getInvoices: oc
    .route({
      method: 'GET',
      path: '/invoices',
      tags: ['invoices'],
      summary: 'List all invoices',
      description: 'This endpoint is used for retrieving all invoices.',
      successDescription: 'Invoices',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        amount_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [9000] })
          .exactOptional(),
        amount_to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [100000] })
          .exactOptional(),
        issuing_date_from: z.iso
          .date()
          .meta({ examples: ['2022-07-08'] })
          .exactOptional(),
        issuing_date_to: z.iso
          .date()
          .meta({ examples: ['2022-08-09'] })
          .exactOptional(),
        status: z.enum(['draft', 'finalized', 'failed', 'pending', 'voided']).exactOptional(),
        'statuses[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['draft', 'finalized', 'failed', 'pending', 'voided'])),
          )
          .exactOptional(),
        payment_status: z.enum(['pending', 'failed', 'succeeded']).exactOptional(),
        'payment_statuses[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'failed', 'succeeded'])),
          )
          .exactOptional(),
        payment_overdue: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['Jane'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        payment_dispute_lost: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        partially_paid: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'settlements[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['payment', 'credit_note'])),
          )
          .meta({ examples: [['payment', 'credit_note']] })
          .exactOptional(),
        invoice_type: z
          .enum([
            'subscription',
            'add_on',
            'credit',
            'one_off',
            'advance_charges',
            'progressive_billing',
          ])
          .exactOptional(),
        self_billed: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['acme_corp', 'foo_bar']] })
          .exactOptional(),
        'metadata[key]': z
          .string()
          .meta({ examples: ['someValue'] })
          .exactOptional(),
        purchase_order_number: z
          .string()
          .meta({ examples: ['PO-123'] })
          .exactOptional(),
      }),
    )
    .output(InvoicesPaginatedSchema),
  postInvoices: oc
    .route({
      method: 'POST',
      path: '/invoices',
      tags: ['invoices'],
      summary: 'Create a one-off invoice',
      description: 'This endpoint is used for issuing a one-off invoice.',
      successDescription: 'Invoice created',
    })
    .input(InvoiceOneOffCreateInputSchema)
    .output(InvoiceSchema),
  getInvoicesLagoId: oc
    .route({
      method: 'GET',
      path: '/invoices/{lago_id}',
      tags: ['invoices'],
      summary: 'Retrieve an invoice',
      description: 'This endpoint is used for retrieving a specific invoice that has been issued.',
      successDescription: 'Invoice',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema),
  putInvoicesLagoId: oc
    .route({
      method: 'PUT',
      path: '/invoices/{lago_id}',
      tags: ['invoices'],
      summary: 'Update an invoice',
      description:
        'This endpoint is used for updating an existing invoice. A voided invoice cannot be updated and returns a `405` error.',
      successDescription: 'Invoice updated',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        invoice: z.object({
          payment_status: z
            .enum(['pending', 'succeeded', 'failed'])
            .meta({
              description:
                'The payment status of the invoice. Possible values are `pending`, `failed` or `succeeded`.',
              examples: ['succeeded'],
            })
            .exactOptional(),
          metadata: z
            .array(
              z.object({
                id: z
                  .uuid()
                  .meta({
                    description:
                      'The metadata object identifier. Only required when updating existing metadata.',
                    examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  })
                  .exactOptional(),
                key: z
                  .string()
                  .meta({
                    description: 'The key in the key-value pair of the metadata.',
                    examples: ['digital_ref_id'],
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .max(140)
                  .meta({
                    description:
                      'The value in the key-value pair of the metadata (140 characters max).',
                    examples: ['INV-0123456-98765'],
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      }),
    )
    .output(InvoiceSchema),
  deleteInvoicesLagoId: oc
    .route({
      method: 'DELETE',
      path: '/invoices/{lago_id}',
      tags: ['invoices'],
      summary: 'Delete a draft invoice',
      description:
        'This endpoint is used for permanently deleting a `draft` invoice. Deleting a draft invoice removes it entirely: it never becomes accounts receivable, consumes no invoice number, and disappears from every list, export, and analytics surface. Only invoices in the `draft` status can be deleted; for a `finalized` invoice, void it instead.',
      successDescription: 'Invoice deleted',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema),
  postInvoicesLagoIdDownload: oc
    .route({
      method: 'POST',
      path: '/invoices/{lago_id}/download',
      tags: ['invoices'],
      summary: 'Download an invoice PDF',
      description:
        'This endpoint is used for downloading a specific invoice PDF document. Only `finalized` invoices can be downloaded; any other invoice returns a `404` error.\nWhen the PDF has already been generated, the invoice object is returned and its `file_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the invoice object with its `file_url`.',
      successDescription: 'Invoice PDF',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema),
  postInvoicesLagoIdDownloadXml: oc
    .route({
      method: 'POST',
      path: '/invoices/{lago_id}/download_xml',
      tags: ['invoices'],
      summary: 'Download an invoice XML',
      description:
        'This endpoint is used for downloading the e-invoicing XML document of a specific invoice. Only `finalized` invoices can be downloaded; any other invoice returns a `404` error.\nWhen the XML has already been generated, the invoice object is returned and its `xml_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the invoice object with its `xml_url`.',
      successDescription: 'Invoice XML',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema),
  putInvoicesLagoIdFinalize: oc
    .route({
      method: 'PUT',
      path: '/invoices/{lago_id}/finalize',
      tags: ['invoices'],
      summary: 'Finalize a draft invoice',
      description: 'This endpoint is used for finalizing a draft invoice.',
      successDescription: 'Invoice finalized',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema),
  postInvoicesLagoIdLoseDispute: oc
    .route({
      method: 'POST',
      path: '/invoices/{lago_id}/lose_dispute',
      tags: ['invoices'],
      summary: 'Mark an invoice payment dispute as lost',
      description: "This endpoint is used for setting invoice's payment dispute as lost.",
      successDescription: 'Invoice payment dispute lost',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema),
  putInvoicesLagoIdRefresh: oc
    .route({
      method: 'PUT',
      path: '/invoices/{lago_id}/refresh',
      tags: ['invoices'],
      summary: 'Refresh a draft invoice',
      description: 'This endpoint is used for refreshing a draft invoice.',
      successDescription: 'Invoice refreshed',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema),
  postInvoicesLagoIdRetry: oc
    .route({
      method: 'POST',
      path: '/invoices/{lago_id}/retry',
      tags: ['invoices'],
      summary: 'Retry generation of a failed invoice',
      description: 'This endpoint is used for retrying to generate a failed invoice.',
      successDescription: 'Invoice generation has been retried',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema),
  postInvoicesLagoIdPaymentUrl: oc
    .route({
      method: 'POST',
      path: '/invoices/{lago_id}/payment_url',
      tags: ['invoices'],
      summary: 'Generate a payment URL',
      description: 'This endpoint generates a checkout link for a specific invoice.',
      successDescription: 'Payment URL has been generated',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoicePaymentUrlSchema),
  postInvoicesPreview: oc
    .route({
      method: 'POST',
      path: '/invoices/preview',
      tags: ['invoices'],
      summary: 'Create an invoice preview',
      description:
        "This endpoint is used for generating invoice preview. This is a premium feature. Previewing existing subscriptions also needs the invoice preview premium integration; without it the request fails with a `405` and the error code `premium_integration_missing`.\n\nThe payment due date of the preview follows the resolved payment term: the subscription's, then the customer's, then the billing entity's, defaulting to `due_on_receipt`. When several subscriptions are previewed, they must resolve to terms giving the same due date, as subscriptions with different terms are billed on separate invoices; otherwise the request fails with a `422` and the error code `subscription_payment_terms_do_not_match`.\n",
      successDescription: 'Invoice preview created',
    })
    .input(InvoicePreviewInputSchema)
    .output(InvoiceSchema),
  postInvoicesLagoIdRetryPayment: oc
    .route({
      method: 'POST',
      path: '/invoices/{lago_id}/retry_payment',
      tags: ['invoices'],
      summary: 'Retry an invoice payment',
      description: 'This endpoint resends an invoice for collection and retry a payment.',
      successDescription: 'Invoice payment retried',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        payment_method: PaymentMethodReferenceSchema.exactOptional(),
      }),
    ),
  postInvoicesLagoIdVoid: oc
    .route({
      method: 'POST',
      path: '/invoices/{lago_id}/void',
      tags: ['invoices'],
      summary: 'Void an invoice',
      description:
        'This endpoint is used for voiding an invoice.\n• When no body parameters are provided, the invoice can be voided only if it is in a `finalized` status and its payment status is NOT `succeeded`.\n• When `generate_credit_note` is provided (optionally with `refund_amount` and/or `credit_amount`), this validation is bypassed: the invoice is forcibly voided and a credit note is generated. If the specified refund/credit amounts do not cover the full invoice total, the remainder is issued on a second credit note that is created and immediately voided.',
      successDescription: 'Invoice voided',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        generate_credit_note: z
          .boolean()
          .meta({
            description: 'Set to `true` to force voiding the invoice and generate a credit note.',
            examples: [true],
          })
          .exactOptional(),
        refund_amount: z
          .int()
          .min(0)
          .meta({
            description:
              'Portion of the invoice amount (in cents) to be refunded to the customer in the generated credit note.',
            examples: [2000],
          })
          .exactOptional(),
        credit_amount: z
          .int()
          .min(0)
          .meta({
            description:
              "Portion of the invoice amount (in cents) to be credited to the customer's balance in the generated credit note.",
            examples: [1150],
          })
          .exactOptional(),
      }),
    )
    .output(InvoiceSchema),
  getOrderForms: oc
    .route({
      method: 'GET',
      path: '/order_forms',
      tags: ['order_forms'],
      summary: 'List all order forms',
      description:
        'This endpoint is used to list all existing order forms.\nThis is a premium feature.',
      successDescription: 'Order forms',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['generated', 'signed', 'expired', 'voided'])),
          )
          .exactOptional(),
        'customer_id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        'number[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['OF-2026-0001', 'OF-2026-0002']] })
          .exactOptional(),
        'quote_number[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['QT-2026-0001']] })
          .exactOptional(),
        'owner_id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['OF-2026'] })
          .exactOptional(),
        created_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00Z'] })
          .exactOptional(),
        created_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59Z'] })
          .exactOptional(),
        expires_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00Z'] })
          .exactOptional(),
        expires_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59Z'] })
          .exactOptional(),
      }),
    )
    .output(OrderFormsPaginatedSchema),
  getOrderFormsLagoId: oc
    .route({
      method: 'GET',
      path: '/order_forms/{lago_id}',
      tags: ['order_forms'],
      summary: 'Retrieve an order form',
      description: 'This endpoint retrieves a specific order form.\nThis is a premium feature.',
      successDescription: 'Order form',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(OrderFormSchema),
  postOrderFormsLagoIdMarkAsSigned: oc
    .route({
      method: 'POST',
      path: '/order_forms/{lago_id}/mark_as_signed',
      tags: ['order_forms'],
      summary: 'Mark an order form as signed',
      description:
        "This endpoint records the customer's signature on an order form, and creates the order that carries the quoted deal out.\nOnly a `generated` order form can be signed, so a `422` is returned once the order form has been signed, has expired or has been voided.\nAn `execute_at` landing on or after the day the quoted deal stops being executable is rejected as well, so the order can never be scheduled past the term it bills.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.",
      successDescription: 'Order form marked as signed',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        order_form: z
          .object({
            signed_document: z
              .string()
              .meta({
                description:
                  'The document signed by the customer, as a base64 data URI (`data:<content_type>;base64,<data>`). Accepted content types are `application/pdf`, `image/jpeg` and `image/png`, for a maximum of 10 MB. Once attached, it is exposed as `signed_document_url` on the order form.',
                examples: ['data:application/pdf;base64,JVBERi0xLjQKJcfs...'],
              })
              .exactOptional(),
            execution_mode: OrderExecutionModeEnumSchema.meta({
              description:
                'How the order created from the order form is carried out. It becomes mandatory as soon as `execute_at` is provided.',
            }).exactOptional(),
            execute_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The date and time in UTC (ISO 8601) when Lago executes the order created from the order form. It must be in the future, requires `execution_mode` to be set, and must fall strictly before the day the quoted deal stops being executable, otherwise signing is rejected with a `422`. When it is omitted, the order is created but not scheduled, and waits to be executed on demand.',
                examples: ['2026-07-01T00:00:00Z'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OrderFormSchema),
  postOrderFormsLagoIdVoid: oc
    .route({
      method: 'POST',
      path: '/order_forms/{lago_id}/void',
      tags: ['order_forms'],
      summary: 'Void an order form',
      description:
        'This endpoint voids an order form, with the `manual` reason, and cascades to the quote version it was generated from, which is voided with the `cascade_of_voided` reason.\nOnly a `generated` order form can be voided, so a `422` is returned once the order form has been signed, has expired or has already been voided.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
      successDescription: 'Order form voided',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(OrderFormSchema),
  getOrders: oc
    .route({
      method: 'GET',
      path: '/orders',
      tags: ['orders'],
      summary: 'List all orders',
      description: 'This endpoint is used to list all existing orders.\nThis is a premium feature.',
      successDescription: 'Orders',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['created', 'executed', 'failed'])),
          )
          .exactOptional(),
        'order_type[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['subscription_creation', 'subscription_amendment', 'one_off'])),
          )
          .exactOptional(),
        'execution_mode[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['execute_in_lago', 'order_only'])),
          )
          .exactOptional(),
        'customer_id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        'number[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['OR-2026-0001', 'OR-2026-0002']] })
          .exactOptional(),
        'order_form_number[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['OF-2026-0001']] })
          .exactOptional(),
        'quote_number[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['QT-2026-0001']] })
          .exactOptional(),
        'owner_id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['OR-2026'] })
          .exactOptional(),
        executed_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-01-01T00:00:00Z'] })
          .exactOptional(),
        executed_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-12-31T23:59:59Z'] })
          .exactOptional(),
      }),
    )
    .output(OrdersPaginatedSchema),
  getOrdersLagoId: oc
    .route({
      method: 'GET',
      path: '/orders/{lago_id}',
      tags: ['orders'],
      summary: 'Retrieve an order',
      description:
        'This endpoint retrieves a specific order, along with the `billing_snapshot` its execution applies and the `execution_record` of what it produced.\nThis is a premium feature.',
      successDescription: 'Order',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(OrderSchema),
  postOrdersLagoIdExecute: oc
    .route({
      method: 'POST',
      path: '/orders/{lago_id}/execute',
      tags: ['orders'],
      summary: 'Execute an order',
      description:
        "This endpoint carries out an order on demand, without waiting for its `execute_at` schedule. It runs synchronously, so the response carries the resulting status and, when the execution fails, the reason it failed.\nAn `execute_in_lago` order applies the quoted deal, creating the subscriptions, coupons, wallets or one-off invoice it describes; an `order_only` order is simply marked as executed. What the execution produced is listed in `execution_record`.\nExecuting is idempotent: an order that has already been executed is returned untouched. An order whose previous execution failed is executed again, and a `422` is returned when the order carries no execution mode and none is provided in the body.\nRestating an `execution_mode` that differs from the one stored on the order updates it first, which only succeeds while the order is still `created`: a `failed` order can be retried, but not switched to another mode. That update also re-validates the order's own `execute_at` against the day the quoted deal stops being executable, so a `422` is possible even though no date was sent. An order carrying no `execute_at` is not bounded that way, and a deal whose term has passed then only fails when the execution runs.\nA `404` is not limited to an unknown order: when the execution cannot find a catalog record the quote pinned, such as a deleted plan, charge, coupon or the subscription being amended, the missing resource is reported as a `404` and the order is left `failed`.\nConcurrency is reported two ways. A mode change losing the race on the quote comes back as a `422` validation error, while the execution itself losing it comes back as a `422` carrying a lock code, because a scheduled execution relies on that error to be retried.\nThis is a premium feature.",
      successDescription: 'Order executed',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        order: z
          .object({
            execution_mode: OrderExecutionModeEnumSchema.meta({
              description:
                'How the order is carried out. It is only persisted when it differs from the mode already stored on the order, so restating the current mode never fails. Changing the mode of an order that has already been executed is rejected.',
            }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OrderSchema),
  getOrganizations: oc
    .route({
      method: 'GET',
      path: '/organizations',
      tags: ['organizations'],
      summary: 'Retrieve your organization',
      description: "This endpoint retrieves your own organization's settings.",
      successDescription: 'Organization',
    })
    .output(OrganizationSchema),
  putOrganizations: oc
    .route({
      method: 'PUT',
      path: '/organizations',
      tags: ['organizations'],
      summary: 'Update your organization',
      description:
        "This endpoint is used to update your own organization's settings. The same payload is also applied to the default billing entity of your organization.",
      successDescription: 'Successful response',
    })
    .input(OrganizationUpdateInputSchema)
    .output(OrganizationSchema),
  getPaymentReceipts: oc
    .route({
      method: 'GET',
      path: '/payment_receipts',
      tags: ['payment_receipts'],
      summary: 'List all payment receipts',
      description:
        'This endpoint is used to list all existing payment receipts. Payment receipts are ordered by creation date, from the most recent to the oldest.',
      successDescription: 'Payment receipts',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        invoice_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
      }),
    )
    .output(PaymentReceiptsPaginatedSchema),
  getPaymentReceiptsLagoId: oc
    .route({
      method: 'GET',
      path: '/payment_receipts/{lago_id}',
      tags: ['payment_receipts'],
      summary: 'Retrieve a payment receipt',
      description: 'This endpoint retrieves a specific payment receipt.',
      successDescription: 'Payment receipt',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }) }),
    )
    .output(PaymentReceiptSchema),
  getPaymentRequests: oc
    .route({
      method: 'GET',
      path: '/payment_requests',
      tags: ['payment_requests'],
      summary: 'List all payment requests',
      description: 'This endpoint is used to list all existing payment requests.',
      successDescription: 'Payment requests',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        payment_status: z
          .enum(['pending', 'failed', 'succeeded'])
          .meta({ examples: ['pending'] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    )
    .output(PaymentRequestsPaginatedSchema),
  postPaymentRequests: oc
    .route({
      method: 'POST',
      path: '/payment_requests',
      tags: ['payment_requests'],
      summary: 'Create a payment request',
      description:
        'This endpoint is used to create a payment request to collect the payment of the overdue invoices of a customer.\nThis is a premium feature.',
      successDescription: 'Payment request created',
    })
    .input(PaymentRequestCreateInputSchema)
    .output(PaymentRequestSchema),
  getPaymentRequestsLagoId: oc
    .route({
      method: 'GET',
      path: '/payment_requests/{lago_id}',
      tags: ['payment_requests'],
      summary: 'Retrieve a payment request',
      description: 'This endpoint retrieves a specific payment request by its ID.',
      successDescription: 'Payment request details',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }) }),
    )
    .output(PaymentRequestSchema),
  getPayments: oc
    .route({
      method: 'GET',
      path: '/payments',
      tags: ['payments'],
      summary: 'List all payments',
      description: 'This endpoint is used to list all payments',
      successDescription: 'Payments',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        invoice_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
      }),
    )
    .output(PaymentsPaginatedSchema),
  postPayments: oc
    .route({
      method: 'POST',
      path: '/payments',
      tags: ['payments'],
      summary: 'Create a payment',
      description: 'This endpoint is used to create a manual payment',
      successDescription: 'Payment created',
    })
    .input(PaymentCreateInputSchema)
    .output(PaymentSchema),
  getPaymentsLagoId: oc
    .route({
      method: 'GET',
      path: '/payments/{lago_id}',
      tags: ['payments'],
      summary: 'Retrieve a payment',
      description: 'This endpoint retrieves a specific payment by its ID.',
      successDescription: 'Payment details',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }) }),
    )
    .output(PaymentSchema),
  getPlans: oc
    .route({
      method: 'GET',
      path: '/plans',
      tags: ['plans'],
      summary: 'List all plans',
      description: 'This endpoint retrieves all existing plans.',
      successDescription: 'Plans',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(PlansPaginatedSchema),
  postPlans: oc
    .route({
      method: 'POST',
      path: '/plans',
      tags: ['plans'],
      summary: 'Create a plan',
      description:
        'This endpoint creates a plan with subscription and usage-based charges. It supports flexible billing cadence (in-advance or in-arrears) and allows for both recurring and metered charges.',
      successDescription: 'Plan created',
    })
    .input(PlanCreateInputSchema)
    .output(PlanSchema),
  getPlansCode: oc
    .route({
      method: 'GET',
      path: '/plans/{code}',
      tags: ['plans'],
      summary: 'Retrieve a plan',
      description: 'This endpoint retrieves a specific plan.',
      successDescription: 'Plan',
    })
    .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
    .output(PlanSchema),
  putPlansCode: oc
    .route({
      method: 'PUT',
      path: '/plans/{code}',
      tags: ['plans'],
      summary: 'Update a plan',
      description:
        'This endpoint updates a specific plan with subscription and usage-based charges. It supports flexible billing cadence (in-advance or in-arrears) and allows for both recurring and metered charges.',
      successDescription: 'Plan updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        plan: z.object({
          name: z
            .string()
            .meta({ description: 'The name of the plan.', examples: ['Startup'] })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .nullable()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
              examples: ['Startup plan'],
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
              examples: ['startup'],
            })
            .exactOptional(),
          interval: z
            .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
            .meta({
              description:
                'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
              examples: ['monthly'],
            })
            .exactOptional(),
          description: z
            .string()
            .nullable()
            .meta({
              description: 'The description on the plan.',
              examples: ['Plan for early stage startups.'],
            })
            .exactOptional(),
          amount_cents: z
            .int()
            .meta({
              description:
                'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
              examples: [10000],
            })
            .exactOptional(),
          amount_currency: CurrencySchema.meta({
            description:
              "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
            examples: ['USD'],
          }).exactOptional(),
          trial_period: z
            .number()
            .nullable()
            .meta({
              description:
                'The duration in days during which the base cost of the plan is offered for free.',
              examples: [5],
            })
            .exactOptional(),
          pay_in_advance: z
            .boolean()
            .meta({
              description:
                'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
              examples: [true],
            })
            .exactOptional(),
          bill_charges_monthly: z
            .boolean()
            .nullable()
            .meta({
              description:
                "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
              examples: [null],
            })
            .exactOptional(),
          bill_fixed_charges_monthly: z
            .boolean()
            .nullable()
            .meta({
              description:
                "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
              examples: [null],
            })
            .exactOptional(),
          tax_codes: TaxCodesSchema.exactOptional(),
          minimum_commitment: MinimumCommitmentInputSchema.exactOptional(),
          charges: z
            .array(
              z.object({
                id: z
                  .uuid()
                  .meta({
                    description: 'Unique identifier of the charge created by Lago.',
                    examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  })
                  .exactOptional(),
                billable_metric_id: z
                  .uuid()
                  .meta({
                    description: 'Unique identifier of the billable metric created by Lago.',
                    examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  })
                  .exactOptional(),
                code: z
                  .string()
                  .meta({
                    description:
                      'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
                    examples: ['api_requests_charge'],
                  })
                  .exactOptional(),
                charge_model: ChargeModelEnumSchema.exactOptional(),
                pay_in_advance: z
                  .boolean()
                  .meta({
                    description:
                      'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
                    examples: [false],
                  })
                  .exactOptional(),
                invoiceable: z
                  .boolean()
                  .meta({
                    description:
                      'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
                    examples: [true],
                  })
                  .exactOptional(),
                regroup_paid_fees: z
                  .literal('invoice')
                  .nullable()
                  .meta({
                    description:
                      'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
                    examples: ['invoice'],
                  })
                  .exactOptional(),
                invoice_display_name: z
                  .string()
                  .meta({
                    description:
                      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                    examples: ['Setup'],
                  })
                  .exactOptional(),
                prorated: z
                  .boolean()
                  .meta({
                    description:
                      'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
                    examples: [false],
                  })
                  .exactOptional(),
                min_amount_cents: z
                  .int()
                  .meta({
                    description:
                      'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
                    examples: [0],
                  })
                  .exactOptional(),
                properties: ChargeObjectPropertiesSchema.meta({
                  description: 'List of all thresholds utilized for calculating the charge.',
                }).exactOptional(),
                filters: z
                  .array(ChargeFilterInputSchema)
                  .meta({
                    description:
                      'List of filters used to apply differentiated pricing based on additional event properties.',
                  })
                  .exactOptional(),
                tax_codes: TaxCodesSchema.exactOptional(),
                applied_pricing_unit: z
                  .object({
                    code: z
                      .string()
                      .meta({
                        description:
                          'The code of the pricing unit. Only used when the charge is created by this request.',
                        examples: ['credits'],
                      })
                      .exactOptional(),
                    conversion_rate: z
                      .string()
                      .meta({
                        description:
                          "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                        examples: ['0.5'],
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
                  })
                  .exactOptional(),
                accepts_target_wallet: z
                  .boolean()
                  .nullable()
                  .meta({
                    description:
                      'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
                    examples: [false],
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'Additional usage-based charges for this plan.',
              examples: [
                [
                  {
                    billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a91',
                    charge_model: 'package',
                    invoiceable: true,
                    invoice_display_name: 'Setup',
                    pay_in_advance: false,
                    prorated: false,
                    min_amount_cents: 3000,
                    properties: { amount: '30', free_units: 100, package_size: 1000 },
                    tax_codes: ['french_standard_vat'],
                  },
                  {
                    billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a92',
                    charge_model: 'graduated',
                    invoiceable: true,
                    invoice_display_name: 'Setup',
                    pay_in_advance: false,
                    prorated: false,
                    min_amount_cents: 0,
                    properties: {
                      graduated_ranges: [
                        { to_value: 10, from_value: 0, flat_amount: '10', per_unit_amount: '0.5' },
                        {
                          to_value: null,
                          from_value: 11,
                          flat_amount: '0',
                          per_unit_amount: '0.4',
                        },
                      ],
                    },
                  },
                  {
                    billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a93',
                    charge_model: 'standard',
                    invoiceable: true,
                    invoice_display_name: 'Setup',
                    pay_in_advance: true,
                    regroup_paid_fees: null,
                    prorated: false,
                    min_amount_cents: 0,
                    properties: {},
                  },
                  {
                    billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a94',
                    charge_model: 'volume',
                    invoiceable: true,
                    invoice_display_name: 'Setup',
                    pay_in_advance: false,
                    prorated: false,
                    min_amount_cents: 0,
                    properties: {
                      volume_ranges: [
                        { from_value: 0, to_value: 100, flat_amount: '0', per_unit_amount: '0' },
                        {
                          from_value: 101,
                          to_value: null,
                          flat_amount: '0',
                          per_unit_amount: '0.5',
                        },
                      ],
                    },
                  },
                  {
                    billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a95',
                    charge_model: 'percentage',
                    invoiceable: false,
                    invoice_display_name: 'Setup',
                    pay_in_advance: true,
                    regroup_paid_fees: 'invoice',
                    prorated: false,
                    min_amount_cents: 0,
                    properties: {
                      rate: '1',
                      fixed_amount: '0.5',
                      free_units_per_events: 5,
                      free_units_per_total_aggregation: '500',
                    },
                  },
                ],
              ],
            })
            .exactOptional(),
          fixed_charges: z
            .array(
              z.object({
                id: z
                  .uuid()
                  .meta({
                    description:
                      'Unique identifier of the fixed charge created by Lago (required for updates).',
                    examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  })
                  .exactOptional(),
                add_on_id: z
                  .uuid()
                  .meta({
                    description:
                      'Unique identifier of the add-on associated with this fixed charge.',
                    examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  })
                  .exactOptional(),
                code: z
                  .string()
                  .meta({
                    description:
                      'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
                    examples: ['setup_fee'],
                  })
                  .exactOptional(),
                invoice_display_name: z
                  .string()
                  .meta({
                    description:
                      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                    examples: ['Setup fee'],
                  })
                  .exactOptional(),
                units: z
                  .number()
                  .default(0)
                  .meta({
                    description:
                      'The number of units for the fixed charge. Defaults to 0 if not provided.',
                    examples: [1],
                  })
                  .exactOptional(),
                charge_model: z
                  .enum(['standard', 'graduated', 'volume'])
                  .meta({
                    description:
                      'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
                    examples: ['standard'],
                  })
                  .exactOptional(),
                pay_in_advance: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
                    examples: [false],
                  })
                  .exactOptional(),
                prorated: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
                    examples: [false],
                  })
                  .exactOptional(),
                properties: FixedChargePropertiesSchema.meta({
                  description: 'List of all thresholds utilized for calculating the fixed charge.',
                }).exactOptional(),
                tax_codes: TaxCodesSchema.meta({
                  description: 'List of taxes applied to the fixed charge.',
                }).exactOptional(),
                apply_units_immediately: z
                  .boolean()
                  .meta({
                    description:
                      'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
                    examples: [true],
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'Additional fixed charges for this plan.',
              examples: [
                [
                  {
                    id: '1a901a90-1a90-1a90-1a90-1a901a901a90',
                    invoice_display_name: 'New Setup Fee',
                    charge_model: 'standard',
                    apply_units_immediately: true,
                    units: 5,
                  },
                  {
                    add_on_id: '1a901a90-1a90-1a90-1a90-1a901a901a90',
                    code: 'setup_fee',
                    invoice_display_name: 'Setup Fee',
                    charge_model: 'standard',
                    pay_in_advance: true,
                    prorated: false,
                    properties: { amount: '500' },
                    units: 1,
                    apply_units_immediately: false,
                    tax_codes: ['french_standard_vat'],
                  },
                  {
                    add_on_id: '4d604d60-4d60-4d60-4d60-4d604d604d60',
                    invoice_display_name: 'Support Tier',
                    charge_model: 'graduated',
                    pay_in_advance: false,
                    prorated: true,
                    properties: {
                      graduated_ranges: [
                        { from_value: 0, to_value: 10, per_unit_amount: '5', flat_amount: '200' },
                        {
                          from_value: 11,
                          to_value: null,
                          per_unit_amount: '1',
                          flat_amount: '300',
                        },
                      ],
                    },
                    units: 2,
                  },
                  {
                    add_on_id: '6f406f40-6f40-6f40-6f40-6f406f406f40',
                    charge_model: 'volume',
                    properties: {
                      volume_ranges: [
                        { from_value: 0, to_value: 100, per_unit_amount: '2', flat_amount: '1' },
                        { from_value: 101, to_value: null, per_unit_amount: '1', flat_amount: '0' },
                      ],
                    },
                    units: 50,
                  },
                ],
              ],
            })
            .exactOptional(),
          usage_thresholds: z
            .array(UsageThresholdInputSchema)
            .meta({ description: 'List of usage thresholds to apply to the plan.' })
            .exactOptional(),
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
              examples: [true],
            })
            .exactOptional(),
          metadata: MetadataInputSchema.exactOptional(),
        }),
      }),
    )
    .output(PlanSchema),
  deletePlansCode: oc
    .route({
      method: 'DELETE',
      path: '/plans/{code}',
      tags: ['plans'],
      summary: 'Delete a plan',
      description:
        'This endpoint deletes a specific plan. Note that this plan could be associated with active subscriptions.',
      successDescription: 'Plan deleted',
    })
    .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
    .output(PlanSchema),
  getPlansCodeEntitlements: oc
    .route({
      method: 'GET',
      path: '/plans/{code}/entitlements',
      tags: ['entitlements'],
      summary: 'List all entitlements',
      description: 'This endpoint retrieves all entitlements for a specific plan.',
      successDescription: 'List of entitlements',
    })
    .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
    .output(PlanEntitlementsSchema),
  postPlansCodeEntitlements: oc
    .route({
      method: 'POST',
      path: '/plans/{code}/entitlements',
      tags: ['entitlements'],
      summary: 'Create an entitlement',
      description:
        'This endpoint creates new entitlements by adding features to a plan. Note that all existing entitlements will be deleted and replaced by the ones provided. Sending an empty `entitlements` object, or omitting the key, therefore removes every entitlement of the plan. To add a new entitlement without removing the existing ones, use PATCH. The feature must exist and all privileges must be valid for the feature.',
      successDescription: 'Entitlement created',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        entitlements: z
          .record(
            z.string(),
            z
              .record(z.string(), z.xor([z.int(), z.boolean(), z.string()]))
              .meta({
                description:
                  'Privilege values for this feature. All privileges must exist on the feature.',
              }),
          )
          .meta({
            description:
              'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
            examples: [
              { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
            ],
          })
          .exactOptional(),
      }),
    )
    .output(PlanEntitlementsSchema),
  patchPlansCodeEntitlements: oc
    .route({
      method: 'PATCH',
      path: '/plans/{code}/entitlements',
      tags: ['entitlements'],
      summary: 'Partial update of an entitlement',
      description:
        "This accepts a list of entitlements to update. If the feature isn't part of the plan yet, it's added with all the privileges from the payload. If the feature is already part of the plan, the privilege and values are updated or added. All privileges must be valid for the feature. All features and privileges not part of the payload are left untouched. To remove privileges or features, use the DELETE endpoints.",
      successDescription: 'Entitlement updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        entitlements: z
          .record(
            z.string(),
            z
              .record(z.string(), z.xor([z.int(), z.boolean(), z.string()]))
              .meta({
                description:
                  'Privilege values for this feature. All privileges must exist on the feature.',
              }),
          )
          .meta({
            description:
              'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
            examples: [
              { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
            ],
          })
          .exactOptional(),
      }),
    )
    .output(PlanEntitlementsSchema),
  getPlansCodeEntitlementsFeatureCode: oc
    .route({
      method: 'GET',
      path: '/plans/{code}/entitlements/{feature_code}',
      tags: ['entitlements'],
      summary: 'Retrieve an entitlement',
      description: 'This endpoint retrieves a specific entitlement for a plan.',
      successDescription: 'Entitlement',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
      }),
    )
    .output(PlanEntitlementSchema),
  deletePlansCodeEntitlementsFeatureCode: oc
    .route({
      method: 'DELETE',
      path: '/plans/{code}/entitlements/{feature_code}',
      tags: ['entitlements'],
      summary: 'Delete an entitlement',
      description:
        'This endpoint deletes an existing entitlement by removing the feature from the plan.',
      successDescription: 'Entitlement deleted',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
      }),
    )
    .output(PlanEntitlementSchema),
  deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCode: oc
    .route({
      method: 'DELETE',
      path: '/plans/{code}/entitlements/{feature_code}/privileges/{privilege_code}',
      tags: ['entitlements'],
      summary: 'Remove a privilege from an entitlement',
      description:
        'This endpoint removes a specific privilege and its value from an entitlement. The privilege remains untouched on the original feature.',
      successDescription: 'Entitlement with privilege removed',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
        privilege_code: z.string().meta({ examples: ['max_admins'] }),
      }),
    )
    .output(PlanEntitlementSchema),
  postPlansCodeMetadata: oc
    .route({
      method: 'POST',
      path: '/plans/{code}/metadata',
      tags: ['plans'],
      summary: 'Replace plan metadata',
      description:
        'This endpoint replaces all existing metadata on a plan with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      successDescription: 'Plan metadata replaced',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        metadata: MetadataObjectSchema,
      }),
    )
    .output(PlanMetadataResponseSchema),
  deletePlansCodeMetadata: oc
    .route({
      method: 'DELETE',
      path: '/plans/{code}/metadata',
      tags: ['plans'],
      summary: 'Delete all plan metadata',
      description: 'This endpoint removes all metadata from a plan.',
      successDescription: 'Plan metadata deleted',
    })
    .input(z.object({ code: z.string().meta({ examples: ['startup'] }) }))
    .output(PlanMetadataResponseSchema),
  patchPlansCodeMetadata: oc
    .route({
      method: 'PATCH',
      path: '/plans/{code}/metadata',
      tags: ['plans'],
      summary: 'Merge plan metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the plan.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      successDescription: 'Plan metadata merged',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        metadata: MetadataObjectSchema,
      }),
    )
    .output(PlanMetadataResponseSchema),
  deletePlansCodeMetadataKey: oc
    .route({
      method: 'DELETE',
      path: '/plans/{code}/metadata/{key}',
      tags: ['plans'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a plan.',
      successDescription: 'Metadata key deleted',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        key: z.string().meta({ examples: ['external_id'] }),
      }),
    )
    .output(PlanMetadataResponseSchema),
  getPlansCodeCharges: oc
    .route({
      method: 'GET',
      path: '/plans/{code}/charges',
      tags: ['plans'],
      summary: 'List all charges for a plan',
      description: 'This endpoint retrieves all charges for a specific plan.',
      successDescription: 'List of charges',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(ChargesPaginatedSchema),
  postPlansCodeCharges: oc
    .route({
      method: 'POST',
      path: '/plans/{code}/charges',
      tags: ['plans'],
      summary: 'Create a charge',
      description: 'This endpoint creates a new charge for a specific plan.',
      successDescription: 'Charge created',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge: z.intersection(
          z.intersection(ChargeInputSchema, z.any()),
          z.object({
            cascade_updates: z
              .boolean()
              .meta({
                description:
                  'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
                examples: [true],
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(ChargeSchema),
  getPlansCodeChargesChargeCode: oc
    .route({
      method: 'GET',
      path: '/plans/{code}/charges/{charge_code}',
      tags: ['plans'],
      summary: 'Retrieve a charge',
      description: 'This endpoint retrieves a specific charge for a plan.',
      successDescription: 'Charge',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
      }),
    )
    .output(ChargeSchema),
  putPlansCodeChargesChargeCode: oc
    .route({
      method: 'PUT',
      path: '/plans/{code}/charges/{charge_code}',
      tags: ['plans'],
      summary: 'Update a charge',
      description:
        'This endpoint updates a specific charge for a plan.\n\nThe payload replaces the charge configuration: `charge_model` must be sent on every update, and `invoice_display_name` is cleared when it is left out.\n\nOnce the plan is attached to a subscription, only `invoice_display_name`, `properties`, `filters`, `tax_codes`, `applied_pricing_unit` and `accepts_target_wallet` are applied. The other fields are ignored.',
      successDescription: 'Charge updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        charge: z.intersection(
          ChargeInputSchema,
          z.object({
            cascade_updates: z
              .boolean()
              .meta({
                description:
                  'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
                examples: [true],
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(ChargeSchema),
  deletePlansCodeChargesChargeCode: oc
    .route({
      method: 'DELETE',
      path: '/plans/{code}/charges/{charge_code}',
      tags: ['plans'],
      summary: 'Delete a charge',
      description: 'This endpoint deletes a specific charge from a plan.',
      successDescription: 'Charge deleted',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        charge: z
          .object({
            cascade_updates: z
              .boolean()
              .meta({
                description:
                  'When set to `true`, the deletion will be cascaded to the children plans.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(ChargeSchema),
  getPlansCodeChargesChargeCodeFilters: oc
    .route({
      method: 'GET',
      path: '/plans/{code}/charges/{charge_code}/filters',
      tags: ['plans'],
      summary: 'List all filters for a charge',
      description: 'This endpoint retrieves all filters for a specific charge.',
      successDescription: 'List of charge filters',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(ChargeFiltersPaginatedSchema),
  postPlansCodeChargesChargeCodeFilters: oc
    .route({
      method: 'POST',
      path: '/plans/{code}/charges/{charge_code}/filters',
      tags: ['plans'],
      summary: 'Create a charge filter',
      description: 'This endpoint creates a new filter for a specific charge.',
      successDescription: 'Charge filter created',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter: z.object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
              examples: [true],
            })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .nullable()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
              examples: ['AWS'],
            })
            .exactOptional(),
          properties: ChargePropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the charge.',
          }).exactOptional(),
          values: z
            .record(z.string(), z.array(z.string()))
            .meta({
              description:
                'List of possible filter values. The key and values must match one of the billable metric filters.',
              examples: [{ region: ['us-east-1'] }],
            }),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema),
  getPlansCodeChargesChargeCodeFiltersFilterId: oc
    .route({
      method: 'GET',
      path: '/plans/{code}/charges/{charge_code}/filters/{filter_id}',
      tags: ['plans'],
      summary: 'Retrieve a charge filter',
      description: 'This endpoint retrieves a specific filter for a charge.',
      successDescription: 'Charge filter',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      }),
    )
    .output(ChargeFilterResponseSchema),
  putPlansCodeChargesChargeCodeFiltersFilterId: oc
    .route({
      method: 'PUT',
      path: '/plans/{code}/charges/{charge_code}/filters/{filter_id}',
      tags: ['plans'],
      summary: 'Update a charge filter',
      description: 'This endpoint updates a specific filter for a charge.',
      successDescription: 'Charge filter updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        filter: z.object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
              examples: [true],
            })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .nullable()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
              examples: ['AWS'],
            })
            .exactOptional(),
          properties: ChargePropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the charge.',
          }).exactOptional(),
          values: z
            .record(z.string(), z.array(z.string()))
            .meta({
              description:
                'List of possible filter values. The key and values must match one of the billable metric filters.',
              examples: [{ region: ['us-east-1'] }],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema),
  deletePlansCodeChargesChargeCodeFiltersFilterId: oc
    .route({
      method: 'DELETE',
      path: '/plans/{code}/charges/{charge_code}/filters/{filter_id}',
      tags: ['plans'],
      summary: 'Delete a charge filter',
      description: 'This endpoint deletes a specific filter from a charge.',
      successDescription: 'Charge filter deleted',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        filter: z
          .object({
            cascade_updates: z
              .boolean()
              .meta({
                description:
                  'When set to `true`, the deletion will be cascaded to the children plans.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(ChargeFilterResponseSchema),
  getPlansCodeFixedCharges: oc
    .route({
      method: 'GET',
      path: '/plans/{code}/fixed_charges',
      tags: ['plans'],
      summary: 'List all fixed charges for a plan',
      description: 'This endpoint retrieves all fixed charges for a specific plan.',
      successDescription: 'List of fixed charges',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(FixedChargesPaginatedSchema),
  postPlansCodeFixedCharges: oc
    .route({
      method: 'POST',
      path: '/plans/{code}/fixed_charges',
      tags: ['plans'],
      summary: 'Create a fixed charge',
      description: 'This endpoint creates a new fixed charge for a specific plan.',
      successDescription: 'Fixed charge created',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        fixed_charge: z.intersection(
          z.intersection(FixedChargeInputSchema, z.any()),
          z.object({
            cascade_updates: z
              .boolean()
              .meta({
                description:
                  'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
                examples: [true],
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(FixedChargeSchema),
  getPlansCodeFixedChargesFixedChargeCode: oc
    .route({
      method: 'GET',
      path: '/plans/{code}/fixed_charges/{fixed_charge_code}',
      tags: ['plans'],
      summary: 'Retrieve a fixed charge',
      description: 'This endpoint retrieves a specific fixed charge for a plan.',
      successDescription: 'Fixed charge',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
      }),
    )
    .output(FixedChargeSchema),
  putPlansCodeFixedChargesFixedChargeCode: oc
    .route({
      method: 'PUT',
      path: '/plans/{code}/fixed_charges/{fixed_charge_code}',
      tags: ['plans'],
      summary: 'Update a fixed charge',
      description:
        'This endpoint updates a specific fixed charge for a plan.\n\nThe payload replaces the fixed charge configuration: `units` and `charge_model` must be sent on every update, and `invoice_display_name` is cleared when it is left out.\n\nOnce the plan is attached to a subscription, `code` and `charge_model` are ignored.',
      successDescription: 'Fixed charge updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
        fixed_charge: z.intersection(
          FixedChargeInputSchema,
          z.object({
            cascade_updates: z
              .boolean()
              .meta({
                description:
                  'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
                examples: [true],
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(FixedChargeSchema),
  deletePlansCodeFixedChargesFixedChargeCode: oc
    .route({
      method: 'DELETE',
      path: '/plans/{code}/fixed_charges/{fixed_charge_code}',
      tags: ['plans'],
      summary: 'Delete a fixed charge',
      description: 'This endpoint deletes a specific fixed charge from a plan.',
      successDescription: 'Fixed charge deleted',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['startup'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
        fixed_charge: z
          .object({
            cascade_updates: z
              .boolean()
              .meta({
                description:
                  'When set to `true`, the deletion will be cascaded to the children plans.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(FixedChargeSchema),
  getQuotes: oc
    .route({
      method: 'GET',
      path: '/quotes',
      tags: ['quotes'],
      summary: 'List all quotes',
      description:
        'This endpoint is used to list all existing quotes.\nQuotes are ordered by creation date, from the most recent to the oldest.\nThis is a premium feature.',
      successDescription: 'Quotes',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['draft', 'approved', 'voided'])),
          )
          .exactOptional(),
        'order_type[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['subscription_creation', 'subscription_amendment', 'one_off'])),
          )
          .exactOptional(),
        'number[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^QT-\d{4}-\d{4,}$/)),
          )
          .meta({ examples: [['QT-2026-0001', 'QT-2026-0002']] })
          .exactOptional(),
        'owner_id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
          .exactOptional(),
        'external_customer_id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['external_id_1234']] })
          .exactOptional(),
        from_date: z.iso
          .date()
          .meta({ examples: ['2026-01-01'] })
          .exactOptional(),
        to_date: z.iso
          .date()
          .meta({ examples: ['2026-12-31'] })
          .exactOptional(),
      }),
    )
    .output(QuotesPaginatedSchema),
  getQuotesLagoId: oc
    .route({
      method: 'GET',
      path: '/quotes/{lago_id}',
      tags: ['quotes'],
      summary: 'Retrieve a quote',
      description:
        'This endpoint retrieves a specific quote, along with its owners and its current version.\nThis is a premium feature.',
      successDescription: 'Quote',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(QuoteSchema),
  getQuotesLagoIdVersions: oc
    .route({
      method: 'GET',
      path: '/quotes/{lago_id}/versions',
      tags: ['quotes'],
      summary: 'List all versions of a quote',
      description:
        'This endpoint is used to list all the versions of a specific quote, from the most recent to the oldest.\nThe `content` and `billing_items` of each version are omitted; retrieve a version to get them.\nThis is a premium feature.',
      successDescription: 'Quote versions',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(QuoteVersionsPaginatedSchema),
  getQuoteVersionsLagoId: oc
    .route({
      method: 'GET',
      path: '/quote_versions/{lago_id}',
      tags: ['quotes'],
      summary: 'Retrieve a quote version',
      description:
        'This endpoint retrieves a specific quote version, along with its document `content` and its `billing_items`.\nThis is a premium feature.',
      successDescription: 'Quote version',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(QuoteVersionSchema),
  postQuoteVersionsLagoIdApprove: oc
    .route({
      method: 'POST',
      path: '/quote_versions/{lago_id}/approve',
      tags: ['quotes'],
      summary: 'Approve a quote version',
      description:
        "This endpoint approves a quote version and generates the order form to send to the customer for signature.\nOnly a `draft` version can be approved, and its `billing_items` must be complete: approval validates them against the catalog and against the customer, and returns a `422` when the deal cannot be executed as quoted.\nThe `expires_at` of the generated order form is bounded by the deal's own term, so a signing window reaching beyond the day the deal stops being executable is rejected.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.",
      successDescription: 'Quote version approved',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time in UTC (ISO 8601) when the order form generated by the approval expires. It must be in the future, and must fall strictly before the day the quoted deal stops being executable, otherwise the approval is rejected with a `422`. That boundary is the earliest of the `endDate` of any quoted plan and the `expirationAt` of any quoted wallet credit or recurring top-up rule. A `one_off` quote carries none of them, so its signing window is never bounded. When `expires_at` is omitted, the order form never expires.',
            examples: ['2026-06-30T23:59:59Z'],
          })
          .exactOptional(),
      }),
    )
    .output(QuoteVersionSchema),
  postQuoteVersionsLagoIdVoid: oc
    .route({
      method: 'POST',
      path: '/quote_versions/{lago_id}/void',
      tags: ['quotes'],
      summary: 'Void a quote version',
      description:
        'This endpoint voids a quote version, which makes it definitive: a voided version can neither be edited nor approved again.\nOnly a `draft` version can be voided through this endpoint, and the resulting `void_reason` is `manual`. An `approved` version is voided by Lago itself, through the order form generated from it.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
      successDescription: 'Quote version voided',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(QuoteVersionSchema),
  postQuoteVersionsLagoIdClone: oc
    .route({
      method: 'POST',
      path: '/quote_versions/{lago_id}/clone',
      tags: ['quotes'],
      summary: 'Clone a quote version',
      description:
        'This endpoint copies a quote version into a new `draft` version of the same quote, so that the deal can be renegotiated.\nAny version of the quote can be cloned, but a quote can only carry one active version: the draft the quote currently holds, if any, is voided with the `superseded` reason. Cloning is therefore rejected with a `422` once a version of the quote has been approved.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
      successDescription: 'Quote version cloned',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(QuoteVersionSchema),
  getSubscriptions: oc
    .route({
      method: 'GET',
      path: '/subscriptions',
      tags: ['subscriptions'],
      summary: 'List all subscriptions',
      description: 'This endpoint retrieves all active subscriptions.',
      successDescription: 'List of subscriptions',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ examples: ['my_sub_1234567890'] })
          .exactOptional(),
        plan_code: z
          .string()
          .meta({ examples: ['premium'] })
          .exactOptional(),
        overridden: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['active', 'canceled', 'incomplete', 'pending', 'terminated'])),
          )
          .meta({ examples: [['active', 'pending']] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionsPaginatedSchema),
  postSubscriptions: oc
    .route({
      method: 'POST',
      path: '/subscriptions',
      tags: ['subscriptions'],
      summary: 'Assign a plan to a customer',
      description:
        'This endpoint assigns a plan to a customer, creating or modifying a subscription. Ideal for initial subscriptions or plan changes (upgrades/downgrades).',
      successDescription: 'Subscription created',
    })
    .input(SubscriptionCreateInputSchema)
    .output(SubscriptionExtendedSchema),
  getSubscriptionsExternalId: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}',
      tags: ['subscriptions'],
      summary: 'Retrieve a subscription',
      description: 'This endpoint retrieves a specific subscription.',
      successDescription: 'Subscription',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        status: z
          .enum(['active', 'terminated', 'pending', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionExtendedSchema),
  putSubscriptionsExternalId: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{external_id}',
      tags: ['subscriptions'],
      summary: 'Update a subscription',
      description: 'This endpoint allows you to update a subscription.',
      successDescription: 'Subscription updated',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        status: z
          .enum(['active', 'pending'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        subscription: z.object({
          name: z
            .string()
            .nullable()
            .meta({
              description:
                "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
              examples: ['Repository B'],
            })
            .exactOptional(),
          ending_at: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
              examples: ['2022-10-08T00:00:00Z'],
            })
            .exactOptional(),
          subscription_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
              examples: ['2022-08-08T00:00:00Z'],
            })
            .exactOptional(),
          plan_overrides: PlanOverridesObjectSchema.meta({
            description:
              'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
          }).exactOptional(),
          invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
          payment_method: PaymentMethodReferenceSchema.meta({
            description: 'Optional payment method to use for processing subscription payments.',
          }).exactOptional(),
          consolidate_invoice: z
            .boolean()
            .meta({
              description:
                "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
              examples: [false],
            })
            .exactOptional(),
          billing_entity_code: z
            .string()
            .meta({
              description:
                'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
              examples: ['default'],
            })
            .exactOptional(),
          on_termination_credit_note: z
            .enum(['credit', 'refund', 'offset', 'skip'])
            .meta({
              description:
                'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
              examples: ['credit'],
            })
            .exactOptional(),
          on_termination_invoice: z
            .enum(['generate', 'skip'])
            .meta({
              description:
                'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
              examples: ['generate'],
            })
            .exactOptional(),
          purchase_order_number: z
            .string()
            .nullable()
            .meta({
              description:
                'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
              examples: ['PO-123'],
            })
            .exactOptional(),
          payment_term: z
            .xor([PaymentTermObjectSchema, z.null()])
            .meta({
              description:
                "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
            })
            .exactOptional(),
          progressive_billing_disabled: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
              examples: [true],
            })
            .exactOptional(),
          usage_thresholds: z
            .array(UsageThresholdInputSchema)
            .meta({
              description:
                'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
            })
            .exactOptional(),
          activation_rules: z
            .array(SubscriptionActivationRuleInputSchema)
            .meta({
              description:
                'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
            })
            .exactOptional(),
        }),
      }),
    )
    .output(SubscriptionExtendedSchema),
  deleteSubscriptionsExternalId: oc
    .route({
      method: 'DELETE',
      path: '/subscriptions/{external_id}',
      tags: ['subscriptions'],
      summary: 'Terminate a subscription',
      description: 'This endpoint allows you to terminate a subscription.',
      successDescription: 'Subscription terminated',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        status: z
          .string()
          .default('active')
          .meta({ examples: ['incomplete'] })
          .exactOptional(),
        on_termination_credit_note: z
          .enum(['credit', 'refund', 'offset', 'skip'])
          .meta({ examples: ['credit'] })
          .exactOptional(),
        on_termination_invoice: z
          .enum(['generate', 'skip'])
          .meta({ examples: ['generate'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionExtendedSchema),
  getSubscriptionsExternalIdLifetimeUsage: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}/lifetime_usage',
      tags: ['subscriptions'],
      summary: 'Retrieve subscription lifetime usage',
      description: 'This endpoint enables the retrieval of the lifetime usage of a subscription.',
      successDescription: 'Subscription lifetime usage',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      }),
    )
    .output(LifetimeUsageSchema),
  putSubscriptionsExternalIdLifetimeUsage: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{external_id}/lifetime_usage',
      tags: ['subscriptions'],
      summary: 'Update a subscription lifetime usage',
      description: 'This endpoint allows you to update the lifetime usage of a subscription.',
      successDescription: 'Subscription lifetime usage updated',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        lifetime_usage: z.object({
          external_historical_usage_amount_cents: z
            .int()
            .meta({
              description:
                'The historical usage amount in cents for the subscription (provided by your own application).',
              examples: [100],
            }),
        }),
      }),
    )
    .output(LifetimeUsageSchema),
  getSubscriptionsExternalIdAlerts: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}/alerts',
      tags: ['subscriptions'],
      summary: 'List subscription alerts',
      description: 'This endpoint enables the retrieval of all alerts for a subscription.',
      successDescription: 'Subscription alerts',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(AlertsSchema),
  postSubscriptionsExternalIdAlerts: oc
    .route({
      method: 'POST',
      path: '/subscriptions/{external_id}/alerts',
      tags: ['subscriptions'],
      summary: 'Create subscription alert(s)',
      description:
        'This endpoint allows you to create alerts for a subscription. Send a single alert object wrapped in `alert` key to create one alert, or an array of alert objects wrapped in `alerts` key to create multiple alerts atomically.',
      successDescription: 'Subscription alert(s) created',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(z.xor([AlertSchema, AlertsSchema])),
  deleteSubscriptionsExternalIdAlerts: oc
    .route({
      method: 'DELETE',
      path: '/subscriptions/{external_id}/alerts',
      tags: ['subscriptions'],
      summary: 'Delete all subscription alerts',
      description: 'This endpoint allows you to delete all alerts for a subscription.',
      successDescription: 'All subscription alerts deleted',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    ),
  getSubscriptionsExternalIdAlertsCode: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}/alerts/{code}',
      tags: ['subscriptions'],
      summary: 'Retrieve a subscription alert',
      description: 'This endpoint enables the retrieval of a specific alert for a subscription.',
      successDescription: 'Subscription alert',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['storage_threshold_alert'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(AlertSchema),
  putSubscriptionsExternalIdAlertsCode: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{external_id}/alerts/{code}',
      tags: ['subscriptions'],
      summary: 'Update a subscription alert',
      description:
        'This endpoint allows you to update an existing alert for a subscription. A non-empty `thresholds` array replaces the whole set of thresholds on the alert. When `thresholds` is left out, or sent as an empty array, the thresholds already on the alert are kept. A threshold sent with a `code` it already had, and without `notify_on`, keeps the `notify_on` it had.',
      successDescription: 'Subscription alert updated',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['storage_threshold_alert'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        alert: z.intersection(
          AlertBaseInputSchema,
          z.object({
            billable_metric_code: z
              .string()
              .nullable()
              .meta({
                description:
                  'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
                examples: ['storage_usage'],
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(AlertSchema),
  deleteSubscriptionsExternalIdAlertsCode: oc
    .route({
      method: 'DELETE',
      path: '/subscriptions/{external_id}/alerts/{code}',
      tags: ['subscriptions'],
      summary: 'Delete a subscription alert',
      description: 'This endpoint allows you to delete an existing alert for a subscription.',
      successDescription: 'Subscription alert deleted',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        code: z.string().meta({ examples: ['storage_threshold_alert'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(AlertSchema),
  getSubscriptionsExternalIdEntitlements: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}/entitlements',
      tags: ['entitlements'],
      summary: 'List all subscription entitlements',
      description:
        'This endpoint retrieves all entitlements for a specific subscription, including both plan entitlements and any subscription-specific overrides.',
      successDescription: 'List of subscription entitlements',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionEntitlementsSchema),
  patchSubscriptionsExternalIdEntitlements: oc
    .route({
      method: 'PATCH',
      path: '/subscriptions/{external_id}/entitlements',
      tags: ['entitlements'],
      summary: 'Update subscription entitlements',
      description:
        "This accepts a list of entitlements to update. If the feature isn't part of the subscription yet, it's added with all the privileges from the payload. If the feature is already part of the subscription (via plan or via override), the privilege and values are updated or added. All privileges must be valid for the feature. All features and privileges not part of the payload are left untouched. To remove privileges or features, use the DELETE endpoints.",
      successDescription: 'Subscription entitlements updated',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        entitlements: z
          .record(
            z.string(),
            z
              .record(z.string(), z.xor([z.int(), z.boolean(), z.string()]))
              .meta({
                description:
                  'Privilege values for this feature. All privileges must exist on the feature.',
              }),
          )
          .meta({
            description:
              'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
            examples: [
              { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
            ],
          })
          .exactOptional(),
      }),
    )
    .output(SubscriptionEntitlementsSchema),
  deleteSubscriptionsExternalIdEntitlementsFeatureCode: oc
    .route({
      method: 'DELETE',
      path: '/subscriptions/{external_id}/entitlements/{feature_code}',
      tags: ['entitlements'],
      summary: 'Remove an entitlement from a subscription',
      description:
        'This endpoint removes a specific feature entitlement from a subscription. The plan keeps the feature and other subscriptions are not affected, but this subscription stops getting it. It returns the full list of entitlements remaining on the subscription.',
      successDescription: 'Remaining subscription entitlements',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionEntitlementsSchema),
  deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCode: oc
    .route({
      method: 'DELETE',
      path: '/subscriptions/{external_id}/entitlements/{feature_code}/privileges/{privilege_code}',
      tags: ['entitlements'],
      summary: 'Remove a privilege from a subscription entitlement override',
      description:
        'This endpoint removes a specific privilege from a subscription entitlement. The plan keeps the privilege and other subscriptions are not affected, but this subscription stops getting it. It returns the full list of entitlements remaining on the subscription.',
      successDescription: 'Remaining subscription entitlements',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
        feature_code: z.string().meta({ examples: ['seats'] }),
        privilege_code: z.string().meta({ examples: ['max_admins'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionEntitlementsSchema),
  getSubscriptionsExternalIdFixedCharges: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}/fixed_charges',
      tags: ['subscriptions'],
      summary: 'List all fixed charges for a subscription',
      description:
        'This endpoint retrieves all effective fixed charges for a specific subscription.\nThe `units` of each fixed charge reflect any per-subscription unit override applied to the subscription; when no override exists, the plan-level units are returned.',
      successDescription: 'List of fixed charges',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(FixedChargesPaginatedSchema),
  getSubscriptionsExternalIdCharges: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}/charges',
      tags: ['subscriptions'],
      summary: 'List all charges for a subscription',
      description:
        'This endpoint retrieves all effective charges for a specific subscription.\nIf the subscription has plan overrides with charge overrides, the overridden charges are returned.',
      successDescription: 'List of charges',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(ChargesPaginatedSchema),
  getSubscriptionsExternalIdChargesChargeCode: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}/charges/{charge_code}',
      tags: ['subscriptions'],
      summary: 'Retrieve a charge for a subscription',
      description:
        'This endpoint retrieves a specific effective charge for a subscription.\nIf the subscription has a plan override with a charge override, the overridden charge is returned.',
      successDescription: 'Charge',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(ChargeSchema),
  putSubscriptionsExternalIdChargesChargeCode: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{external_id}/charges/{charge_code}',
      tags: ['subscriptions'],
      summary: 'Override a charge for a subscription',
      description:
        'This endpoint creates or updates a charge override for a specific subscription.\nIf the subscription does not have a plan override yet, one will be created automatically.\nThe charge override allows customizing specific charge properties (invoice_display_name, min_amount_cents, properties, filters, taxes, applied_pricing_unit) without affecting the original plan charge.\nThis is a premium feature.',
      successDescription: 'Charge override created or updated',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        charge: ChargeOverridableInputSchema,
      }),
    )
    .output(ChargeSchema),
  getSubscriptionsExternalIdChargesChargeCodeFilters: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}/charges/{charge_code}/filters',
      tags: ['subscriptions'],
      summary: 'List all filters for a charge',
      description: 'This endpoint retrieves all filters for a specific charge on a subscription.',
      successDescription: 'List of charge filters',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(ChargeFiltersPaginatedSchema),
  postSubscriptionsExternalIdChargesChargeCodeFilters: oc
    .route({
      method: 'POST',
      path: '/subscriptions/{external_id}/charges/{charge_code}/filters',
      tags: ['subscriptions'],
      summary: 'Create a charge filter',
      description:
        'This endpoint creates a new filter for a specific charge on a subscription.\nThis is a premium feature.',
      successDescription: 'Charge filter created',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        filter: z.object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
              examples: [true],
            })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .nullable()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
              examples: ['AWS'],
            })
            .exactOptional(),
          properties: ChargePropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the charge.',
          }).exactOptional(),
          values: z
            .record(z.string(), z.array(z.string()))
            .meta({
              description:
                'List of possible filter values. The key and values must match one of the billable metric filters.',
              examples: [{ region: ['us-east-1'] }],
            }),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema),
  getSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
      tags: ['subscriptions'],
      summary: 'Retrieve a charge filter',
      description: 'This endpoint retrieves a specific filter for a charge on a subscription.',
      successDescription: 'Charge filter',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(ChargeFilterResponseSchema),
  putSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
      tags: ['subscriptions'],
      summary: 'Update a charge filter',
      description:
        'This endpoint updates a specific filter for a charge on a subscription.\nThis is a premium feature.',
      successDescription: 'Charge filter updated',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        filter: z.object({
          cascade_updates: z
            .boolean()
            .meta({
              description:
                'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
              examples: [true],
            })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .nullable()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
              examples: ['AWS'],
            })
            .exactOptional(),
          properties: ChargePropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the charge.',
          }).exactOptional(),
          values: z
            .record(z.string(), z.array(z.string()))
            .meta({
              description:
                'List of possible filter values. The key and values must match one of the billable metric filters.',
              examples: [{ region: ['us-east-1'] }],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(ChargeFilterResponseSchema),
  deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterId: oc
    .route({
      method: 'DELETE',
      path: '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
      tags: ['subscriptions'],
      summary: 'Delete a charge filter',
      description:
        'This endpoint deletes a specific filter from a charge on a subscription.\nThis is a premium feature.',
      successDescription: 'Charge filter deleted',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
        filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(ChargeFilterResponseSchema),
  getSubscriptionsExternalIdFixedChargesFixedChargeCode: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{external_id}/fixed_charges/{fixed_charge_code}',
      tags: ['subscriptions'],
      summary: 'Retrieve a fixed charge for a subscription',
      description:
        'This endpoint retrieves a specific effective fixed charge for a subscription.\nThe `units` reflect any per-subscription unit override applied to the subscription; when no override exists, the plan-level units are returned.',
      successDescription: 'Fixed Charge',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
      }),
    )
    .output(FixedChargeSchema),
  putSubscriptionsExternalIdFixedChargesFixedChargeCode: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{external_id}/fixed_charges/{fixed_charge_code}',
      tags: ['subscriptions'],
      summary: 'Override a fixed charge for a subscription',
      description:
        'This endpoint creates or updates a fixed charge override for a subscription, without affecting the original plan fixed charge.\nWhen the body contains only `units` (and optionally `apply_units_immediately`), the change is recorded as a per-subscription unit override. When the body also sets `invoice_display_name`, `properties`, or `tax_codes`, it is applied as a full plan override for the subscription instead.\nWith `apply_units_immediately: true` on a pay-in-advance fixed charge the change is billed mid-period; otherwise it takes effect at the next billing period.\nThis is a premium feature.',
      successDescription: 'Fixed charge override created or updated',
    })
    .input(
      z.object({
        external_id: z.string().meta({ examples: ['sub_1234567890'] }),
        fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
        subscription_status: z
          .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
          .default('active')
          .meta({ examples: ['active'] })
          .exactOptional(),
        fixed_charge: FixedChargeOverridableInputSchema,
      }),
    )
    .output(FixedChargeSchema),
  getTaxes: oc
    .route({
      method: 'GET',
      path: '/taxes',
      tags: ['taxes'],
      summary: 'List all taxes',
      description:
        'This endpoint retrieves all existing taxes representing a customizable tax rate applicable to either a billing entity or a specific customer.',
      successDescription: 'Taxes',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(TaxesPaginatedSchema),
  postTaxes: oc
    .route({
      method: 'POST',
      path: '/taxes',
      tags: ['taxes'],
      summary: 'Create a tax',
      description:
        'This endpoint creates a new tax representing a customizable tax rate applicable to either a billing entity or a specific customer.',
      successDescription: 'Tax created',
    })
    .input(TaxCreateInputSchema)
    .output(TaxSchema),
  getTaxesCode: oc
    .route({
      method: 'GET',
      path: '/taxes/{code}',
      tags: ['taxes'],
      summary: 'Retrieve a tax',
      description:
        'This endpoint retrieves an existing tax representing a customizable tax rate applicable to either a billing entity or a specific customer. The tax is identified by its unique code.',
      successDescription: 'Tax',
    })
    .input(z.object({ code: z.string().meta({ examples: ['french_standard_vat'] }) }))
    .output(TaxSchema),
  putTaxesCode: oc
    .route({
      method: 'PUT',
      path: '/taxes/{code}',
      tags: ['taxes'],
      summary: 'Update a tax',
      description:
        'This endpoint updates an existing tax representing a customizable tax rate applicable to either a billing entity or a specific customer.',
      successDescription: 'Tax updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['french_standard_vat'] }),
        tax: TaxBaseInputSchema,
      }),
    )
    .output(TaxSchema),
  deleteTaxesCode: oc
    .route({
      method: 'DELETE',
      path: '/taxes/{code}',
      tags: ['taxes'],
      summary: 'Delete a tax',
      description: 'This endpoint is used to delete a tax.',
      successDescription: 'Tax deleted',
    })
    .input(z.object({ code: z.string().meta({ examples: ['french_standard_vat'] }) }))
    .output(TaxSchema),
  getUsageAttributionTypes: oc
    .route({
      method: 'GET',
      path: '/usage_attribution_types',
      tags: ['usage_attribution_types'],
      summary: 'List all usage attribution types',
      description: 'This endpoint retrieves all the usage attribution types of the organization.',
      successDescription: 'List of usage attribution types',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        role: UsageAttributionTypeRoleEnumSchema.exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['team'] })
          .exactOptional(),
      }),
    )
    .output(UsageAttributionTypesPaginatedSchema),
  postUsageAttributionTypes: oc
    .route({
      method: 'POST',
      path: '/usage_attribution_types',
      tags: ['usage_attribution_types'],
      summary: 'Create a usage attribution type',
      description:
        'This endpoint creates a usage attribution type. A usage attribution type is a level of the account tree that usage can be attributed to, based on the keys of the event properties.',
      successDescription: 'Usage attribution type created',
    })
    .input(UsageAttributionTypeCreateInputSchema)
    .output(UsageAttributionTypeSchema),
  getUsageAttributionTypesCode: oc
    .route({
      method: 'GET',
      path: '/usage_attribution_types/{code}',
      tags: ['usage_attribution_types'],
      summary: 'Retrieve a usage attribution type',
      description: 'This endpoint retrieves an existing usage attribution type by its code.',
      successDescription: 'Usage attribution type',
    })
    .input(z.object({ code: z.string().meta({ examples: ['team'] }) }))
    .output(UsageAttributionTypeSchema),
  putUsageAttributionTypesCode: oc
    .route({
      method: 'PUT',
      path: '/usage_attribution_types/{code}',
      tags: ['usage_attribution_types'],
      summary: 'Update a usage attribution type',
      description:
        'This endpoint updates an existing usage attribution type. Only the fields present in the payload are updated. Once usage is attributed to the type, only its `name`, `description` and `attribution_keys` can be changed.',
      successDescription: 'Usage attribution type updated',
    })
    .input(
      z.object({
        code: z.string().meta({ examples: ['team'] }),
        usage_attribution_type: UsageAttributionTypeBaseInputSchema,
      }),
    )
    .output(UsageAttributionTypeSchema),
  deleteUsageAttributionTypesCode: oc
    .route({
      method: 'DELETE',
      path: '/usage_attribution_types/{code}',
      tags: ['usage_attribution_types'],
      summary: 'Delete a usage attribution type',
      description:
        'This endpoint deletes an existing usage attribution type, along with the attribution values recorded for it. Its children are kept.',
      successDescription: 'Usage attribution type deleted',
    })
    .input(z.object({ code: z.string().meta({ examples: ['team'] }) }))
    .output(UsageAttributionTypeSchema),
  getWallets: oc
    .route({
      method: 'GET',
      path: '/wallets',
      tags: ['wallets'],
      summary: 'List all wallets',
      description: 'This endpoint is used to list all wallets with prepaid credits.',
      successDescription: 'Wallets',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    )
    .output(WalletsPaginatedSchema),
  postWallets: oc
    .route({
      method: 'POST',
      path: '/wallets',
      tags: ['wallets'],
      summary: 'Create a wallet',
      description: 'This endpoint is used to create a wallet with prepaid credits.',
      successDescription: 'Wallet created',
    })
    .input(WalletCreateInputSchema)
    .output(WalletSchema),
  getWalletsLagoId: oc
    .route({
      method: 'GET',
      path: '/wallets/{lago_id}',
      tags: ['wallets'],
      summary: 'Retrieve a wallet',
      description: 'This endpoint is used to retrieve an existing wallet with prepaid credits.',
      successDescription: 'Wallet',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WalletSchema),
  putWalletsLagoId: oc
    .route({
      method: 'PUT',
      path: '/wallets/{lago_id}',
      tags: ['wallets'],
      summary: 'Update a wallet',
      description:
        'This endpoint is used to update an existing wallet with prepaid credits. A terminated wallet cannot be updated and returns a `422` error.',
      successDescription: 'Wallet updated',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        wallet: z.object({
          name: z
            .string()
            .nullable()
            .meta({ description: 'The name of the wallet.', examples: ['new_name'] })
            .exactOptional(),
          code: z
            .string()
            .nullable()
            .meta({ description: 'The code of the wallet.', examples: ['prepaid'] })
            .exactOptional(),
          priority: z
            .int()
            .min(1)
            .max(50)
            .meta({
              description:
                'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
              examples: [50],
            })
            .exactOptional(),
          expiration_at: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
              examples: ['2022-07-07T23:59:59Z'],
            })
            .exactOptional(),
          invoice_requires_successful_payment: z
            .boolean()
            .meta({
              description:
                'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
              examples: [false],
            })
            .exactOptional(),
          invoice_usage_on_expiration: z
            .boolean()
            .meta({
              description:
                'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
              examples: [false],
            })
            .exactOptional(),
          paid_top_up_min_amount_cents: z
            .int()
            .nullable()
            .meta({
              description: 'The minimum amount, in cents, of a single paid top-up transaction.',
              examples: [100],
            })
            .exactOptional(),
          paid_top_up_max_amount_cents: z
            .int()
            .nullable()
            .meta({
              description: 'The maximum amount, in cents, of a single paid top-up transaction.',
              examples: [1000],
            })
            .exactOptional(),
          billing_entity_code: z
            .string()
            .meta({
              description: 'The code of the billing entity associated with the wallet.',
              examples: ['default'],
            })
            .exactOptional(),
          purchase_order_number: z
            .string()
            .nullable()
            .meta({
              description:
                'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
              examples: ['PO-123'],
            })
            .exactOptional(),
          payment_term: z
            .xor([PaymentTermObjectSchema, z.null()])
            .meta({
              description:
                'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
            })
            .exactOptional(),
          invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
          recurring_transaction_rules: z
            .array(
              z
                .object({
                  lago_id: z
                    .uuid()
                    .meta({
                      description:
                        'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
                      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                    })
                    .exactOptional(),
                  trigger: z
                    .enum(['interval', 'threshold'])
                    .meta({
                      description: 'The trigger. Possible values are `interval` or `threshold`.',
                      examples: ['interval'],
                    }),
                  method: z
                    .enum(['fixed', 'target'])
                    .meta({
                      description:
                        'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                      examples: ['target'],
                    })
                    .exactOptional(),
                  interval: z
                    .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
                    .meta({
                      description:
                        'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                      examples: ['monthly'],
                    })
                    .exactOptional(),
                  threshold_credits: z
                    .string()
                    .regex(/^[0-9]+.?[0-9]*$/)
                    .meta({
                      description:
                        'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                      examples: ['20.0'],
                    })
                    .exactOptional(),
                  paid_credits: z
                    .string()
                    .regex(/^[0-9]+.?[0-9]*$/)
                    .nullable()
                    .meta({
                      description:
                        'The number of paid credits. Required only if there is no granted credits.',
                      examples: ['20.0'],
                    })
                    .exactOptional(),
                  granted_credits: z
                    .string()
                    .regex(/^[0-9]+.?[0-9]*$/)
                    .nullable()
                    .meta({
                      description:
                        'The number of free granted credits. Required only if there is no paid credits.',
                      examples: ['10.0'],
                    })
                    .exactOptional(),
                  grants_target_top_up: z
                    .boolean()
                    .nullable()
                    .meta({
                      description:
                        'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                      examples: [false],
                    })
                    .exactOptional(),
                  started_at: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({
                      description:
                        'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                      examples: ['2022-08-08T00:00:00Z'],
                    })
                    .exactOptional(),
                  expiration_at: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({
                      description:
                        'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                      examples: ['2023-09-30T23:59:59Z'],
                    })
                    .exactOptional(),
                  target_ongoing_balance: z
                    .string()
                    .regex(/^[0-9]+.?[0-9]*$/)
                    .meta({
                      description:
                        'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                      examples: ['200.0'],
                    })
                    .exactOptional(),
                  invoice_requires_successful_payment: z
                    .boolean()
                    .meta({
                      description:
                        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                      examples: [false],
                    })
                    .exactOptional(),
                  transaction_metadata: z
                    .array(
                      z.object({
                        key: z
                          .string()
                          .meta({ description: 'The unique identifier for the attribute.' })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ description: 'The value associated with the key.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                      examples: [
                        [
                          { key: 'example_key', value: 'example_value' },
                          { key: 'another_key', value: 'another_value' },
                        ],
                      ],
                    })
                    .exactOptional(),
                  transaction_name: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                      examples: ["Tokens for models 'high-fidelity-boost'"],
                    })
                    .exactOptional(),
                  purchase_order_number: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                      examples: ['PO-123'],
                    })
                    .exactOptional(),
                  ignore_paid_top_up_limits: z
                    .boolean()
                    .meta({
                      description:
                        'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                      examples: [false],
                    })
                    .exactOptional(),
                  invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
                  payment_method: PaymentMethodReferenceSchema.meta({
                    description:
                      'Optional payment method to use for processing recurring top-up payments.',
                  }).exactOptional(),
                })
                .meta({
                  description: 'Object that represents rule for wallet recurring transactions.',
                }),
            )
            .meta({
              description:
                'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
            })
            .exactOptional(),
          payment_method: PaymentMethodReferenceSchema.meta({
            description: 'Optional payment method to use for processing wallet top-up payments.',
          }).exactOptional(),
          applies_to: z
            .object({
              fee_types: z
                .array(WalletFeeTypeEnumSchema)
                .nullable()
                .meta({
                  description:
                    "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                  examples: [['charge']],
                })
                .exactOptional(),
              billable_metric_codes: z
                .array(z.string())
                .nullable()
                .meta({
                  description:
                    "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                  examples: [[]],
                })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description:
                'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
            })
            .exactOptional(),
          metadata: MetadataInputSchema.exactOptional(),
        }),
      }),
    )
    .output(WalletSchema),
  deleteWalletsLagoId: oc
    .route({
      method: 'DELETE',
      path: '/wallets/{lago_id}',
      tags: ['wallets'],
      summary: 'Terminate a wallet',
      description: 'This endpoint is used to terminate an existing wallet with prepaid credits.',
      successDescription: 'Wallet terminated',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WalletSchema),
  postWalletsLagoIdMetadata: oc
    .route({
      method: 'POST',
      path: '/wallets/{lago_id}/metadata',
      tags: ['wallets'],
      summary: 'Replace wallet metadata',
      description:
        'This endpoint replaces all existing metadata on a wallet with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      successDescription: 'Wallet metadata replaced',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        metadata: MetadataObjectSchema,
      }),
    )
    .output(WalletMetadataResponseSchema),
  deleteWalletsLagoIdMetadata: oc
    .route({
      method: 'DELETE',
      path: '/wallets/{lago_id}/metadata',
      tags: ['wallets'],
      summary: 'Delete all wallet metadata',
      description: 'This endpoint removes all metadata from a wallet.',
      successDescription: 'Wallet metadata deleted',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WalletMetadataResponseSchema),
  patchWalletsLagoIdMetadata: oc
    .route({
      method: 'PATCH',
      path: '/wallets/{lago_id}/metadata',
      tags: ['wallets'],
      summary: 'Merge wallet metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the wallet.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      successDescription: 'Wallet metadata merged',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        metadata: MetadataObjectSchema,
      }),
    )
    .output(WalletMetadataResponseSchema),
  deleteWalletsLagoIdMetadataKey: oc
    .route({
      method: 'DELETE',
      path: '/wallets/{lago_id}/metadata/{key}',
      tags: ['wallets'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a wallet.',
      successDescription: 'Metadata key deleted',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        key: z.string().meta({ examples: ['external_id'] }),
      }),
    )
    .output(WalletMetadataResponseSchema),
  postWalletTransactions: oc
    .route({
      method: 'POST',
      path: '/wallet_transactions',
      tags: ['wallets'],
      summary: 'Top up a wallet',
      description: 'This endpoint is used to top-up an active wallet.',
      successDescription: 'Wallet transaction created',
    })
    .input(WalletTransactionCreateInputSchema)
    .output(WalletTransactionsSchema),
  getWalletTransactionsLagoId: oc
    .route({
      method: 'GET',
      path: '/wallet_transactions/{lago_id}',
      tags: ['wallets'],
      summary: 'Retrieve a wallet transaction',
      description: 'This endpoint is used to retrieve a specific wallet transaction.',
      successDescription: 'Wallet transaction',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['bb0a27be-51f7-4f4f-aad0-2abc80534c0f'] }) }),
    )
    .output(WalletTransactionSchema),
  postWalletTransactionsLagoIdPaymentUrl: oc
    .route({
      method: 'POST',
      path: '/wallet_transactions/{lago_id}/payment_url',
      tags: ['wallets'],
      summary: 'Generate a payment URL',
      description: 'This endpoint generates a checkout link for a specific wallet transaction.',
      successDescription: 'Payment URL has been generated',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WalletTransactionPaymentUrlSchema),
  getWalletTransactionsLagoIdConsumptions: oc
    .route({
      method: 'GET',
      path: '/wallet_transactions/{lago_id}/consumptions',
      tags: ['wallets'],
      summary: 'List all consumptions for a wallet transaction',
      description:
        'This endpoint is used to list all consumption records for an inbound wallet transaction. It shows how the credits from this inbound transaction were consumed by outbound transactions. Only available for traceable wallets.',
      successDescription: 'Wallet transaction consumptions',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(WalletTransactionConsumptionsPaginatedSchema),
  getWalletTransactionsLagoIdFundings: oc
    .route({
      method: 'GET',
      path: '/wallet_transactions/{lago_id}/fundings',
      tags: ['wallets'],
      summary: 'List all fundings for a wallet transaction',
      description:
        'This endpoint is used to list all funding records for an outbound wallet transaction. It shows which inbound transactions funded this outbound transaction. Only available for traceable wallets.',
      successDescription: 'Wallet transaction fundings',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(WalletTransactionFundingsPaginatedSchema),
  getWalletsLagoIdWalletTransactions: oc
    .route({
      method: 'GET',
      path: '/wallets/{lago_id}/wallet_transactions',
      tags: ['wallets'],
      summary: 'List all wallet transactions',
      description: 'This endpoint is used to list all wallet transactions.',
      successDescription: 'Wallet transactions',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['pending'] })
          .exactOptional(),
        transaction_status: z
          .string()
          .meta({ examples: ['purchased'] })
          .exactOptional(),
        transaction_type: z
          .string()
          .meta({ examples: ['inbound'] })
          .exactOptional(),
        'metadata[key]': z
          .string()
          .meta({ examples: ['someValue'] })
          .exactOptional(),
      }),
    )
    .output(WalletTransactionsPaginatedSchema),
  getWebhooksPublicKey: oc.route({
    method: 'GET',
    path: '/webhooks/public_key',
    tags: ['webhooks'],
    summary: 'Retrieve webhook public key',
    description:
      '**Deprecated.** Use `GET /webhooks/json_public_key` instead. This endpoint is used to retrieve the public key used to verify the webhook signature.',
    deprecated: true,
    successDescription: 'Public key',
  }),
  getWebhooksJsonPublicKey: oc
    .route({
      method: 'GET',
      path: '/webhooks/json_public_key',
      tags: ['webhooks'],
      summary: 'Retrieve webhook public key (JSON)',
      description:
        'This endpoint is used to retrieve the public key used to verify the webhook signature, wrapped in a JSON object. Prefer this endpoint over the deprecated `GET /webhooks/public_key`.',
      successDescription: 'Public key',
    })
    .output(WebhookPublicKeySchema),
  getWebhookEndpoints: oc
    .route({
      method: 'GET',
      path: '/webhook_endpoints',
      tags: ['webhook_endpoints'],
      summary: 'List all webhook endpoints',
      description:
        'This endpoint is used to list all webhook endpoints. The listed endpoints do not include their `signing_keys`.',
      successDescription: 'Webhook endpoints',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(WebhookEndpointsPaginatedSchema),
  postWebhookEndpoints: oc
    .route({
      method: 'POST',
      path: '/webhook_endpoints',
      tags: ['webhook_endpoints'],
      summary: 'Create a webhook endpoint',
      description:
        "This endpoint is used to create a webhook endpoint. An organization can have at most 10 webhook endpoints. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
      successDescription: 'Webhook endpoint created',
    })
    .input(WebhookEndpointCreateInputSchema)
    .output(WebhookEndpointSchema),
  getWebhookEndpointsLagoId: oc
    .route({
      method: 'GET',
      path: '/webhook_endpoints/{lago_id}',
      tags: ['webhook_endpoints'],
      summary: 'Retrieve a webhook endpoint',
      description:
        "This endpoint is used to retrieve an existing webhook endpoint. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
      successDescription: 'Webhook endpoint',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WebhookEndpointSchema),
  putWebhookEndpointsLagoId: oc
    .route({
      method: 'PUT',
      path: '/webhook_endpoints/{lago_id}',
      tags: ['webhook_endpoints'],
      summary: 'Update a webhook endpoint',
      description:
        "This endpoint is used to update an existing webhook endpoint. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
      successDescription: 'Webhook endpoint updated',
    })
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        webhook_endpoint: z.object({
          webhook_url: z
            .string()
            .meta({
              description:
                'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
              examples: ['https://foo.bar'],
            })
            .exactOptional(),
          signature_algo: z
            .enum(['jwt', 'hmac', 'standard_webhooks'])
            .meta({
              description:
                "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
              examples: ['hmac'],
            })
            .exactOptional(),
          name: z
            .string()
            .nullable()
            .meta({
              description: 'The name of the webhook endpoint.',
              examples: ['EC2-production'],
            })
            .exactOptional(),
          event_types: z
            .array(z.string())
            .nullable()
            .meta({
              description:
                'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
              examples: [['invoice.voided', 'customer.created']],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(WebhookEndpointSchema),
  deleteWebhookEndpointsLagoId: oc
    .route({
      method: 'DELETE',
      path: '/webhook_endpoints/{lago_id}',
      tags: ['webhook_endpoints'],
      summary: 'Delete a webhook endpoint',
      description:
        'This endpoint is used to delete an existing webhook endpoint. The deleted endpoint does not include its `signing_keys`.',
      successDescription: 'Webhook endpoint deleted',
    })
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WebhookEndpointSchema),
  postAddOnCreated: oc
    .route({
      method: 'POST',
      path: '/add_on_created',
      summary: 'A new add-on has been created',
      description: 'A new add-on has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('add_on.created'),
        object_type: z.literal('add_on'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        add_on: AddOnObjectSchema,
      }),
    ),
  postAddOnUpdated: oc
    .route({
      method: 'POST',
      path: '/add_on_updated',
      summary: 'An add-on has been updated',
      description: 'An add-on has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('add_on.updated'),
        object_type: z.literal('add_on'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        add_on: AddOnObjectSchema,
      }),
    ),
  postAddOnDeleted: oc
    .route({
      method: 'POST',
      path: '/add_on_deleted',
      summary: 'An add-on has been deleted',
      description: 'An add-on has been deleted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('add_on.deleted'),
        object_type: z.literal('add_on'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        add_on: AddOnObjectSchema,
      }),
    ),
  postAlertResolved: oc
    .route({
      method: 'POST',
      path: '/alert_resolved',
      summary: 'An alert was resolved',
      description:
        'One or more thresholds that had triggered the alert are no longer in alarm.\n\nOnly thresholds with `resolved` in their `notify_on` are announced, and only when Lago recorded an alarm for their code. A threshold that was already in alarm when it was created or opted in is recorded silently, so its first recovery is announced without an earlier `alert.triggered`. Pairing is by threshold code: a threshold replaced by another one with the same code resolves the alarm the first one raised.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('alert.resolved'),
        object_type: z.literal('resolved_alert'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        resolved_alert: ResolvedAlertObjectSchema,
      }),
    ),
  postAlertTriggered: oc
    .route({
      method: 'POST',
      path: '/alert_triggered',
      summary: 'A new alert was triggered',
      description: 'One or more thresholds defined in the alert were crossed',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('alert.triggered'),
        object_type: z.literal('triggered_alert'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        triggered_alert: TriggeredAlertObjectSchema,
      }),
    ),
  postBillableMetricCreated: oc
    .route({
      method: 'POST',
      path: '/billable_metric_created',
      summary: 'A new billable metric has been created',
      description: 'A new billable metric has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('billable_metric.created'),
        object_type: z.literal('billable_metric'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        billable_metric: BillableMetricObjectSchema,
      }),
    ),
  postBillableMetricUpdated: oc
    .route({
      method: 'POST',
      path: '/billable_metric_updated',
      summary: 'A billable metric has been updated',
      description: 'A billable metric has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('billable_metric.updated'),
        object_type: z.literal('billable_metric'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        billable_metric: BillableMetricObjectSchema,
      }),
    ),
  postBillableMetricDeleted: oc
    .route({
      method: 'POST',
      path: '/billable_metric_deleted',
      summary: 'A billable metric has been deleted',
      description: 'A billable metric has been deleted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('billable_metric.deleted'),
        object_type: z.literal('billable_metric'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        billable_metric: BillableMetricObjectSchema,
      }),
    ),
  postCustomerCreated: oc
    .route({
      method: 'POST',
      path: '/customer_created',
      summary: 'A new customer has been created',
      description: 'A new customer has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.created'),
        object_type: z.literal('customer'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        customer: CustomerObjectSchema,
      }),
    ),
  postCustomerUpdated: oc
    .route({
      method: 'POST',
      path: '/customer_updated',
      summary: 'A customer has been updated',
      description: 'A customer has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.updated'),
        object_type: z.literal('customer'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        customer: CustomerObjectSchema,
      }),
    ),
  postCustomerAccountingProviderCreated: oc
    .route({
      method: 'POST',
      path: '/customer_accounting_provider_created',
      summary: 'A customer was created on an accounting integration',
      description: 'A customer was created on an accounting integration',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.accounting_provider_created'),
        object_type: z.literal('customer'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        customer: CustomerObjectSchema,
      }),
    ),
  postCustomerAccountingProviderError: oc
    .route({
      method: 'POST',
      path: '/customer_accounting_provider_error',
      summary: 'An error was encountered while syncing a customer to an accounting provider',
      description: 'An error was encountered while syncing a customer to an accounting provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.accounting_provider_error'),
        object_type: z.literal('accounting_provider_customer_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        accounting_provider_customer_error: CustomerIntegrationErrorObjectSchema,
      }),
    ),
  postCustomerCrmProviderCreated: oc
    .route({
      method: 'POST',
      path: '/customer_crm_provider_created',
      summary: 'A customer has been created in the CRM provider',
      description: 'A customer has been created in the CRM provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.crm_provider_created'),
        object_type: z.literal('customer'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        customer: CustomerObjectSchema,
      }),
    ),
  postCustomerCrmProviderError: oc
    .route({
      method: 'POST',
      path: '/customer_crm_provider_error',
      summary: 'An error was encountered while syncing a customer to a CRM provider',
      description: 'An error was encountered while syncing a customer to a CRM provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.crm_provider_error'),
        object_type: z.literal('crm_provider_customer_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        crm_provider_customer_error: CustomerIntegrationErrorObjectSchema,
      }),
    ),
  postCustomerPaymentProviderCreated: oc
    .route({
      method: 'POST',
      path: '/customer_payment_provider_created',
      summary: 'A customer has been created on a payment provider',
      description: 'A customer has been created on a payment provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.payment_provider_created'),
        object_type: z.literal('customer'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        customer: CustomerObjectSchema,
      }),
    ),
  postCustomerPaymentProviderError: oc
    .route({
      method: 'POST',
      path: '/customer_payment_provider_error',
      summary: 'An error was encountered while syncing a customer to a payment provider',
      description: 'An error was encountered while syncing a customer to a payment provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.payment_provider_error'),
        object_type: z.literal('payment_provider_customer_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_provider_customer_error: CustomerPaymentProviderErrorObjectSchema,
      }),
    ),
  postCustomerCheckoutUrlGenerated: oc
    .route({
      method: 'POST',
      path: '/customer_checkout_url_generated',
      summary: 'A checkout URL was generated for a customer',
      description: 'A checkout URL was generated for a customer',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.checkout_url_generated'),
        object_type: z.literal('payment_provider_customer_checkout_url'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_provider_customer_checkout_url: CustomerCheckoutUrlSchema,
      }),
    ),
  postCustomerTaxProviderError: oc
    .route({
      method: 'POST',
      path: '/customer_tax_provider_error',
      summary: 'An error was encountered while fetching taxes for a customer on a tax provider',
      description: 'An error was encountered while fetching taxes for a customer on a tax provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.tax_provider_error'),
        object_type: z.literal('tax_provider_customer_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        tax_provider_customer_error: CustomerTaxProviderErrorObjectSchema,
      }),
    ),
  postCustomerViesCheck: oc
    .route({
      method: 'POST',
      path: '/customer_vies_check',
      summary: 'VIES VAT number has been checked for a customer',
      description: 'VIES VAT number has been checked for a customer',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('customer.vies_check'),
        object_type: z.literal('customer'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        customer: CustomerViesCheckObjectSchema,
      }),
    ),
  postCreditNoteCreated: oc
    .route({
      method: 'POST',
      path: '/credit_note_created',
      summary: 'A new credit note has been created',
      description: 'A new credit note has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('credit_note.created'),
        object_type: z.literal('credit_note'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        credit_note: CreditNoteExtendedObjectSchema,
      }),
    ),
  postCreditNoteGenerated: oc
    .route({
      method: 'POST',
      path: '/credit_note_generated',
      summary: 'A new credit note PDF has been generated',
      description: 'A new credit note PDF has been generated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('credit_note.generated'),
        object_type: z.literal('credit_note'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        credit_note: CreditNoteExtendedObjectSchema,
      }),
    ),
  postCreditNoteProviderRefundFailure: oc
    .route({
      method: 'POST',
      path: '/credit_note_provider_refund_failure',
      summary: 'The refund of a credit note has failed on a payment provider',
      description: 'The refund of a credit note has failed on a payment provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('credit_note.refund_failure'),
        object_type: z.literal('credit_note_payment_provider_refund_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        credit_note_payment_provider_refund_error: CreditNotePaymentProviderRefundErrorSchema,
      }),
    ),
  postCouponCreated: oc
    .route({
      method: 'POST',
      path: '/coupon_created',
      summary: 'A new coupon has been created',
      description: 'A new coupon has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('coupon.created'),
        object_type: z.literal('coupon'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        coupon: CouponObjectSchema,
      }),
    ),
  postCouponUpdated: oc
    .route({
      method: 'POST',
      path: '/coupon_updated',
      summary: 'A coupon has been updated',
      description: 'A coupon has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('coupon.updated'),
        object_type: z.literal('coupon'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        coupon: CouponObjectSchema,
      }),
    ),
  postCouponDeleted: oc
    .route({
      method: 'POST',
      path: '/coupon_deleted',
      summary: 'A coupon has been deleted',
      description: 'A coupon has been deleted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('coupon.deleted'),
        object_type: z.literal('coupon'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        coupon: CouponObjectSchema,
      }),
    ),
  postCouponTerminated: oc
    .route({
      method: 'POST',
      path: '/coupon_terminated',
      summary: 'A coupon has been terminated',
      description: 'A coupon has been terminated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('coupon.terminated'),
        object_type: z.literal('coupon'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        coupon: CouponObjectSchema,
      }),
    ),
  postDunningCampaignFinished: oc
    .route({
      method: 'POST',
      path: '/dunning_campaign_finished',
      summary: 'The dunning campaign has been completed for a customer',
      description: 'The dunning campaign has been completed for a customer',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('dunning_campaign.finished'),
        object_type: z.literal('dunning_campaign'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        dunning_campaign: DunningCampaignFinishedObjectSchema,
      }),
    ),
  postEventError: oc
    .route({
      method: 'POST',
      path: '/event_error',
      summary: 'An error has been detected on an event',
      description: 'An error has been detected on an event',
      deprecated: true,
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('event.error'),
        object_type: z.literal('event_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        event_error: EventErrorsObjectSchema,
      }),
    ),
  postEventsErrors: oc
    .route({
      method: 'POST',
      path: '/events_errors',
      summary: 'Errors were encountered while post-processing some events',
      description: 'Errors were encountered while post-processing some events',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('events.errors'),
        object_type: z.literal('events_errors'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        events_errors: EventsErrorsObjectSchema,
      }),
    ),
  postFeatureCreated: oc
    .route({
      method: 'POST',
      path: '/feature_created',
      summary: 'A new feature has been created',
      description: 'A new feature has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('feature.created'),
        object_type: z.literal('feature'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        feature: FeatureObjectSchema,
      }),
    ),
  postFeatureUpdated: oc
    .route({
      method: 'POST',
      path: '/feature_updated',
      summary: 'A feature has been updated',
      description: 'A feature has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('feature.updated'),
        object_type: z.literal('feature'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        feature: FeatureObjectSchema,
      }),
    ),
  postFeatureDeleted: oc
    .route({
      method: 'POST',
      path: '/feature_deleted',
      summary: 'A feature has been deleted',
      description: 'A feature has been deleted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('feature.deleted'),
        object_type: z.literal('feature'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        feature: FeatureObjectSchema,
      }),
    ),
  postFeeCreated: oc
    .route({
      method: 'POST',
      path: '/fee_created',
      summary: 'A pay in advance fee has been created',
      description: 'A pay in advance fee has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('fee.created'),
        object_type: z.literal('fee'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        fee: FeeObjectSchema,
      }),
    ),
  postFeeTaxProviderError: oc
    .route({
      method: 'POST',
      path: '/fee_tax_provider_error',
      summary: 'An error was encountered while fetching taxes for a fee on a tax provider',
      description: 'An error was encountered while fetching taxes for a fee on a tax provider',
      deprecated: true,
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('fee.tax_provider_error'),
        object_type: z.literal('tax_provider_fee_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        tax_provider_fee_error: FeeTaxProviderErrorObjectSchema,
      }),
    ),
  postInvoiceCreated: oc
    .route({
      method: 'POST',
      path: '/invoice_created',
      summary: 'A new invoice has been emitted',
      description: 'A new invoice has been emitted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.created'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postInvoiceOneOffCreated: oc
    .route({
      method: 'POST',
      path: '/invoice_one_off_created',
      summary: 'A new one off invoice has been emitted',
      description: 'A new one off invoice has been emitted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.one_off_created'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postInvoicePaidCreditAdded: oc
    .route({
      method: 'POST',
      path: '/invoice_paid_credit_added',
      summary: 'A new prepaid credit invoice has been emitted',
      description: 'A new prepaid credit invoice has been emitted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.paid_credit_added'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postInvoiceGenerated: oc
    .route({
      method: 'POST',
      path: '/invoice_generated',
      summary: 'A new invoice PDF has been generated',
      description: 'A new invoice PDF has been generated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.generated'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postInvoiceDrafted: oc
    .route({
      method: 'POST',
      path: '/invoice_drafted',
      summary: 'A new draft invoice has been emitted',
      description: 'A new draft invoice has been emitted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.drafted'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postInvoiceReadyToFinalize: oc
    .route({
      method: 'POST',
      path: '/invoice_ready_to_finalize',
      summary: 'A draft invoice is ready to be finalized',
      description:
        'A draft invoice is ready to be finalized (taxes are resolved). Sent when the draft invoice is created if no tax provider call is pending, or once the tax provider has returned taxes for the draft invoice.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.ready_to_finalize'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postInvoiceVoided: oc
    .route({
      method: 'POST',
      path: '/invoice_voided',
      summary: 'An invoice has been voided',
      description: 'An invoice has been voided',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.voided'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postInvoiceDeleted: oc
    .route({
      method: 'POST',
      path: '/invoice_deleted',
      summary: 'A draft invoice has been deleted',
      description: 'A draft invoice has been deleted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.deleted'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postInvoicePaymentDisputeLost: oc
    .route({
      method: 'POST',
      path: '/invoice_payment_dispute_lost',
      summary: 'A payment dispute has been lost for an invoice payment',
      description: 'A payment dispute has been lost for an invoice payment',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.payment_dispute_lost'),
        object_type: z.literal('payment_dispute_lost'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_dispute_lost: InvoicePaymentDisputeLostObjectSchema,
      }),
    ),
  postInvoicePaymentStatusUpdated: oc
    .route({
      method: 'POST',
      path: '/invoice_payment_status_updated',
      summary: 'The payment status of an invoice has been updated',
      description: 'The payment status of an invoice has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.payment_status_updated'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postInvoicePaymentOverdue: oc
    .route({
      method: 'POST',
      path: '/invoice_payment_overdue',
      summary: 'An invoice payment is overdue',
      description: 'An invoice payment is overdue',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.payment_overdue'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postInvoicePaymentFailure: oc
    .route({
      method: 'POST',
      path: '/invoice_payment_failure',
      summary: 'A payment attempt for an invoice has failed on a payment provider',
      description: 'A payment attempt for an invoice has failed on a payment provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.payment_failure'),
        object_type: z.literal('payment_provider_invoice_payment_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_provider_invoice_payment_error: InvoicePaymentFailureObjectSchema,
      }),
    ),
  postInvoiceResynced: oc
    .route({
      method: 'POST',
      path: '/invoice_resynced',
      summary: 'An invoice has been resynced with Salesforce',
      description: 'An invoice has been resynced with Salesforce',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('invoice.resynced'),
        object_type: z.literal('invoice'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        invoice: InvoiceObjectExtendedSchema,
      }),
    ),
  postIntegrationProviderError: oc
    .route({
      method: 'POST',
      path: '/integration_provider_error',
      summary: 'An error was encountered while processing data on an integration',
      description: 'An error was encountered while processing data on an integration',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('integration.provider_error'),
        object_type: z.literal('provider_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        provider_error: IntegrationProviderErrorObjectSchema,
      }),
    ),
  postOrderCreated: oc
    .route({
      method: 'POST',
      path: '/order_created',
      summary: 'An order has been created from a signed order form',
      description:
        'An order has been created from a signed order form. It always follows an `order_form.signed` event, emitted in the same transaction.\nThe `billing_snapshot` returned by the REST endpoints is omitted from this payload, being a heavy blob; retrieve the order to get it.\nThis is a premium feature.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('order.created'),
        object_type: z.literal('order'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        order: OrderObjectSchema,
      }),
    ),
  postOrderExecuted: oc
    .route({
      method: 'POST',
      path: '/order_executed',
      summary: 'An order has been executed',
      description:
        'An order has been carried out, and what it produced is listed in `execution_record`. For an `execute_in_lago` order that means the subscriptions, coupons, wallets or one-off invoice the quote described; an `order_only` order records the mode and the timestamp alone.\nIt is emitted on success only: a failed attempt is rolled back and leaves the order in the `failed` status with the reasons in `execution_record.errors`, without emitting anything.\nThe `billing_snapshot` returned by the REST endpoints is omitted from this payload, being a heavy blob; retrieve the order to get it.\nThis is a premium feature.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('order.executed'),
        object_type: z.literal('order'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        order: OrderObjectSchema,
      }),
    ),
  postOrderFormCreated: oc
    .route({
      method: 'POST',
      path: '/order_form_created',
      summary: 'An order form has been generated from an approved quote',
      description:
        "An order form has been generated from an approved quote version, and is now waiting for the customer's signature. It always follows a `quote.approved` event, emitted in the same transaction.\nThis is a premium feature.",
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('order_form.created'),
        object_type: z.literal('order_form'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        order_form: OrderFormObjectSchema,
      }),
    ),
  postOrderFormSigned: oc
    .route({
      method: 'POST',
      path: '/order_form_signed',
      summary: 'An order form has been marked as signed',
      description:
        'An order form has been marked as signed. An order is created from it in the same transaction, so an `order.created` event follows.\nThis is a premium feature.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('order_form.signed'),
        object_type: z.literal('order_form'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        order_form: OrderFormObjectSchema,
      }),
    ),
  postOrderFormExpired: oc
    .route({
      method: 'POST',
      path: '/order_form_expired',
      summary: 'An order form has expired',
      description:
        "An order form reached its `expires_at` without being signed, and is no longer actionable. Expiry is detected by an hourly job comparing calendar dates in the customer's timezone, falling back to the billing entity's and then to UTC, so the event is emitted during the day the order form expires rather than at the exact `expires_at` time. It cascades to the quote version the order form was generated from, so a `quote.voided` event with the `cascade_of_expired` reason follows.\nThis is a premium feature.",
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('order_form.expired'),
        object_type: z.literal('order_form'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        order_form: OrderFormObjectSchema,
      }),
    ),
  postOrderFormVoided: oc
    .route({
      method: 'POST',
      path: '/order_form_voided',
      summary: 'An order form has been voided',
      description:
        'An order form has been voided before being signed. It cascades to the quote version the order form was generated from, so a `quote.voided` event with the `cascade_of_voided` reason follows.\nThis is a premium feature.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('order_form.voided'),
        object_type: z.literal('order_form'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        order_form: OrderFormObjectSchema,
      }),
    ),
  postPaymentRequiresAction: oc
    .route({
      method: 'POST',
      path: '/payment_requires_action',
      summary: 'An action is required to process a payment',
      description: 'An action is required to process a payment',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('payment.requires_action'),
        object_type: z.literal('payment'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment: PaymentObjectSchema,
      }),
    ),
  postPaymentSucceeded: oc
    .route({
      method: 'POST',
      path: '/payment_succeeded',
      summary: 'A payment has been successfully processed',
      description: 'A payment has been successfully processed by the payment provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('payment.succeeded'),
        object_type: z.literal('payment'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment: PaymentObjectSchema,
      }),
    ),
  postPaymentProviderError: oc
    .route({
      method: 'POST',
      path: '/payment_provider_error',
      summary: 'An error was raised by a payment provider',
      description: 'An error was raised by a payment provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('payment_provider.error'),
        object_type: z.literal('payment_provider_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_provider_error: PaymentProviderErrorObjectSchema,
      }),
    ),
  postPaymentReceiptCreated: oc
    .route({
      method: 'POST',
      path: '/payment_receipt_created',
      summary: 'A new payment receipt has been created',
      description: 'A new payment receipt has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('payment_receipt.created'),
        object_type: z.literal('payment_receipt'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_receipt: PaymentReceiptObjectSchema,
      }),
    ),
  postPaymentReceiptGenerated: oc
    .route({
      method: 'POST',
      path: '/payment_receipt_generated',
      summary: 'The PDF of a payment receipt has been generated',
      description: 'The PDF of a payment receipt has been generated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('payment_receipt.generated'),
        object_type: z.literal('payment_receipt'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_receipt: PaymentReceiptObjectSchema,
      }),
    ),
  postPaymentRequestCreated: oc
    .route({
      method: 'POST',
      path: '/payment_request_created',
      summary: 'A new payment request has been created',
      description: 'A new payment request has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('payment_request.created'),
        object_type: z.literal('payment_request'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_request: PaymentRequestObjectSchema,
      }),
    ),
  postPaymentRequestPaymentFailure: oc
    .route({
      method: 'POST',
      path: '/payment_request_payment_failure',
      summary: 'A payment attempt for a payment request has failed on a payment provider',
      description: 'A payment attempt for a payment request has failed on a payment provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('payment_request.payment_failure'),
        object_type: z.literal('payment_provider_payment_request_payment_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_provider_payment_request_payment_error: PaymentRequestPaymentFailureObjectSchema,
      }),
    ),
  postPaymentRequestPaymentStatusUpdated: oc
    .route({
      method: 'POST',
      path: '/payment_request_payment_status_updated',
      summary: 'The payment status of a payment request has been updated',
      description: 'The payment status of a payment request has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('payment_request.payment_status_updated'),
        object_type: z.literal('payment_request'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_request: PaymentRequestObjectSchema,
      }),
    ),
  postPlanCreated: oc
    .route({
      method: 'POST',
      path: '/plan_created',
      summary: 'A new plan has been created',
      description: 'A new plan has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('plan.created'),
        object_type: z.literal('plan'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        plan: PlanObjectSchema,
      }),
    ),
  postPlanUpdated: oc
    .route({
      method: 'POST',
      path: '/plan_updated',
      summary: 'A plan has been updated',
      description: 'A plan has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('plan.updated'),
        object_type: z.literal('plan'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        plan: PlanObjectSchema,
      }),
    ),
  postPlanDeleted: oc
    .route({
      method: 'POST',
      path: '/plan_deleted',
      summary: 'A plan has been deleted',
      description: 'A plan has been deleted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('plan.deleted'),
        object_type: z.literal('plan'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        plan: PlanObjectSchema,
      }),
    ),
  postQuoteCreated: oc
    .route({
      method: 'POST',
      path: '/quote_created',
      summary: 'A new quote has been created',
      description:
        'A new quote has been created. The payload names the initial `draft` version of the quote, numbered 1.\nThis is a premium feature.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('quote.created'),
        object_type: z.literal('quote'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        quote: QuoteWithVersionObjectSchema,
      }),
    ),
  postQuoteApproved: oc
    .route({
      method: 'POST',
      path: '/quote_approved',
      summary: 'A quote has been approved',
      description:
        'A version of a quote has been approved. An order form is generated from it in the same transaction, so an `order_form.created` event follows.\nThis is a premium feature.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('quote.approved'),
        object_type: z.literal('quote'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        quote: QuoteWithVersionObjectSchema,
      }),
    ),
  postQuoteVoided: oc
    .route({
      method: 'POST',
      path: '/quote_voided',
      summary: 'A quote has been voided',
      description:
        'A version of a quote has been voided. It is emitted whichever way the version was voided, so read `version.void_reason` to tell them apart: `manual` for an explicit void, `superseded` when the version was cloned into a new draft, `cascade_of_expired` or `cascade_of_voided` when the order form generated from it expired or was voided.\nThis is a premium feature.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('quote.voided'),
        object_type: z.literal('quote'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        quote: QuoteWithVersionObjectSchema,
      }),
    ),
  postSubscriptionTerminated: oc
    .route({
      method: 'POST',
      path: '/subscription_terminated',
      summary: 'A subscription has been terminated',
      description: 'A subscription has been terminated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('subscription.terminated'),
        object_type: z.literal('subscription'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
  postSubscriptionIncomplete: oc
    .route({
      method: 'POST',
      path: '/subscription_incomplete',
      summary: 'A subscription is incomplete and waiting for payment',
      description:
        'A payment-gated subscription has been created in the `incomplete` state and is waiting for the gating payment to succeed before it is activated.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('subscription.incomplete'),
        object_type: z.literal('subscription'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
  postSubscriptionCanceled: oc
    .route({
      method: 'POST',
      path: '/subscription_canceled',
      summary: 'A subscription has been canceled',
      description:
        'A subscription has been canceled before its activation. For payment-gated subscriptions this happens when the gating payment fails or the activation rule expires, in which case the `cancellation_reason` field is set.',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('subscription.canceled'),
        object_type: z.literal('subscription'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
  postSubscriptionStarted: oc
    .route({
      method: 'POST',
      path: '/subscription_started',
      summary: 'A subscription has started',
      description: 'A subscription has started',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('subscription.started'),
        object_type: z.literal('subscription'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
  postSubscriptionUpdated: oc
    .route({
      method: 'POST',
      path: '/subscription_updated',
      summary: 'A subscription has been updated',
      description: 'A subscription has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('subscription.updated'),
        object_type: z.literal('subscription'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
  postSubscriptionTerminationAlert: oc
    .route({
      method: 'POST',
      path: '/subscription_termination_alert',
      summary: 'A subscription will be terminated in the future',
      description: 'A subscription will be terminated in the future',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('subscription.termination_alert'),
        object_type: z.literal('subscription'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
  postSubscriptionTrialEnded: oc
    .route({
      method: 'POST',
      path: '/subscription_trial_ended',
      summary: 'A subscription trial period has ended',
      description: 'A subscription trial period has ended',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('subscription.trial_ended'),
        object_type: z.literal('subscription'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        subscription: SubscriptionWithCustomerObjectSchema,
      }),
    ),
  postSubscriptionUsageThresholdReached: oc
    .route({
      method: 'POST',
      path: '/subscription_usage_threshold_reached',
      summary: 'A usage threshold has been reached by a subscription',
      description: 'A usage threshold has been reached by a subscription',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('subscription.usage_threshold_reached'),
        object_type: z.literal('subscription'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        subscription: SubscriptionWithThresholdObjectSchema,
      }),
    ),
  postWalletCreated: oc
    .route({
      method: 'POST',
      path: '/wallet_created',
      summary: 'A new wallet has been created',
      description: 'A new wallet has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('wallet.created'),
        object_type: z.literal('wallet'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        wallet: WalletObjectSchema,
      }),
    ),
  postWalletUpdated: oc
    .route({
      method: 'POST',
      path: '/wallet_updated',
      summary: 'A wallet has been updated',
      description: 'A wallet has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('wallet.updated'),
        object_type: z.literal('wallet'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        wallet: WalletObjectSchema,
      }),
    ),
  postWalletTerminated: oc
    .route({
      method: 'POST',
      path: '/wallet_terminated',
      summary: 'A wallet has been terminated',
      description: 'A wallet has been terminated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('wallet.terminated'),
        object_type: z.literal('wallet'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        wallet: WalletObjectSchema,
      }),
    ),
  postWalletDepletedOngoingBalance: oc
    .route({
      method: 'POST',
      path: '/wallet_depleted_ongoing_balance',
      summary: 'The balance of a wallet has been depleted',
      description: 'The balance of a wallet has been depleted',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('wallet.depleted_ongoing_balance'),
        object_type: z.literal('wallet'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        wallet: WalletObjectSchema,
      }),
    ),
  postWalletTransactionCreated: oc
    .route({
      method: 'POST',
      path: '/wallet_transaction_created',
      summary: 'A new wallet transaction has been created',
      description: 'A new wallet transaction has been created',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('wallet_transaction.created'),
        object_type: z.literal('wallet_transaction'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        wallet_transaction: WalletTransactionObjectExtendedSchema,
      }),
    ),
  postWalletTransactionUpdated: oc
    .route({
      method: 'POST',
      path: '/wallet_transaction_updated',
      summary: 'A wallet transaction has been updated',
      description: 'A wallet transaction has been updated',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('wallet_transaction.updated'),
        object_type: z.literal('wallet_transaction'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        wallet_transaction: WalletTransactionObjectExtendedSchema,
      }),
    ),
  postWalletTransactionPaymentFailure: oc
    .route({
      method: 'POST',
      path: '/wallet_transaction_payment_failure',
      summary: 'A payment attempt for a wallet transaction has failed on a payment provider',
      description: 'A payment attempt for a wallet transaction has failed on a payment provider',
      successDescription: 'Return a 200 status to indicate that the data was received successfully',
    })
    .input(
      z.object({
        webhook_type: z.literal('wallet_transaction.payment_failure'),
        object_type: z.literal('payment_provider_wallet_transaction_payment_error'),
        organization_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the organization, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        payment_provider_wallet_transaction_payment_error:
          WalletTransactionPaymentFailureObjectSchema,
      }),
    ),
}
