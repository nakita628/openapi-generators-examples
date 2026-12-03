import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          advance_invoice_schedules: z
            .array(
              AdvanceInvoiceScheduleSchema.meta({
                description: 'Resource object representing advance_invoice_schedule',
              }),
            )
            .meta({
              description: 'Resource object representing advance_invoice_schedule\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUpdateForItems: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            })
            .exactOptional(),
          credit_notes: z
            .array(
              CreditNoteSchema.meta({ description: 'Resource object representing credit_note' }),
            )
            .meta({ description: 'Resource object representing credit_note\n', examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveCoupons: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResume: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancelForItems: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            })
            .exactOptional(),
          credit_notes: z
            .array(
              CreditNoteSchema.meta({ description: 'Resource object representing credit_note' }),
            )
            .meta({ description: 'Resource object representing credit_note\n', examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRegenerateInvoice: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptions: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        include_deleted: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['8gsnbYfsMLds'], deprecated: false })
          .exactOptional(),
        customer_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['8gsnbYfsMLds'], deprecated: false })
          .exactOptional(),
        item_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['silver'], deprecated: false })
          .exactOptional(),
        item_price_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['silver-USD-monthly'], deprecated: false })
          .exactOptional(),
        status: z
          .object({
            is: z
              .enum([
                'future',
                'in_trial',
                'active',
                'non_renewing',
                'paused',
                'cancelled',
                'transferred',
              ])
              .meta({
                description:
                  '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum([
                'future',
                'in_trial',
                'active',
                'non_renewing',
                'paused',
                'cancelled',
                'transferred',
              ])
              .meta({
                description:
                  '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum([
                'future',
                'in_trial',
                'active',
                'non_renewing',
                'paused',
                'cancelled',
                'transferred',
              ])
              .meta({
                description:
                  '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum([
                'future',
                'in_trial',
                'active',
                'non_renewing',
                'paused',
                'cancelled',
                'transferred',
              ])
              .meta({
                description:
                  '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['active'], deprecated: false })
          .exactOptional(),
        cancel_reason: z
          .object({
            is: z
              .enum([
                'not_paid',
                'no_card',
                'fraud_review_failed',
                'non_compliant_eu_customer',
                'tax_calculation_failed',
                'currency_incompatible_with_gateway',
                'non_compliant_customer',
              ])
              .meta({
                description:
                  '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum([
                'not_paid',
                'no_card',
                'fraud_review_failed',
                'non_compliant_eu_customer',
                'tax_calculation_failed',
                'currency_incompatible_with_gateway',
                'non_compliant_customer',
              ])
              .meta({
                description:
                  '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum([
                'not_paid',
                'no_card',
                'fraud_review_failed',
                'non_compliant_eu_customer',
                'tax_calculation_failed',
                'currency_incompatible_with_gateway',
                'non_compliant_customer',
              ])
              .meta({
                description:
                  '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum([
                'not_paid',
                'no_card',
                'fraud_review_failed',
                'non_compliant_eu_customer',
                'tax_calculation_failed',
                'currency_incompatible_with_gateway',
                'non_compliant_customer',
              ])
              .meta({
                description:
                  '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                examples: [null],
              })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['not_paid'], deprecated: false })
          .exactOptional(),
        cancel_reason_code: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['Not Paid'], deprecated: false })
          .exactOptional(),
        remaining_billing_cycles: z
          .object({
            is: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[-?\d+,-?\d+\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['3'], deprecated: false })
          .exactOptional(),
        created_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1435054328'], deprecated: false })
          .exactOptional(),
        activated_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1435054328'], deprecated: false })
          .exactOptional(),
        next_billing_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1435054328'], deprecated: false })
          .exactOptional(),
        cancelled_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1435054328'], deprecated: false })
          .exactOptional(),
        has_scheduled_changes: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['true'], deprecated: false })
          .exactOptional(),
        updated_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1243545465'], deprecated: false })
          .exactOptional(),
        offline_payment_method: z
          .object({
            is: z
              .enum([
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
              ])
              .meta({
                description:
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum([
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
              ])
              .meta({
                description:
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum([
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
              ])
              .meta({
                description:
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum([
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
              ])
              .meta({
                description:
                  '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['cash'], deprecated: false })
          .exactOptional(),
        auto_close_invoices: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['true'], deprecated: false })
          .exactOptional(),
        override_relationship: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['false'], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .enum(['created_at', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .enum(['created_at', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
        business_entity_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['business_entity_id'], deprecated: false })
          .exactOptional(),
        channel: z
          .object({
            is: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['APP STORE'], deprecated: false })
          .exactOptional(),
        decommissioned: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['true'], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  subscription: SubscriptionSchema.meta({
                    description: 'Resource object representing subscription',
                  }),
                  customer: CustomerSchema.meta({
                    description: 'Resource object representing customer',
                  }),
                  card: CardSchema.meta({
                    description: 'Resource object representing card',
                  }).exactOptional(),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdMove: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRetrieveAdvanceInvoiceSchedule: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          advance_invoice_schedules: z
            .array(
              AdvanceInvoiceScheduleSchema.meta({
                description: 'Resource object representing advance_invoice_schedule',
              }),
            )
            .meta({
              description: 'Resource object representing advance_invoice_schedule\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledCancellation: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRetrieveWithScheduledChanges: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdReactivate: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChargeFutureRenewals: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
          advance_invoice_schedules: z
            .array(
              AdvanceInvoiceScheduleSchema.meta({
                description: 'Resource object representing advance_invoice_schedule',
              }),
            )
            .meta({
              description: 'Resource object representing advance_invoice_schedule\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdAddChargeAtTermEnd: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledChanges: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
          credit_notes: z
            .array(
              CreditNoteSchema.meta({ description: 'Resource object representing credit_note' }),
            )
            .meta({ description: 'Resource object representing credit_note\n', examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChangeTermEnd: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            })
            .exactOptional(),
          credit_notes: z
            .array(
              CreditNoteSchema.meta({ description: 'Resource object representing credit_note' }),
            )
            .meta({ description: 'Resource object representing credit_note\n', examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdDelete: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdImportUnbilledCharges: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledResumption: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdImportContractTerm: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          contract_term: ContractTermSchema.meta({
            description: 'Resource object representing contract_term\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdOverrideBillingProfile: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          payment_source: PaymentSourceSchema.meta({
            description: 'Resource object representing payment_source\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledPause: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdEditAdvanceInvoiceSchedule: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          advance_invoice_schedules: z
            .array(
              AdvanceInvoiceScheduleSchema.meta({
                description: 'Resource object representing advance_invoice_schedule',
              }),
            )
            .meta({
              description: 'Resource object representing advance_invoice_schedule\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdDiscounts: t.procedure
    .input(
      z.object({
        'subscription-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  discount: DiscountSchema.meta({
                    description: 'Resource object representing discount',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdContractTerms: t.procedure
    .input(
      z.object({
        'subscription-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .literal('created_at')
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .literal('created_at')
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  contract_term: ContractTermSchema.meta({
                    description: 'Resource object representing contract_term',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPause: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          card: CardSchema.meta({
            description: 'Resource object representing card\n',
          }).exactOptional(),
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            })
            .exactOptional(),
          credit_notes: z
            .array(
              CreditNoteSchema.meta({ description: 'Resource object representing credit_note' }),
            )
            .meta({ description: 'Resource object representing credit_note\n', examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdScheduledChanges: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription_scheduled_change: SubscriptionScheduledChangeSchema.meta({
            description: 'Resource object representing subscription_scheduled_change',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUpdateScheduledChanges: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          subscription_scheduled_change: SubscriptionScheduledChangeSchema.meta({
            description: 'Resource object representing subscription_scheduled_change',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRenewalEstimate: t.procedure
    .input(
      z.object({
        include_delayed_charges: z
          .boolean()
          .default(true)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        use_existing_balances: z
          .boolean()
          .default(true)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        ignore_scheduled_cancellation: z
          .boolean()
          .default(false)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        ignore_scheduled_changes: z
          .boolean()
          .default(false)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        exclude_tax_type: z
          .enum(['exclusive', 'none'])
          .default('none')
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        'subscription-id': z.string(),
      }),
    )
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancelSubscriptionForItemsEstimate: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResumeSubscriptionEstimate: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRegenerateInvoiceEstimate: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChangeTermEndEstimate: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPauseSubscriptionEstimate: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdAdvanceInvoiceEstimate: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsages: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .max(100)
          .meta({ examples: [null], deprecated: false }),
        'subscription-id': z.string(),
      }),
    )
    .output(
      z
        .object({
          usage: UsageSchema.meta({ description: 'Resource object representing usage\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUsages: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          usage: UsageSchema.meta({ description: 'Resource object representing usage\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdDeleteUsage: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          usage: UsageSchema.meta({ description: 'Resource object representing usage\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdSubscriptionEntitlementsSetAvailability: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  subscription_entitlement: SubscriptionEntitlementSchema.meta({
                    description: 'Resource object representing subscription_entitlement',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdSubscriptionEntitlements: t.procedure
    .input(
      z.object({
        'subscription-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  subscription_entitlement: SubscriptionEntitlementSchema.meta({
                    description: 'Resource object representing subscription_entitlement',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdEntitlementOverrides: t.procedure
    .input(
      z.object({
        'subscription-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  entitlement_override: EntitlementOverrideSchema.meta({
                    description: 'Resource object representing entitlement_override',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdEntitlementOverrides: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  entitlement_override: EntitlementOverrideSchema.meta({
                    description: 'Resource object representing entitlement_override',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCreateRamp: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .output(
      z
        .object({ ramp: RampSchema.meta({ description: 'Resource object representing ramp\n' }) })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageSummary: t.procedure
    .input(
      z.object({
        'subscription-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        feature_id: z
          .string()
          .max(100)
          .meta({ examples: [null], deprecated: false }),
        window_size: z
          .enum(['month', 'week', 'day', 'hour', 'minute'])
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        timeframe_start: z
          .int()
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        timeframe_end: z
          .int()
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        group_by: z
          .array(
            z
              .string()
              .max(100)
              .meta({ examples: [null], deprecated: false }),
          )
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        attributes: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['us-east'], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  usage_summary: UsageSummarySchema.meta({
                    description: 'Resource object representing usage_summary',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageCharges: t.procedure
    .input(
      z.object({
        'subscription-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        feature_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['feat_123'], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  usage_charge: UsageChargeSchema.meta({
                    description: 'Resource object representing usage_charge',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdApplicableAlerts: t.procedure
    .input(
      z.object({
        'subscription-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        status: z
          .object({
            is: z
              .enum(['enabled', 'disabled'])
              .meta({
                description: '* `enabled` - enabled\n* `disabled` - disabled',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        type: z
          .object({
            is: z
              .enum(['usage_exceeded', 'spend_exceeded', 'credit_balance_dropped'])
              .meta({
                description:
                  '* `usage_exceeded` - usage_exceeded\n* `spend_exceeded` - spend_exceeded\n* `credit_balance_dropped` - credit_balance_dropped',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  alert: AlertSchema.meta({ description: 'Resource object representing alert' }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdAlertStatuses: t.procedure
    .input(
      z.object({
        'subscription-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        alarm_status: z
          .object({
            is: z
              .enum(['within_limit', 'in_alarm'])
              .meta({
                description: '* `within_limit` - WITHIN_LIMIT\n* `in_alarm` - IN_ALARM',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        alert_id: z
          .object({
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  alert_status: AlertStatusSchema.meta({
                    description: 'Resource object representing alert_status',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
