import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AdvanceInvoiceScheduleSchema,
  AlertSchema,
  AlertStatusSchema,
  CardSchema,
  ContractTermSchema,
  CreditNoteSchema,
  CustomerSchema,
  DiscountSchema,
  EntitlementOverrideSchema,
  EstimateSchema,
  InvoiceSchema,
  PaymentSourceSchema,
  RampSchema,
  SubscriptionEntitlementSchema,
  SubscriptionScheduledChangeSchema,
  SubscriptionSchema,
  UnbilledChargeSchema,
  UsageChargeSchema,
  UsageSchema,
  UsageSummarySchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  postSubscriptionsSubscriptionIdRemoveAdvanceInvoiceSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          advance_invoice_schedules: Schema.optionalKey(
            Schema.Array(
              AdvanceInvoiceScheduleSchema.annotate({
                description: 'Resource object representing advance_invoice_schedule',
              }),
            ).annotate({
              description: 'Resource object representing advance_invoice_schedule\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUpdateForItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
          invoice: Schema.optionalKey(
            InvoiceSchema.annotate({ description: 'Resource object representing invoice\n' }),
          ),
          unbilled_charges: Schema.optionalKey(
            Schema.Array(
              UnbilledChargeSchema.annotate({
                description: 'Resource object representing unbilled_charge',
              }),
            ).annotate({
              description: 'Resource object representing unbilled_charge\n',
              jsonSchemaExamples: [null],
            }),
          ),
          credit_notes: Schema.optionalKey(
            Schema.Array(
              CreditNoteSchema.annotate({
                description: 'Resource object representing credit_note',
              }),
            ).annotate({
              description: 'Resource object representing credit_note\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveCoupons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
          invoice: Schema.optionalKey(
            InvoiceSchema.annotate({ description: 'Resource object representing invoice\n' }),
          ),
          unbilled_charges: Schema.optionalKey(
            Schema.Array(
              UnbilledChargeSchema.annotate({
                description: 'Resource object representing unbilled_charge',
              }),
            ).annotate({
              description: 'Resource object representing unbilled_charge\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancelForItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
          invoice: Schema.optionalKey(
            InvoiceSchema.annotate({ description: 'Resource object representing invoice\n' }),
          ),
          unbilled_charges: Schema.optionalKey(
            Schema.Array(
              UnbilledChargeSchema.annotate({
                description: 'Resource object representing unbilled_charge',
              }),
            ).annotate({
              description: 'Resource object representing unbilled_charge\n',
              jsonSchemaExamples: [null],
            }),
          ),
          credit_notes: Schema.optionalKey(
            Schema.Array(
              CreditNoteSchema.annotate({
                description: 'Resource object representing credit_note',
              }),
            ).annotate({
              description: 'Resource object representing credit_note\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRegenerateInvoice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: Schema.optionalKey(
            InvoiceSchema.annotate({ description: 'Resource object representing invoice\n' }),
          ),
          unbilled_charges: Schema.optionalKey(
            Schema.Array(
              UnbilledChargeSchema.annotate({
                description: 'Resource object representing unbilled_charge',
              }),
            ).annotate({
              description: 'Resource object representing unbilled_charge\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          include_deleted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['8gsnbYfsMLds'], jsonSchemaDeprecated: false }),
          ),
          customer_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['8gsnbYfsMLds'], jsonSchemaDeprecated: false }),
          ),
          item_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['silver'], jsonSchemaDeprecated: false }),
          ),
          item_price_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({
              jsonSchemaExamples: ['silver-USD-monthly'],
              jsonSchemaDeprecated: false,
            }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'future',
                  'in_trial',
                  'active',
                  'non_renewing',
                  'paused',
                  'cancelled',
                  'transferred',
                ]).annotate({
                  description:
                    '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals([
                  'future',
                  'in_trial',
                  'active',
                  'non_renewing',
                  'paused',
                  'cancelled',
                  'transferred',
                ]).annotate({
                  description:
                    '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
                  'future',
                  'in_trial',
                  'active',
                  'non_renewing',
                  'paused',
                  'cancelled',
                  'transferred',
                ]).annotate({
                  description:
                    '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals([
                  'future',
                  'in_trial',
                  'active',
                  'non_renewing',
                  'paused',
                  'cancelled',
                  'transferred',
                ]).annotate({
                  description:
                    '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['active'], jsonSchemaDeprecated: false }),
          ),
          cancel_reason: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'not_paid',
                  'no_card',
                  'fraud_review_failed',
                  'non_compliant_eu_customer',
                  'tax_calculation_failed',
                  'currency_incompatible_with_gateway',
                  'non_compliant_customer',
                ]).annotate({
                  description:
                    '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals([
                  'not_paid',
                  'no_card',
                  'fraud_review_failed',
                  'non_compliant_eu_customer',
                  'tax_calculation_failed',
                  'currency_incompatible_with_gateway',
                  'non_compliant_customer',
                ]).annotate({
                  description:
                    '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
                  'not_paid',
                  'no_card',
                  'fraud_review_failed',
                  'non_compliant_eu_customer',
                  'tax_calculation_failed',
                  'currency_incompatible_with_gateway',
                  'non_compliant_customer',
                ]).annotate({
                  description:
                    '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals([
                  'not_paid',
                  'no_card',
                  'fraud_review_failed',
                  'non_compliant_eu_customer',
                  'tax_calculation_failed',
                  'currency_incompatible_with_gateway',
                  'non_compliant_customer',
                ]).annotate({
                  description:
                    '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_present: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['not_paid'], jsonSchemaDeprecated: false }),
          ),
          cancel_reason_code: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['Not Paid'], jsonSchemaDeprecated: false }),
          ),
          remaining_billing_cycles: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[-?\d+,-?\d+\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_present: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['3'], jsonSchemaDeprecated: false }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1435054328'], jsonSchemaDeprecated: false }),
          ),
          activated_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_present: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['1435054328'], jsonSchemaDeprecated: false }),
          ),
          next_billing_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1435054328'], jsonSchemaDeprecated: false }),
          ),
          cancelled_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1435054328'], jsonSchemaDeprecated: false }),
          ),
          has_scheduled_changes: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['true'], jsonSchemaDeprecated: false }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1243545465'], jsonSchemaDeprecated: false }),
          ),
          offline_payment_method: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'no_preference',
                  'cash',
                  'check',
                  'bank_transfer',
                  'ach_credit',
                  'sepa_credit',
                  'boleto',
                  'us_automated_bank_transfer',
                  'eu_automated_bank_transfer',
                  'uk_automated_bank_transfer',
                  'jp_automated_bank_transfer',
                  'mx_automated_bank_transfer',
                  'custom',
                ]).annotate({
                  description:
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals([
                  'no_preference',
                  'cash',
                  'check',
                  'bank_transfer',
                  'ach_credit',
                  'sepa_credit',
                  'boleto',
                  'us_automated_bank_transfer',
                  'eu_automated_bank_transfer',
                  'uk_automated_bank_transfer',
                  'jp_automated_bank_transfer',
                  'mx_automated_bank_transfer',
                  'custom',
                ]).annotate({
                  description:
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
                  'no_preference',
                  'cash',
                  'check',
                  'bank_transfer',
                  'ach_credit',
                  'sepa_credit',
                  'boleto',
                  'us_automated_bank_transfer',
                  'eu_automated_bank_transfer',
                  'uk_automated_bank_transfer',
                  'jp_automated_bank_transfer',
                  'mx_automated_bank_transfer',
                  'custom',
                ]).annotate({
                  description:
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals([
                  'no_preference',
                  'cash',
                  'check',
                  'bank_transfer',
                  'ach_credit',
                  'sepa_credit',
                  'boleto',
                  'us_automated_bank_transfer',
                  'eu_automated_bank_transfer',
                  'uk_automated_bank_transfer',
                  'jp_automated_bank_transfer',
                  'mx_automated_bank_transfer',
                  'custom',
                ]).annotate({
                  description:
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['cash'], jsonSchemaDeprecated: false }),
          ),
          auto_close_invoices: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['true'], jsonSchemaDeprecated: false }),
          ),
          override_relationship: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['false'], jsonSchemaDeprecated: false }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              asc: Schema.optionalKey(
                Schema.Literals(['created_at', 'updated_at']).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              desc: Schema.optionalKey(
                Schema.Literals(['created_at', 'updated_at']).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
          business_entity_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({
              jsonSchemaExamples: ['business_entity_id'],
              jsonSchemaDeprecated: false,
            }),
          ),
          channel: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['web', 'app_store', 'play_store']).annotate({
                  description:
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals(['web', 'app_store', 'play_store']).annotate({
                  description:
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['web', 'app_store', 'play_store']).annotate({
                  description:
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals(['web', 'app_store', 'play_store']).annotate({
                  description:
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['APP STORE'], jsonSchemaDeprecated: false }),
          ),
          decommissioned: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['true'], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              subscription: SubscriptionSchema.annotate({
                description: 'Resource object representing subscription',
              }),
              customer: CustomerSchema.annotate({
                description: 'Resource object representing customer',
              }),
              card: Schema.optionalKey(
                CardSchema.annotate({ description: 'Resource object representing card' }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdMove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRetrieveAdvanceInvoiceSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          advance_invoice_schedules: Schema.Array(
            AdvanceInvoiceScheduleSchema.annotate({
              description: 'Resource object representing advance_invoice_schedule',
            }),
          ).annotate({
            description: 'Resource object representing advance_invoice_schedule\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledCancellation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRetrieveWithScheduledChanges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdReactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
          invoice: Schema.optionalKey(
            InvoiceSchema.annotate({ description: 'Resource object representing invoice\n' }),
          ),
          unbilled_charges: Schema.optionalKey(
            Schema.Array(
              UnbilledChargeSchema.annotate({
                description: 'Resource object representing unbilled_charge',
              }),
            ).annotate({
              description: 'Resource object representing unbilled_charge\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChargeFutureRenewals: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
          invoice: Schema.optionalKey(
            InvoiceSchema.annotate({ description: 'Resource object representing invoice\n' }),
          ),
          advance_invoice_schedules: Schema.optionalKey(
            Schema.Array(
              AdvanceInvoiceScheduleSchema.annotate({
                description: 'Resource object representing advance_invoice_schedule',
              }),
            ).annotate({
              description: 'Resource object representing advance_invoice_schedule\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdAddChargeAtTermEnd: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledChanges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
          credit_notes: Schema.optionalKey(
            Schema.Array(
              CreditNoteSchema.annotate({
                description: 'Resource object representing credit_note',
              }),
            ).annotate({
              description: 'Resource object representing credit_note\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChangeTermEnd: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
          invoice: Schema.optionalKey(
            InvoiceSchema.annotate({ description: 'Resource object representing invoice\n' }),
          ),
          unbilled_charges: Schema.optionalKey(
            Schema.Array(
              UnbilledChargeSchema.annotate({
                description: 'Resource object representing unbilled_charge',
              }),
            ).annotate({
              description: 'Resource object representing unbilled_charge\n',
              jsonSchemaExamples: [null],
            }),
          ),
          credit_notes: Schema.optionalKey(
            Schema.Array(
              CreditNoteSchema.annotate({
                description: 'Resource object representing credit_note',
              }),
            ).annotate({
              description: 'Resource object representing credit_note\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdImportUnbilledCharges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unbilled_charges: Schema.Array(
            UnbilledChargeSchema.annotate({
              description: 'Resource object representing unbilled_charge',
            }),
          ).annotate({
            description: 'Resource object representing unbilled_charge\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledResumption: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdImportContractTerm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contract_term: ContractTermSchema.annotate({
            description: 'Resource object representing contract_term\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdOverrideBillingProfile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          payment_source: Schema.optionalKey(
            PaymentSourceSchema.annotate({
              description: 'Resource object representing payment_source\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledPause: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdEditAdvanceInvoiceSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          advance_invoice_schedules: Schema.Array(
            AdvanceInvoiceScheduleSchema.annotate({
              description: 'Resource object representing advance_invoice_schedule',
            }),
          ).annotate({
            description: 'Resource object representing advance_invoice_schedule\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdDiscounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              discount: DiscountSchema.annotate({
                description: 'Resource object representing discount',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdContractTerms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              asc: Schema.optionalKey(
                Schema.Literal('created_at').annotate({ jsonSchemaExamples: [null] }),
              ),
              desc: Schema.optionalKey(
                Schema.Literal('created_at').annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              contract_term: ContractTermSchema.annotate({
                description: 'Resource object representing contract_term',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPause: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription: SubscriptionSchema.annotate({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.annotate({
            description: 'Resource object representing customer\n',
          }),
          card: Schema.optionalKey(
            CardSchema.annotate({ description: 'Resource object representing card\n' }),
          ),
          invoice: Schema.optionalKey(
            InvoiceSchema.annotate({ description: 'Resource object representing invoice\n' }),
          ),
          unbilled_charges: Schema.optionalKey(
            Schema.Array(
              UnbilledChargeSchema.annotate({
                description: 'Resource object representing unbilled_charge',
              }),
            ).annotate({
              description: 'Resource object representing unbilled_charge\n',
              jsonSchemaExamples: [null],
            }),
          ),
          credit_notes: Schema.optionalKey(
            Schema.Array(
              CreditNoteSchema.annotate({
                description: 'Resource object representing credit_note',
              }),
            ).annotate({
              description: 'Resource object representing credit_note\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdScheduledChanges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_scheduled_change: SubscriptionScheduledChangeSchema.annotate({
            description: 'Resource object representing subscription_scheduled_change',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUpdateScheduledChanges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_scheduled_change: SubscriptionScheduledChangeSchema.annotate({
            description: 'Resource object representing subscription_scheduled_change',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRenewalEstimate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_delayed_charges: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          use_existing_balances: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ignore_scheduled_cancellation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ignore_scheduled_changes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          exclude_tax_type: Schema.Literals(['exclusive', 'none'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          'subscription-id': Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancelSubscriptionForItemsEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResumeSubscriptionEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRegenerateInvoiceEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChangeTermEndEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPauseSubscriptionEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdAdvanceInvoiceEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          'subscription-id': Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: UsageSchema.annotate({ description: 'Resource object representing usage\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUsages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: UsageSchema.annotate({ description: 'Resource object representing usage\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdDeleteUsage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: UsageSchema.annotate({ description: 'Resource object representing usage\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdSubscriptionEntitlementsSetAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              subscription_entitlement: SubscriptionEntitlementSchema.annotate({
                description: 'Resource object representing subscription_entitlement',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdSubscriptionEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              subscription_entitlement: SubscriptionEntitlementSchema.annotate({
                description: 'Resource object representing subscription_entitlement',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdEntitlementOverrides: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              entitlement_override: EntitlementOverrideSchema.annotate({
                description: 'Resource object representing entitlement_override',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdEntitlementOverrides: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              entitlement_override: EntitlementOverrideSchema.annotate({
                description: 'Resource object representing entitlement_override',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCreateRamp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ramp: RampSchema.annotate({ description: 'Resource object representing ramp\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          feature_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          window_size: Schema.optionalKey(
            Schema.Literals(['month', 'week', 'day', 'hour', 'minute']).annotate({
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          timeframe_start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          timeframe_end: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          group_by: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
            ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          attributes: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['us-east'], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              usage_summary: UsageSummarySchema.annotate({
                description: 'Resource object representing usage_summary',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageCharges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          feature_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['feat_123'], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              usage_charge: UsageChargeSchema.annotate({
                description: 'Resource object representing usage_charge',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdApplicableAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['enabled', 'disabled']).annotate({
                  description: '* `enabled` - enabled\n* `disabled` - disabled',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          type: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'usage_exceeded',
                  'spend_exceeded',
                  'credit_balance_dropped',
                ]).annotate({
                  description:
                    '* `usage_exceeded` - usage_exceeded\n* `spend_exceeded` - spend_exceeded\n* `credit_balance_dropped` - credit_balance_dropped',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              alert: AlertSchema.annotate({ description: 'Resource object representing alert' }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdAlertStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          alarm_status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['within_limit', 'in_alarm']).annotate({
                  description: '* `within_limit` - WITHIN_LIMIT\n* `in_alarm` - IN_ALARM',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          alert_id: Schema.optionalKey(
            Schema.Struct({
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              alert_status: AlertStatusSchema.annotate({
                description: 'Resource object representing alert_status',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
