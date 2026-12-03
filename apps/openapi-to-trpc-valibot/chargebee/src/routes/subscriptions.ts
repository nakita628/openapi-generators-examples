import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          advance_invoice_schedules: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  AdvanceInvoiceScheduleSchema,
                  v.description('Resource object representing advance_invoice_schedule'),
                ),
              ),
              v.description('Resource object representing advance_invoice_schedule\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUpdateForItems: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
          invoice: v.optional(
            v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          ),
          unbilled_charges: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  UnbilledChargeSchema,
                  v.description('Resource object representing unbilled_charge'),
                ),
              ),
              v.description('Resource object representing unbilled_charge\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
          credit_notes: v.optional(
            v.pipe(
              v.array(
                v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note')),
              ),
              v.description('Resource object representing credit_note\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveCoupons: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResume: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
          invoice: v.optional(
            v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          ),
          unbilled_charges: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  UnbilledChargeSchema,
                  v.description('Resource object representing unbilled_charge'),
                ),
              ),
              v.description('Resource object representing unbilled_charge\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancelForItems: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
          invoice: v.optional(
            v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          ),
          unbilled_charges: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  UnbilledChargeSchema,
                  v.description('Resource object representing unbilled_charge'),
                ),
              ),
              v.description('Resource object representing unbilled_charge\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
          credit_notes: v.optional(
            v.pipe(
              v.array(
                v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note')),
              ),
              v.description('Resource object representing credit_note\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRegenerateInvoice: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
            unbilled_charges: v.pipe(
              v.array(
                v.pipe(
                  UnbilledChargeSchema,
                  v.description('Resource object representing unbilled_charge'),
                ),
              ),
              v.description('Resource object representing unbilled_charge\n'),
              v.metadata({ examples: [null] }),
            ),
          }),
        ),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptions: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        include_deleted: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['8gsnbYfsMLds'], deprecated: false }),
          ),
        ),
        customer_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['8gsnbYfsMLds'], deprecated: false }),
          ),
        ),
        item_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['silver'], deprecated: false }),
          ),
        ),
        item_price_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['silver-USD-monthly'], deprecated: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist([
                    'future',
                    'in_trial',
                    'active',
                    'non_renewing',
                    'paused',
                    'cancelled',
                    'transferred',
                  ]),
                  v.description(
                    '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist([
                    'future',
                    'in_trial',
                    'active',
                    'non_renewing',
                    'paused',
                    'cancelled',
                    'transferred',
                  ]),
                  v.description(
                    '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist([
                    'future',
                    'in_trial',
                    'active',
                    'non_renewing',
                    'paused',
                    'cancelled',
                    'transferred',
                  ]),
                  v.description(
                    '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist([
                    'future',
                    'in_trial',
                    'active',
                    'non_renewing',
                    'paused',
                    'cancelled',
                    'transferred',
                  ]),
                  v.description(
                    '* `future` - The subscription is scheduled to start at a future date.\n* `in_trial` - The subscription is in trial.\n* `active` - The subscription is active and will be charged for automatically based on the items in it.\n* `non_renewing` - The subscription will be canceled at the end of the current term.\n* `paused` - The subscription is [paused](https://www.chargebee.com/docs/2.0/pause-subscription.html). The subscription will not renew while in this state.\n* `cancelled` - The subscription has been canceled and is no longer in service.\n* `transferred` - The subscription has been transferred to another business entity within the organization.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['active'], deprecated: false }),
          ),
        ),
        cancel_reason: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist([
                    'not_paid',
                    'no_card',
                    'fraud_review_failed',
                    'non_compliant_eu_customer',
                    'tax_calculation_failed',
                    'currency_incompatible_with_gateway',
                    'non_compliant_customer',
                  ]),
                  v.description(
                    '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist([
                    'not_paid',
                    'no_card',
                    'fraud_review_failed',
                    'non_compliant_eu_customer',
                    'tax_calculation_failed',
                    'currency_incompatible_with_gateway',
                    'non_compliant_customer',
                  ]),
                  v.description(
                    '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist([
                    'not_paid',
                    'no_card',
                    'fraud_review_failed',
                    'non_compliant_eu_customer',
                    'tax_calculation_failed',
                    'currency_incompatible_with_gateway',
                    'non_compliant_customer',
                  ]),
                  v.description(
                    '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist([
                    'not_paid',
                    'no_card',
                    'fraud_review_failed',
                    'non_compliant_eu_customer',
                    'tax_calculation_failed',
                    'currency_incompatible_with_gateway',
                    'non_compliant_customer',
                  ]),
                  v.description(
                    '* `not_paid` - Not Paid\n* `no_card` - No Card\n* `fraud_review_failed` - Fraud Review Failed\n* `non_compliant_eu_customer` - Non Compliant EU Customer\n* `tax_calculation_failed` - Tax Calculation Failed\n* `currency_incompatible_with_gateway` - Currency incompatible with Gateway\n* `non_compliant_customer` - Non Compliant Customer',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['not_paid'], deprecated: false }),
          ),
        ),
        cancel_reason_code: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['Not Paid'], deprecated: false }),
          ),
        ),
        remaining_billing_cycles: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['3'], deprecated: false }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1435054328'], deprecated: false }),
          ),
        ),
        activated_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['1435054328'], deprecated: false }),
          ),
        ),
        next_billing_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1435054328'], deprecated: false }),
          ),
        ),
        cancelled_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1435054328'], deprecated: false }),
          ),
        ),
        has_scheduled_changes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['true'], deprecated: false }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1243545465'], deprecated: false }),
          ),
        ),
        offline_payment_method: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    '* `no_preference` - No Preference\n* `cash` - Cash\n* `check` - Check\n* `bank_transfer` - Bank Transfer\n* `ach_credit` - ACH Credit\n* `sepa_credit` - SEPA Credit\n* `boleto` - Boleto\n* `us_automated_bank_transfer` - US Automated Bank Transfer\n* `eu_automated_bank_transfer` - EU Automated Bank Transfer\n* `uk_automated_bank_transfer` - UK Automated Bank Transfer\n* `jp_automated_bank_transfer` - JP Automated Bank Transfer\n* `mx_automated_bank_transfer` - MX Automated Bank Transfer\n* `custom` - Custom',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['cash'], deprecated: false }),
          ),
        ),
        auto_close_invoices: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['true'], deprecated: false }),
          ),
        ),
        override_relationship: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['false'], deprecated: false }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                asc: v.pipe(
                  v.picklist(['created_at', 'updated_at']),
                  v.metadata({ examples: [null] }),
                ),
                desc: v.pipe(
                  v.picklist(['created_at', 'updated_at']),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        business_entity_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['business_entity_id'], deprecated: false }),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['APP STORE'], deprecated: false }),
          ),
        ),
        decommissioned: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['true'], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  subscription: v.pipe(
                    SubscriptionSchema,
                    v.description('Resource object representing subscription'),
                  ),
                  customer: v.pipe(
                    CustomerSchema,
                    v.description('Resource object representing customer'),
                  ),
                  card: v.optional(
                    v.pipe(CardSchema, v.description('Resource object representing card')),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdMove: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRetrieveAdvanceInvoiceSchedule: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          advance_invoice_schedules: v.pipe(
            v.array(
              v.pipe(
                AdvanceInvoiceScheduleSchema,
                v.description('Resource object representing advance_invoice_schedule'),
              ),
            ),
            v.description('Resource object representing advance_invoice_schedule\n'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledCancellation: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRetrieveWithScheduledChanges: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdReactivate: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
          invoice: v.optional(
            v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          ),
          unbilled_charges: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  UnbilledChargeSchema,
                  v.description('Resource object representing unbilled_charge'),
                ),
              ),
              v.description('Resource object representing unbilled_charge\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChargeFutureRenewals: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
          invoice: v.optional(
            v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          ),
          advance_invoice_schedules: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  AdvanceInvoiceScheduleSchema,
                  v.description('Resource object representing advance_invoice_schedule'),
                ),
              ),
              v.description('Resource object representing advance_invoice_schedule\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdAddChargeAtTermEnd: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledChanges: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
          credit_notes: v.optional(
            v.pipe(
              v.array(
                v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note')),
              ),
              v.description('Resource object representing credit_note\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChangeTermEnd: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
          invoice: v.optional(
            v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          ),
          unbilled_charges: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  UnbilledChargeSchema,
                  v.description('Resource object representing unbilled_charge'),
                ),
              ),
              v.description('Resource object representing unbilled_charge\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
          credit_notes: v.optional(
            v.pipe(
              v.array(
                v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note')),
              ),
              v.description('Resource object representing credit_note\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdDelete: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdImportUnbilledCharges: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          unbilled_charges: v.pipe(
            v.array(
              v.pipe(
                UnbilledChargeSchema,
                v.description('Resource object representing unbilled_charge'),
              ),
            ),
            v.description('Resource object representing unbilled_charge\n'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledResumption: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdImportContractTerm: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          contract_term: v.pipe(
            ContractTermSchema,
            v.description('Resource object representing contract_term\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdOverrideBillingProfile: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          payment_source: v.optional(
            v.pipe(
              PaymentSourceSchema,
              v.description('Resource object representing payment_source\n'),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRemoveScheduledPause: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdEditAdvanceInvoiceSchedule: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          advance_invoice_schedules: v.pipe(
            v.array(
              v.pipe(
                AdvanceInvoiceScheduleSchema,
                v.description('Resource object representing advance_invoice_schedule'),
              ),
            ),
            v.description('Resource object representing advance_invoice_schedule\n'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdDiscounts: t.procedure
    .input(
      v.object({
        'subscription-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  discount: v.pipe(
                    DiscountSchema,
                    v.description('Resource object representing discount'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdContractTerms: t.procedure
    .input(
      v.object({
        'subscription-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        sort_by: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                asc: v.pipe(v.literal('created_at'), v.metadata({ examples: [null] })),
                desc: v.pipe(v.literal('created_at'), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  contract_term: v.pipe(
                    ContractTermSchema,
                    v.description('Resource object representing contract_term'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPause: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          card: v.optional(
            v.pipe(CardSchema, v.description('Resource object representing card\n')),
          ),
          invoice: v.optional(
            v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          ),
          unbilled_charges: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  UnbilledChargeSchema,
                  v.description('Resource object representing unbilled_charge'),
                ),
              ),
              v.description('Resource object representing unbilled_charge\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
          credit_notes: v.optional(
            v.pipe(
              v.array(
                v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note')),
              ),
              v.description('Resource object representing credit_note\n'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdScheduledChanges: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription_scheduled_change: v.pipe(
            SubscriptionScheduledChangeSchema,
            v.description('Resource object representing subscription_scheduled_change'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUpdateScheduledChanges: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          subscription_scheduled_change: v.pipe(
            SubscriptionScheduledChangeSchema,
            v.description('Resource object representing subscription_scheduled_change'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdRenewalEstimate: t.procedure
    .input(
      v.object({
        include_delayed_charges: v.pipe(
          v.optional(v.boolean(), true),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        use_existing_balances: v.pipe(
          v.optional(v.boolean(), true),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        ignore_scheduled_cancellation: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        ignore_scheduled_changes: v.pipe(
          v.optional(v.boolean(), false),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        exclude_tax_type: v.pipe(
          v.optional(v.picklist(['exclusive', 'none']), 'none'),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        'subscription-id': v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCancelSubscriptionForItemsEstimate: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdResumeSubscriptionEstimate: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdRegenerateInvoiceEstimate: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdChangeTermEndEstimate: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdPauseSubscriptionEstimate: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdAdvanceInvoiceEstimate: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsages: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        'subscription-id': v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          usage: v.pipe(UsageSchema, v.description('Resource object representing usage\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdUsages: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          usage: v.pipe(UsageSchema, v.description('Resource object representing usage\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdDeleteUsage: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          usage: v.pipe(UsageSchema, v.description('Resource object representing usage\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdSubscriptionEntitlementsSetAvailability: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  subscription_entitlement: v.pipe(
                    SubscriptionEntitlementSchema,
                    v.description('Resource object representing subscription_entitlement'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdSubscriptionEntitlements: t.procedure
    .input(
      v.object({
        'subscription-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  subscription_entitlement: v.pipe(
                    SubscriptionEntitlementSchema,
                    v.description('Resource object representing subscription_entitlement'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdEntitlementOverrides: t.procedure
    .input(
      v.object({
        'subscription-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  entitlement_override: v.pipe(
                    EntitlementOverrideSchema,
                    v.description('Resource object representing entitlement_override'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdEntitlementOverrides: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  entitlement_override: v.pipe(
                    EntitlementOverrideSchema,
                    v.description('Resource object representing entitlement_override'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdCreateRamp: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          ramp: v.pipe(RampSchema, v.description('Resource object representing ramp\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageSummary: t.procedure
    .input(
      v.object({
        'subscription-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        feature_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        window_size: v.optional(
          v.pipe(
            v.picklist(['month', 'week', 'day', 'hour', 'minute']),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        timeframe_start: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        timeframe_end: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        group_by: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(100)),
                v.metadata({ examples: [null], deprecated: false }),
              ),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['us-east'], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  usage_summary: v.pipe(
                    UsageSummarySchema,
                    v.description('Resource object representing usage_summary'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdUsageCharges: t.procedure
    .input(
      v.object({
        'subscription-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        feature_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['feat_123'], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  usage_charge: v.pipe(
                    UsageChargeSchema,
                    v.description('Resource object representing usage_charge'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdApplicableAlerts: t.procedure
    .input(
      v.object({
        'subscription-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['enabled', 'disabled']),
                  v.description('* `enabled` - enabled\n* `disabled` - disabled'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['usage_exceeded', 'spend_exceeded', 'credit_balance_dropped']),
                  v.description(
                    '* `usage_exceeded` - usage_exceeded\n* `spend_exceeded` - spend_exceeded\n* `credit_balance_dropped` - credit_balance_dropped',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  alert: v.pipe(AlertSchema, v.description('Resource object representing alert')),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdAlertStatuses: t.procedure
    .input(
      v.object({
        'subscription-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        alarm_status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['within_limit', 'in_alarm']),
                  v.description('* `within_limit` - WITHIN_LIMIT\n* `in_alarm` - IN_ALARM'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        alert_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  alert_status: v.pipe(
                    AlertStatusSchema,
                    v.description('Resource object representing alert_status'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
