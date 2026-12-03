import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AlertBaseInputSchema,
  AppliedCouponSchema,
  AppliedCouponsPaginatedSchema,
  AttributedUsageSchema,
  CountrySchema,
  CreditNotesPaginatedSchema,
  CurrencySchema,
  CustomerCheckoutUrlSchema,
  CustomerCreateInputSchema,
  CustomerPastUsageSchema,
  CustomerProjectedUsageSchema,
  CustomerSchema,
  CustomerUsageSchema,
  CustomersPaginatedSchema,
  InvoiceCustomSectionInputSchema,
  InvoicesPaginatedSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  PaymentMethodReferenceSchema,
  PaymentMethodSchema,
  PaymentMethodsPaginatedSchema,
  PaymentRequestsPaginatedSchema,
  PaymentTermObjectSchema,
  PaymentsPaginatedSchema,
  SubscriptionsPaginatedSchema,
  WalletAlertBatchCreateInputSchema,
  WalletAlertCreateInputSchema,
  WalletAlertSchema,
  WalletAlertsSchema,
  WalletBaseInputSchema,
  WalletFeeTypeEnumSchema,
  WalletMetadataResponseSchema,
  WalletSchema,
  WalletsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          'account_type[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['customer', 'partner'])).annotate({
              jsonSchemaExamples: [['customer', 'partner']],
            }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
          search_term: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
          ),
          'countries[]': Schema.optionalKey(
            Schema.Array(CountrySchema).annotate({ jsonSchemaExamples: [['US', 'FR']] }),
          ),
          'states[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['CA', 'Paris']] }),
          ),
          'zipcodes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['10115', '75001']] }),
          ),
          'currencies[]': Schema.optionalKey(
            Schema.Array(CurrencySchema).annotate({ jsonSchemaExamples: [['USD', 'EUR']] }),
          ),
          has_tax_identification_number: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          'metadata[key]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['value'] }),
          ),
          customer_type: Schema.optionalKey(
            Schema.Literals(['company', 'individual']).annotate({
              jsonSchemaExamples: ['company'],
            }),
          ),
          has_customer_type: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomersPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure
    .input(Schema.toStandardSchemaV1(CustomerCreateInputSchema))
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdAppliedCoupons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'terminated']).annotate({ jsonSchemaExamples: ['active'] }),
          ),
          'coupon_code[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppliedCouponsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          applied_coupon_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppliedCouponSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdCreditNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          issuing_date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-07-08'] }),
          ),
          issuing_date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-09'] }),
          ),
          search_term: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane'] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          reason: Schema.optionalKey(
            Schema.Literals([
              'product_unsatisfactory',
              'order_change',
              'order_cancellation',
              'fraudulent_charge',
              'duplicated_charge',
              'other',
            ]),
          ),
          credit_status: Schema.optionalKey(Schema.Literals(['available', 'consumed', 'voided'])),
          refund_status: Schema.optionalKey(Schema.Literals(['pending', 'succeeded', 'failed'])),
          invoice_number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['INV-001-002'] }),
          ),
          purchase_order_number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PO-123'] }),
          ),
          amount_from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [9000] }),
          ),
          amount_to: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100000] }),
          ),
          'types[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['credit', 'refund', 'offset'])).annotate({
              jsonSchemaExamples: [['credit', 'refund']],
            }),
          ),
          self_billed: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditNotesPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          amount_from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [9000] }),
          ),
          amount_to: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100000] }),
          ),
          issuing_date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-07-08'] }),
          ),
          issuing_date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-09'] }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'finalized', 'failed', 'pending', 'voided']),
          ),
          'statuses[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['draft', 'finalized', 'failed', 'pending', 'voided'])),
          ),
          payment_status: Schema.optionalKey(Schema.Literals(['pending', 'failed', 'succeeded'])),
          'payment_statuses[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['pending', 'failed', 'succeeded'])),
          ),
          payment_overdue: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          search_term: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane'] })),
          payment_dispute_lost: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          invoice_type: Schema.optionalKey(
            Schema.Literals([
              'subscription',
              'add_on',
              'credit',
              'one_off',
              'advance_charges',
              'progressive_billing',
            ]),
          ),
          self_billed: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          partially_paid: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          'settlements[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['payment', 'credit_note'])).annotate({
              jsonSchemaExamples: [['payment', 'credit_note']],
            }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['acme_corp', 'foo_bar']],
            }),
          ),
          'metadata[key]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['someValue'] }),
          ),
          purchase_order_number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PO-123'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicesPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdPaymentRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          payment_status: Schema.optionalKey(
            Schema.Literals(['pending', 'failed', 'succeeded']).annotate({
              jsonSchemaExamples: ['pending'],
            }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentRequestsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdPortalUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer: Schema.Struct({
            portal_url: Schema.String.annotate({
              description: 'An embeddable link for displaying a customer portal',
              jsonSchemaExamples: ['https://app.lago.com/customer-portal/1234567890'],
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          external_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['subscription_premium'] }),
          ),
          plan_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['premium'] }),
          ),
          overridden: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          'status[]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['pending', 'canceled', 'terminated', 'active', 'incomplete']),
            ).annotate({ jsonSchemaExamples: [['active', 'pending']] }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdWallets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          'billing_entity_codes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersExternalCustomerIdWallets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet: WalletBaseInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdWalletsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersExternalCustomerIdWalletsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          wallet: Schema.Struct({
            name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The name of the wallet.',
                jsonSchemaExamples: ['new_name'],
              }),
            ),
            code: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The code of the wallet.',
                jsonSchemaExamples: ['prepaid'],
              }),
            ),
            priority: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(50),
              ).annotate({
                description:
                  'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
                jsonSchemaExamples: [50],
              }),
            ),
            expiration_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
                jsonSchemaExamples: ['2022-07-07T23:59:59Z'],
              }),
            ),
            invoice_requires_successful_payment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                jsonSchemaExamples: [false],
              }),
            ),
            invoice_usage_on_expiration: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
                jsonSchemaExamples: [false],
              }),
            ),
            paid_top_up_min_amount_cents: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'The minimum amount, in cents, of a single paid top-up transaction.',
                jsonSchemaExamples: [100],
              }),
            ),
            paid_top_up_max_amount_cents: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'The maximum amount, in cents, of a single paid top-up transaction.',
                jsonSchemaExamples: [1000],
              }),
            ),
            billing_entity_code: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The code of the billing entity associated with the wallet.',
                jsonSchemaExamples: ['default'],
              }),
            ),
            purchase_order_number: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
                jsonSchemaExamples: ['PO-123'],
              }),
            ),
            payment_term: Schema.optionalKey(
              Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
                description:
                  'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
              }),
            ),
            invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
            recurring_transaction_rules: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  lago_id: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
                      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                    }),
                  ),
                  trigger: Schema.Literals(['interval', 'threshold']).annotate({
                    description: 'The trigger. Possible values are `interval` or `threshold`.',
                    jsonSchemaExamples: ['interval'],
                  }),
                  method: Schema.optionalKey(
                    Schema.Literals(['fixed', 'target']).annotate({
                      description:
                        'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                      jsonSchemaExamples: ['target'],
                    }),
                  ),
                  interval: Schema.optionalKey(
                    Schema.Literals([
                      'weekly',
                      'monthly',
                      'quarterly',
                      'semiannual',
                      'yearly',
                    ]).annotate({
                      description:
                        'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                      jsonSchemaExamples: ['monthly'],
                    }),
                  ),
                  threshold_credits: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
                      description:
                        'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                      jsonSchemaExamples: ['20.0'],
                    }),
                  ),
                  paid_credits: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)),
                    ).annotate({
                      description:
                        'The number of paid credits. Required only if there is no granted credits.',
                      jsonSchemaExamples: ['20.0'],
                    }),
                  ),
                  granted_credits: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)),
                    ).annotate({
                      description:
                        'The number of free granted credits. Required only if there is no paid credits.',
                      jsonSchemaExamples: ['10.0'],
                    }),
                  ),
                  grants_target_top_up: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description:
                        'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                      jsonSchemaExamples: [false],
                    }),
                  ),
                  started_at: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({
                      description:
                        'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                      jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
                    }),
                  ),
                  expiration_at: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({
                      description:
                        'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                      jsonSchemaExamples: ['2023-09-30T23:59:59Z'],
                    }),
                  ),
                  target_ongoing_balance: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
                      description:
                        'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                      jsonSchemaExamples: ['200.0'],
                    }),
                  ),
                  invoice_requires_successful_payment: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                      jsonSchemaExamples: [false],
                    }),
                  ),
                  transaction_metadata: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        key: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The unique identifier for the attribute.',
                          }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The value associated with the key.',
                          }),
                        ),
                      }),
                    ).annotate({
                      description:
                        'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                      jsonSchemaExamples: [
                        [
                          { key: 'example_key', value: 'example_value' },
                          { key: 'another_key', value: 'another_value' },
                        ],
                      ],
                    }),
                  ),
                  transaction_name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                      jsonSchemaExamples: ["Tokens for models 'high-fidelity-boost'"],
                    }),
                  ),
                  purchase_order_number: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                      jsonSchemaExamples: ['PO-123'],
                    }),
                  ),
                  ignore_paid_top_up_limits: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                      jsonSchemaExamples: [false],
                    }),
                  ),
                  invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
                  payment_method: Schema.optionalKey(
                    PaymentMethodReferenceSchema.annotate({
                      description:
                        'Optional payment method to use for processing recurring top-up payments.',
                    }),
                  ),
                }).annotate({
                  description: 'Object that represents rule for wallet recurring transactions.',
                }),
              ).annotate({
                description:
                  'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
              }),
            ),
            payment_method: Schema.optionalKey(
              PaymentMethodReferenceSchema.annotate({
                description:
                  'Optional payment method to use for processing wallet top-up payments.',
              }),
            ),
            applies_to: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  fee_types: Schema.optionalKey(
                    Schema.NullOr(Schema.Array(WalletFeeTypeEnumSchema)).annotate({
                      description:
                        "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                      jsonSchemaExamples: [['charge']],
                    }),
                  ),
                  billable_metric_codes: Schema.optionalKey(
                    Schema.NullOr(Schema.Array(Schema.String)).annotate({
                      description:
                        "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                      jsonSchemaExamples: [[]],
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
              }),
            ),
            metadata: Schema.optionalKey(MetadataInputSchema),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdWalletsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersExternalCustomerIdWalletsWalletCodeMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          metadata: MetadataObjectSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdWalletsWalletCodeMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomersExternalCustomerIdWalletsWalletCodeMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          metadata: MetadataObjectSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          key: Schema.String.annotate({ jsonSchemaExamples: ['external_id'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdWalletsWalletCodeAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletAlertsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersExternalCustomerIdWalletsWalletCodeAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          body: Schema.Union([WalletAlertCreateInputSchema, WalletAlertBatchCreateInputSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([WalletAlertSchema, WalletAlertsSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdWalletsWalletCodeAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdWalletsWalletCodeAlertsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['balance_threshold_alert'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletAlertSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersExternalCustomerIdWalletsWalletCodeAlertsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['balance_threshold_alert'] }),
          alert: (() => {
            const M0 = AlertBaseInputSchema
            const M1 = Schema.Struct({
              code: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Unique code used to identify the alert.',
                  jsonSchemaExamples: ['wallet_balance_alert'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The name of the alert.',
                  jsonSchemaExamples: ['Wallet Balance Alert'],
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletAlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['balance_threshold_alert'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WalletAlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdCurrentUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          external_subscription_id: Schema.String.annotate({
            jsonSchemaExamples: ['sub_1234567890'],
          }),
          apply_taxes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [true] }),
          charge_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          charge_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          ),
          billable_metric_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          ),
          group: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ cloud: 'aws' }],
            }),
          ),
          filter_by_charge_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          filter_by_charge_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          ),
          filter_by_group: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ cloud: 'aws' }],
            }),
          ),
          full_usage: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [true] }),
          filter_by_presentation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["engineering", "operations"]'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdProjectedUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          external_subscription_id: Schema.String.annotate({
            jsonSchemaExamples: ['sub_1234567890'],
          }),
          apply_taxes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [true] }),
          charge_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          charge_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          ),
          billable_metric_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          ),
          group: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ cloud: 'aws' }],
            }),
          ),
          filter_by_presentation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["engineering", "operations"]'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerProjectedUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdPastUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          external_subscription_id: Schema.String.annotate({
            jsonSchemaExamples: ['sub_1234567890'],
          }),
          billable_metric_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cpu'] }),
          ),
          periods_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerPastUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdAttributedUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          external_subscription_id: Schema.String.annotate({
            jsonSchemaExamples: ['sub_1234567890'],
          }),
          group_by: Schema.String.annotate({ jsonSchemaExamples: ['team'] }),
          filters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.String, Schema.Array(Schema.String)]),
            ).annotate({ jsonSchemaExamples: [{ department: 'rnd' }] }),
          ),
          from_datetime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-04-01T00:00:00Z'] }),
          ),
          to_datetime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-04-30T23:59:59Z'] }),
          ),
          'charge_codes[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['tokens']] }),
          ),
          split_charge_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tokens'] }),
          ),
          split_filters_offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(20000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [10] }),
          search_term: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['eng'] }),
          ),
          basis: Schema.Literals(['units', 'amount'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('units')))
            .annotate({ jsonSchemaExamples: ['amount'] }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [20] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributedUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersExternalCustomerIdCheckoutUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ customer: CustomerCheckoutUrlSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersExternalCustomerIdPaymentMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersExternalCustomerIdPaymentMethodsLagoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
