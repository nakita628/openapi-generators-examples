import { os } from '@orpc/server'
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

export const postSubscriptionsSubscriptionIdRemoveAdvanceInvoiceSchedule = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/remove_advance_invoice_schedule',
    tags: ['subscriptions'],
    summary: 'Remove an advance invoice schedule',
    description:
      '**Caution**\n\n* This API will return an error when [multi-frequency billing](/docs/api/subscriptions#subscription-billing-frequencies) is enabled.\n\nDeletes an advance invoicing schedule. When *schedule_type = specific_dates*, you also have the option of deleting a part of the schedule.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdUpdateForItems = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/update_for_items',
    tags: ['subscriptions'],
    summary: 'Update a subscription',
    description:
      "Updates a subscription by modifying its item prices, coupons, billing configuration, payment method, and other attributes. Any parameters not provided remain unchanged. The changes can be applied immediately, scheduled for a future date, or even backdated to a past date.  \n\n### Impacts\n\n**#### Subscription and Ramps: Impact on existing scheduled changes**  \n* If the subscription has existing scheduled changes, the behavior depends on whether [Ramps](/docs/api/ramps) are enabled:\n  * **Ramps disabled**: Any existing scheduled change on the subscription is deleted.\n  * **Ramps enabled with compatibility mode** :\n    * If only one ramp is present:\n      * If the ramp was created using this API, the ramp is deleted.\n      * If the ramp was created using the [Create a ramp API](/docs/api/ramps/create-a-ramp), and the date-time of the new change is before the date-time of the ramp, then the ramp is moved to `draft` status if the [auto-draft conditions](/docs/api/ramps/ramp-object#auto-draft) are met.\n    * If multiple ramps are present: all ramps after the date-time of the new change are moved to `draft` status if the [auto-draft conditions](/docs/api/ramps/ramp-object#auto-draft) are met.\n* For more details, see [Ramps API compatibility mode](/docs/api/subscriptions#ramps-compat-mode).  \n**#### Subscription: Other impacts**  \n* When the [Remove mandatory add-ons from old plan during subscription plan update](https://www.chargebee.com/docs/2.0/subscriptions#remove-mandatory-addons) setting is enabled on your Chargebee site, all [mandatory addons](/docs/api/attached_items) with the old plan are automatically removed during the subscription update to a new plan.  \n**#### Invoice**  \n* If an invoice is generated, any available [credits and excess payments](/docs/api/customers#balances) for the customer are automatically applied subject to [limits set at the site level](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/credit-notes#credits-flexibility), which can be overridden for subscriptions via [`subscription.billing_override`](/docs/api/subscriptions#billing_override).  \n**#### Credit Note**  \n* When the subscription change occurs in the middle of a billing term, and `prorate` is `true`, prorated [credits](/docs/api/credit_notes) may be created for the unused service periods of the subscription items.  \n**#### Payment Source**  \n* If `payment_intent`, `payment_method`, or `card` parameters are provided, a new [payment source](/docs/api/payment_sources) is created for the customer and associated with the subscription as the [`payment_source_id`](/docs/api/subscriptions/subscription-object#payment_source_id).  \n\n### Use Cases\n\n#### Add item prices to the subscription\n\nTo add new item prices to the subscription, pass them in the `subscription_items` parameter.\n\n##### Example\n\nConsider a subscription with the following item prices:\n\n* `plan-a-monthly-usd`\n* `addon-b-monthly-usd`\n\nIf you call this API with the following item price:\n\n* `addon-c-monthly-usd`\n\nThe subscription will be updated to include the following item prices:\n\n* `plan-a-monthly-usd`\n* `addon-b-monthly-usd`\n* `addon-c-monthly-usd`  \n\n#### Replace item prices in the subscription\n\nTo replace all existing item prices in the subscription with a new set of item prices, include the `replace_items_list` parameter and set it to `true`.\n\n##### Example\n\nConsider a subscription with the following item prices:\n\n* `plan-a-monthly-usd`\n* `addon-b-monthly-usd`\n\nIf you call this API with the following item prices and set `replace_items_list` to `true`:\n\n* `plan-c-monthly-usd`\n* `addon-d-monthly-usd`\n\nThe subscription will be updated to include only the new item prices:\n\n* `plan-c-monthly-usd`\n* `addon-d-monthly-usd`  \n\n#### Change the payment method during the update\n\nAn update can generate an invoice for prorated charges, which Chargebee attempts to collect immediately when `auto_collection` is `on`. Pass the payment details in this API call when the customer supplies a new payment method as part of the update, or when the resulting charge requires [Strong Customer Authentication](https://www.chargebee.com/docs/payments/2.0/others/psd2-sca) (SCA) (i.e. 3D-Secure).\n\nChargebee creates the [payment source](/docs/api/payment_sources), associates it with the subscription as the [`payment_source_id`](/docs/api/subscriptions/subscription-object#payment_source_id), and collects the invoice using it. This means you do not need a separate [Create a payment source API](/docs/api/payment_sources/create-using-payment-intent) call before updating the subscription.\n\nUse `payment_intent`, `payment_method`, or `card`, depending on how you capture the payment details.\n\n##### Using `payment_intent`\n\nUsing payment intents is the recommended way to create a payment source in Chargebee for both SCA and non-SCA flows.\n\n1. Create a `payment_intent` resource by calling the [Create a payment intent API](/docs/api/payment_intents/create-a-payment-intent). Set `amount` to the amount due for this update, which you can retrieve using the [Estimate for updating a subscription API](/docs/api/estimates/estimate-for-updating-a-subscription).\n2. Pass the `payment_intent` object to your frontend and use Chargebee.js to capture the payment source details from the customer. Use [Payment Components](https://www.chargebee.com/docs/payments/2.0/payment-components/overview) to show payment method UIs and collect payment method details from the customer.\n3. Listen to the [`payment_intent_updated`](/docs/api/events#payment_intent_updated) event. Once the `payment_intent.status` is `authorized`, pass the `payment_intent.id` using the `payment_intent[id]` parameter in this API call.\n\n##### Using `payment_method`\n\nIf you prefer to use the payment gateway's SDKs to capture the payment method details, you can then use the `payment_method` parameter in this API to pass the payment method token and other details.\n\n1. Use the JavaScript library of your payment gateway to capture the payment method details. Examples include:\n   * [Stripe.js](https://stripe.com/docs/js)\n   * [Braintree.js](https://developer.paypal.com/braintree/docs/guides/client-sdk/setup/javascript/v2)\n   * [Accept.js](https://developer.authorize.net/api/reference/features/acceptjs.html) (if you use [Authorize.Net](https://developer.authorize.net/api/reference/features/acceptjs.html))\n   * Adyen's [Client-Side Encryption](https://docs.adyen.com/online-payments/classic-integrations/api-integration-ecommerce/cse-integration-ecommerce) (if you use Adyen)\n2. Pass the payment method token using the `payment_method[reference_id]` or `payment_method[tmp_token]` parameter along with any additional parameters required by the payment gateway to create the payment source.\n\n##### Using `card`\n\nIf you are PCI compliant, you can pass raw card details via this API. Use the `card` parameter to pass the card details.\n",
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdRemoveCoupons = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/remove_coupons',
    tags: ['subscriptions'],
    summary: 'Remove coupons',
    description:
      '**Caution**\nIf there are scheduled [ramps](/docs/api/ramps) for the subscription, this operation can move the ramps to the [draft](/docs/api/ramps/ramp-object#status) status when it conflicts with any upcoming ramps.\n\nRemoves coupons associated with the subscription. If the param `coupon_ids`\nis not specified, all the coupons linked to the subscription are be removed.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdResume = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/resume',
    tags: ['subscriptions'],
    summary: 'Resume a subscription',
    description:
      '**Note:** This operation optionally supports 3DS verification flow. To achieve the same, create the [Payment Intent](/docs/api/getting-started) and pass it as input parameter to this API.\n\nThis API is used to resume a **paused** subscription. On resumption the subscription will be activated and any applicable charges will be initiated.\n\nYou could schedule the resumption by passing **specific_date** parameter in resume_option. If scheduled, the subscription will be resumed on the **specific_date** and moved to Active state.\n\nFor in-term resumption, unless there are scheduled changes, unbilled charges will not be charged.\n\n**What is an "in-term resumption"?**\nAn "in-term resumption" is when the pause and resumption happens within the billing term of the subscription.\n\n**Example :** A subscription was billed from 1st to 31st of a month. It was paused on the 20th and resumed before 31st. This is an in-term resumption.\n\n#### UNPAID INVOICES\n\nSpecifying **unpaid_invoices** allows you to close invoices of the subscription which have amounts due. The invoices are chosen for payment collection after applying the available credits and excess payments.\n\nIf you specify **schedule_payment_collection** , Chargebee will try to collect payments for overdue invoices, provided that `auto_collection` is enabled for the subscription. The available payment method is charged. Upon successful payment, the `payment_succeeded` event is triggered. If the payment collection fails, no further attempts will be made to collect payment on the invoices.\n\n**Note:** If the invoices of the subscription are consolidated, and any of the subscriptions in the consolidated invoice are cancelled, these invoices will not be selected for collection.\n\n**Warning**\n\nThis API will return an error when [multi-frequency billing](/docs/api/subscriptions) is enabled.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdCancelForItems = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/cancel_for_items',
    tags: ['subscriptions'],
    summary: 'Cancel a subscription',
    description:
      "Cancels the specified subscription.  \n\n### Prerequisites \\& Constraints\n\n* The subscription [status](/docs/api/subscriptions/subscription-object#status) must not be `cancelled` or `transferred`.\n* If the subscription has a [contract term](/docs/api/contract_terms), specify [`contract_term_cancel_option`](/docs/api/subscriptions/cancel-subscription-for-items#contract_term_cancel_option) instead of [`cancel_option`](/docs/api/subscriptions/cancel-subscription-for-items#cancel_option).  \n\n### Impacts\n\n**Subscription**  \n* The cancellation date-time depends on the provided parameters:\n  * When the subscription does not have a contract term, use `cancel_option`.\n  * When the subscription has a contract term, use `contract_term_cancel_option`.\n* The subscription `status` changes to `cancelled` when canceled.\n* If `cancel_option` is specified as `end_of_term`, or if `contract_term_cancel_option` is specified as `end_of_subscription_billing_term`, the subscription `status` changes to `non_renewing` and the subscription `billing_cycles` becomes `0`.  \n**Contract Terms**  \n* The contract term and subscription are canceled together based on the provided `contract_term_cancel_option`.  \n**Ramps**  \nIf [ramps](/docs/api/ramps) are scheduled for the subscription, this operation deletes any ramps that are set to become effective on or after the subscription's cancellation date-time.  \n\n### Implementation Notes\n\nBefore calling this API, perform the following checks:\n\n* Confirm that the subscription `status` is not `cancelled` or `transferred`.\n* If the subscription has a contract term, pass `contract_term_cancel_option` instead of `cancel_option`.  \n\n### Use Cases\n\nCancel a subscription with a [contract term](/docs/api/contract_terms)  \nIf the subscription has a contract term, you can use the following parameters with this API:\n\n* `contract_term_cancel_option`\n* `cancel_at`\n* `credit_option_for_current_term_charges`\n* `unbilled_charges_option`\n* `account_receivables_handling`\n* `refundable_credits_handling`\n",
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdRegenerateInvoice = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/regenerate_invoice',
    tags: ['subscriptions'],
    summary: 'Regenerate an invoice',
    description:
      "Use this API to regenerate the current-term [invoice](/docs/api/invoices) for a subscription. The new invoice will contain non-metered charges from the current term and [metered](/docs/api/items/item-object#metered) charges from the previous term.\nIf a customer was billed incorrectly, because of a wrong plan, price, or tax configuration, you can first [void](/docs/api/invoices/void-an-invoice) or [delete](/docs/api/invoices/delete-an-invoice) the erroneous invoice, update the [subscription](/docs/api/subscriptions/update-subscription-for-items) or [usage](/docs/api/usages/create-a-usage) records, and then run this operation to issue the corrected invoice.  \n\n### Prerequisites \\& Constraints\n\nBefore regenerating an invoice, ensure the following conditions are met:\n\n* The subscription's current-term invoice must be voided or deleted.\n* The subscription [`status`](/docs/api/subscriptions/subscription-object#status) must be `active` or `non_renewing`.\n* There should be no [unbilled charges](/docs/api/unbilled_charges) for non-`metered` subscribed items for the current term.\n* There should be no unbilled charges for `metered` items for the previous term.\n* The subscription must not have any [advance invoices](https://www.chargebee.com/docs/2.0/advance-invoices.html#generating-an-advance-invoice)  \n\n### Impacts\n\n**Current-Term Invoice**  \nChargebee does not modify the voided or deleted invoice for the current term. Instead, it creates a new invoice.\n\nThe new invoice includes:\n\n* Subscription-item charges for the current term.\n* Usage charges from the previous term.\n\nThe new invoice **does not** include:\n\n* One-time addon charges, including mandatory addons.\n* Ad hoc or other one-time charges from the voided or deleted invoice.\n* Unbilled charges.\n* Usage charges for the current term.\n\nIf every charge for the current-term has a value of zero, and your site is configured to [hide zero-value line items](https://www.chargebee.com/docs/billing/2.0/kb/billing/how-to-hide-zero-value-line-items-from-my-customers), the invoice is not generated.\n\nIf you delete the original invoice, the associated usage data is also deleted. To ensure accurate billing for metered items, [add](/docs/api/usages/create-a-usage) or [bulk import](https://www.chargebee.com/docs/2.0/bulk-operations.html#overview_available-bulk-operations) usage records before regenerating the invoice.  \n**Payment Collection**  \nIf [`auto-collection`](/docs/api/customers/customer-object#auto_collection) is `on`, Chargebee attempts to collect payment for the regenerated invoice. If the payment collection **fails** , the invoice regeneration also **fails**.\n\n**Note** : Chargebee applies any [customer balances](/docs/api/customers/customer-object#balances), such as unapplied payment from the voided invoice, before attempting to collect the remaining amount.  \n**Order**  \nAny [orders](/docs/api/orders) associated with the invoice are regenerated automatically when the invoice is regenerated.  \n\n### Implementation Notes\n\nBefore calling this API, perform the following checks:\n\n* Confirm that the subscription `status` is `active` or `non_renewing`.\n* The invoice regeneration is supported for the current term only. If you're using the `date_from` and `date_to` parameters, ensure that their values fall within the range defined by [`subscription.current_term_start`](/docs/api/subscriptions/subscription-object#current_term_start) and [`subscription.current_term_end`](/docs/api/subscriptions/subscription-object#current_term_end).\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['subscriptions'],
    summary: 'List subscriptions',
    description:
      'Returns a list of subscriptions meeting **all**\nthe conditions specified in the filter parameters below.\n',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      include_deleted: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                v.metadata({ examples: [null] }),
              ),
              lt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              lte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['business_entity_id'], deprecated: false }),
        ),
      ),
      channel: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdMove = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/move',
    tags: ['subscriptions'],
    summary: 'Move a subscription',
    description:
      "Moves a subscription from one [customer](/docs/api/customers) to another asynchronously. All related resources such as [unbilled_charge](/docs/api/unbilled_charges), [invoice](/docs/api/invoices), [credit_note](/docs/api/credit_notes), and [transaction](/docs/api/transactions) are also moved to the new customer.\n\nAfter moving, Chargebee adds a [comment](/docs/api/comments) to the original `customer` resource to document the move, including the [to_customer_id](/docs/api/subscriptions/move-a-subscription#to_customer_id) and the `id`s of all the resources transferred to the destination customer.  \n**Warning**\n\n* If [auto_collection](/docs/api/subscriptions/create-subscription-for-items#auto_collection) is `on`, it might fail after this operation. Refer to the warning in [copy_payment_source](/docs/api/subscriptions/move-a-subscription#copy_payment_source) for details.\n* During the time that it takes for the operation to complete, no modifications are allowed on the source customer, the destination customer, and the subscription.\n* After moving a subscription, the change does not reflect in Chargebee Billing's [accounting integrations](https://www.chargebee.com/docs/2.0/finance-integration-index.html) or in [Chargebee RevRec](https://www.chargebee.com/docs/revrec/chargebee-billing-features.html).\n* This API will return an error when [multi-frequency billing](/docs/api/subscriptions) is enabled.\n\n#### Prerequisites\n\n* The subscription should not be part of a `customer` resource that is within an account hierarchy [relationship](/docs/api/customers/customer-object#relationship).\n* There must be no invoices with the [statuses](/docs/api/invoices/invoice-object#status) `payment_due`, `pending`, or `posted` associated with the subscription.\n* The site must have [consolidated invoicing](https://www.chargebee.com/docs/2.0/consolidated-invoicing.html) disabled.\n* There should be no consolidated invoices linked to the subscription.\n* No `credit_note` resources with the [statuses](/docs/api/credit_notes/credit_note-object#status) `adjusted` or `refund_due` should be associated with the subscription.\n* With muti business entity (MBE) enabled on your site, moving a subscription to a customer belonging to another business entity is not allowed.\n\n#### Asynchronous operation\n\nIf the above prerequisites are met, the API call returns a `200 OK` response containing the `subscription` resource as is. However, the actual move operation can take up to **five** minutes to complete.\n\nTo know whether the operation was successful, we recommend that you watch for the [subscription_changed](/docs/api/events) event and see if `subscription.customer_id` has changed.\n\n#### Limitations\n\n* Subscriptions cannot be moved on the same calendar day as their renewal. For instance, if a renewal is scheduled for 2 PM on April 10, 2024, the endpoint is restricted from 12 AM on April 10, 2024, until the renewal is completed.\n* After moving a subscription, the change does not reflect in Chargebee Billing's [accounting integrations](https://www.chargebee.com/docs/2.0/finance-integration-index.html) or in [Chargebee RevRec](https://www.chargebee.com/docs/revrec/chargebee-billing-features.html).\n\n**Note** :\nResources linked to the original customer such as `unbilled_charge`\n, `invoice`\n, `credit_note`\n, and `transaction`\nbut **not**\nlinked to the subscription being moved, are **not**\nmoved to the destination customer by this operation.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdRetrieveAdvanceInvoiceSchedule = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/retrieve_advance_invoice_schedule',
    tags: ['subscriptions'],
    summary: 'Retrieve advance invoice',
    description:
      '**Caution**\n\n* This API will return an error when [multi-frequency billing](/docs/api/subscriptions#subscription-billing-frequencies) is enabled.\n\nRetrieves the *advance_invoice_schedule* for a subscription. Note that this endpoint is only applicable for *schedule_type = specific_dates* or fixed_intervals.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdRemoveScheduledCancellation = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/remove_scheduled_cancellation',
    tags: ['subscriptions'],
    summary: 'Remove scheduled cancellation',
    description:
      'Removes a scheduled cancellation from a subscription so that it continues billing for the specified number of billing cycles.\nUse this operation when a customer changes their mind about canceling their subscription.  \n\n### Prerequisites \\& Constraints\n\n* There must be a cancellation scheduled for the subscription.\n* Do not invoke this API if the subscription has a [`contract_term`](/docs/api/subscriptions#contract_term) associated with it.\n* The subscription must not be a [gift subscription](/docs/api/gifts).\n* The subscription `status` must be `in_trial`, `active` or `non_renewing`.  \n\n### Impacts\n\n**Subscription**  \n* The scheduled cancellation is removed.\n* If the subscription `status` is `in_trial`, it does not change.\n* If the subscription `status` is not `in_trial`, it becomes `active`.\n* [`subscription.remaining_billing_cycles`](/docs/api/subscriptions#remaining_billing_cycles) is set to the value of `billing_cycles`.\n* If `contract_term` is provided, then a new `contract_term` is created on the subscription.  \n\n### Implementation Notes\n\nBefore calling this API, perform the following checks:\n\n* Check the `cancelled_at` attribute. It must be set to a future date-time, indicating that a cancellation is scheduled.\n* Ensure that the `contract_term` attribute is not present.\n* Confirm that the subscription `status` is `in_trial`, `active` or `non_renewing`.  \n\n#### Related APIs\n\n[Cancel a subscription](/docs/api/subscriptions?prod_cat_ver=2#cancel_subscription_for_items)[Pause a subscription](/docs/api/subscriptions?prod_cat_ver=2#pause_a_subscription)\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdRetrieveWithScheduledChanges = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/retrieve_with_scheduled_changes',
    tags: ['subscriptions'],
    summary: 'Retrieve a subscription with scheduled changes',
    description:
      '**Note**\nIf the [`ramp`](/docs/api/ramps)s feature is enabled and there is more than one ramp on a subscription, this API will return the subscription with the upcoming ramp applied.\n\nRetrieves a subscription with the scheduled changes applied.\n\n**Note:** Only the following attributes are changed\n\n* item_id\n* item_price_id\n* billing_period\n* billing_period_unit\n* remaining_billing_cycles\n* coupons Other attributes such as **status** ,**next_billing_at** are not changed and will reflect the current subscription values.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdReactivate = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/reactivate',
    tags: ['subscriptions'],
    summary: 'Reactivate a subscription',
    description:
      'Reactivates a canceled subscription.\n\nUse this operation to restore a canceled subscription to an active or in-trial state.\n\n#### Extend non-renewing subscriptions\n\nTo extend the billing cycles of a `non_renewing` subscription, use the [Remove scheduled cancellation API](/docs/api/subscriptions/remove-scheduled-cancellation).  \n\n#### In-term reactivation\n\nThe subscription\'s current billing term is demarcated by the [`current_term_start`](/docs/api/subscriptions/subscription-object#current_term_start) and `current_term_end` attributes. These attributes are retained even if the subscription is canceled. An "in-term reactivation" happens when the subscription is reactivated on or before `current_term_end`.  \n\n### Prerequisites \\& Constraints\n\n* The subscription `status` must be `cancelled`.  \n\n### Impacts\n\n**#### Subscription**  \n* For subscriptions canceled due to payment failure, [in-term reactivation](#in-term) is governed by the Chargebee Billing [configuration for reactivation](https://www.chargebee.com/docs/billing/2.0/subscriptions/reactivation#in-term-reactivation).  \n**#### Invoice**  \nIf an invoice gets generated during this operation, customer [balances](/docs/api/customers#balances) such as promotional credits, excess payments, and refundable credits are automatically applied subject to [limits set at the site level](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/credit-notes#credits-flexibility) which can be overridden for subscriptions via [`subscription.billing_override`](/docs/api/subscriptions#billing_override).  \n\n### Use Cases\n\n#### Change the payment method during reactivation\n\nUse the `payment_intent` parameter to create a payment source for the customer. If reactivation generates an invoice and `auto_collection` is `on`, Chargebee immediately attempts payment collection using the new payment source.  \n**Note**\n\n* This works for both [Strong Customer Authentication](https://www.chargebee.com/docs/payments/2.0/others/psd2-sca) (SCA) (i.e. 3D-Secure) and non-SCA flows.\n* The payment source replaces the existing [primary payment source](/docs/api/customers#primary_payment_source_id) for the customer.\n\n1. Create a `payment_intent` resource by calling the [Create a payment intent API](/docs/api/payment_intents/create-a-payment-intent). Set `amount` to the amount due for this reactivation.\n2. Pass the `payment_intent` object to your frontend and use Chargebee.js to capture the payment source details from the customer. You can use [Payment Components](https://www.chargebee.com/docs/payments/2.0/payment-components/overview) to capture the payment source details.\n3. Listen to the [`payment_intent_updated`](/docs/api/events#payment_intent_updated) event. Once the `payment_intent.status` is `authorized`, pass the `payment_intent.id` using the `payment_intent[id]` parameter in this API call.  \n\n#### Related APIs\n\n[Remove scheduled cancellation](/docs/api/subscriptions?prod_cat_ver=2#remove_scheduled_cancellation)\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdChargeFutureRenewals = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/charge_future_renewals',
    tags: ['subscriptions'],
    summary: 'Charge future renewals',
    description:
      "Creates a single [advance invoice](/docs/api/invoices/invoice-object#invoice_has_advance_charges) or an [advance invoicing schedule](/docs/api/advance_invoice_schedules#advance_invoice_schedule) for a [subscription](/docs/api/subscriptions).\n\nUse this operation to bill future renewals in advance, enabling customers to prepay for upcoming billing cycles.  \n\n### Prerequisites \\& Constraints\n\n* The [Advance Invoicing](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/advance-invoices) feature must be enabled on the site.\n* The subscription [`status`](/docs/api/subscriptions/subscription-object#subscription_status) must be `active`.\n* The subscription must not be scheduled for [cancellation](/docs/api/subscriptions/cancel-subscription-for-items) or [pause](/docs/api/subscriptions/pause-a-subscription) within the terms being invoiced.\n* The subscription must have at least one item price belonging to a [non-`metered` item](/docs/api/items/item-object#item_metered).\n* The [Multi-Frequency Billing](https://apidocs.chargebee.com/docs/api/subscriptions?lang=curl#subscription-billing-frequencies) feature must be disabled for the site.\n* The subscription must not be a [gift](/docs/api/gifts) subscription. You can check this by [listing all gifts](/docs/api/gifts/list-gifts) setting the filter parameter `gift_receiver[customer_id][is]` to the `customer_id` of the subscription and checking if one of the returned objects has [`gift_receiver.subscription_id`](/docs/api/gifts/gift-object#gift_gift_receiver) matching the `id` of the subscription.\n* For subscriptions with [ramps](/docs/api/ramps), the following constraints apply:\n  * The subscription must not have more than 12 scheduled ramps in the invoicing period specified by this API.\n  * For the invoicing period specified by this API, the subscription must not have any ramps scheduled for the middle of the subscription term.\n* The subscription must not be in its final contract term. i.e. the subscription must not have [`contract_term.action_at_term_end`](/docs/api/subscriptions/subscription-object#contract_term) set to `cancel`.\n* The subscription must not have [addons in trial](https://www.chargebee.com/docs/billing/2.0/subscriptions/addons-trial).  \n\n### Impacts\n\n**Subscription**  \n* The subscription [`next_billing_at`](/docs/api/subscriptions/subscription-object#subscription_next_billing_at) is updated to reflect the end of the last term being invoiced. If all remaining billing cycles are invoiced, `next_billing_at` is set to `null`.\n* The subscription's [`remaining_billing_cycles`](/docs/api/subscriptions/subscription-object#subscription_remaining_billing_cycles) is reduced by the number of terms charged.  \n**Invoice**  \n* When `schedule_type` is `immediate` and `invoice_immediately = true`:\n  * a single [advance invoice](/docs/api/invoices/invoice-object#invoice_has_advance_charges) is created covering the specified number of future billing cycles.\n  * the invoice includes line items for all non-metered items, applicable coupons, taxes, and credits.\n  * any changes scheduled in the current term or at the end of the current term for the subscription are automatically taken into account while generating the advance invoice.\n* if `auto_collection` is `on` for the subscription, the payment for the invoice is collected immediately using the [payment source](/docs/api/subscriptions/subscription-object#subscription_payment_source_id) associated with the subscription.  \n**Unbilled Charges**  \n* When `schedule_type` is `immediate` and `invoice_immediately` is `false`: The charges are added to [`unbilled_charges`](/docs/api/unbilled_charges) for the subscription and invoiced on the next renewal.  \n**Advance Invoice Schedule**  \n* When `schedule_type` is `specific_dates` or `fixed_intervals`:\n  * an [advance invoice schedule](/docs/api/advance_invoice_schedules) is created. The schedule defines when advance invoices will be generated in the future.\n  * any changes scheduled for the subscription are automatically taken into account while generating the advance invoice.\n",
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdAddChargeAtTermEnd = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/add_charge_at_term_end',
    tags: ['subscriptions'],
    summary: 'Add charge at term end',
    description:
      'Adds a one time charge to the subscription which will be added to the invoice generated at the end of the current term. If there are any applicable coupons in the subscription, an appropriate discount will be applied.\n\nTo collect a charge immediately, [use this API](/docs/api/v2/pcv-1/invoices/create-invoice-for-a-one-time-charge).  \nIf any subscription changes happen before the end of the current term, these charges will be collected along with it.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdRemoveScheduledChanges = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/remove_scheduled_changes',
    tags: ['subscriptions'],
    summary: 'Remove scheduled changes from a subscription',
    description:
      "Removes a scheduled change from a subscription.  \n\n##### Review the changes before removing them\n\nTo review the scheduled subscription change before removing it, call [Retrieve with scheduled changes](/docs/api/subscriptions/retrieve-with-scheduled-changes) **before** calling this API to retrieve the subscription resource with the scheduled change applied.  \n\n### Prerequisites \\& Constraints\n\n* The subscription's [`has_scheduled_changes`](/docs/api/subscriptions/subscription-object#has_scheduled_changes) attribute is `true`.\n* The subscription has exactly **one** scheduled change. If multiple [ramps](/docs/api/ramps) exist, the API returns an error.  \n\n### Impacts\n\n**Subscription**  \n* Removes the scheduled change.\n* Clears [`changes_scheduled_at`](/docs/api/subscriptions/subscription-object#changes_scheduled_at), if set.\n* Sets `has_scheduled_changes` to `false`.  \n**Invoices**  \n* If any [advance invoices](/docs/api/invoices/invoice-object#has_advance_charges) account for the scheduled change, Chargebee creates [credit notes](/docs/api/credit_notes) against those invoices.  \n**Credit Notes**  \n* Creates the following credit notes against any advance invoices that account for the scheduled change:\n  * `adjustment`: for `amount_to_collect` on the advance invoice.\n* `refundable`: for the refundable amount on the advance invoice.  \n\n### Implementation Notes\n\nBefore you call this API, confirm the following:\n\n* The subscription's `has_scheduled_changes` attribute is `true`.\n* Exactly one scheduled change exists. To verify, call [List ramps](/docs/api/ramps/list-ramps) and filter by `subscription_id`. The response must include exactly one `ramp` object.  \n\n#### Related APIs\n\n[Retrieve with scheduled changes](/docs/api/subscriptions?prod_cat_ver=2#retrieve_with_scheduled_changes)[List ramps](/docs/api/ramps?prod_cat_ver=2#list_ramps)\n",
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdChangeTermEnd = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/change_term_end',
    tags: ['subscriptions'],
    summary: 'Change term end',
    description:
      "Use this endpoint to adjust when a subscription's current term or trial ends without altering the plan or billing frequency. It is helpful when you need to align renewals to a specific calendar date or extend a trial. Future renewals will follow the new date, keeping the subscription cadence intact.  \n\n### Prerequisites \\& Constraints\n\nSubscriptions must be in one of the following [`status`](/docs/api/subscriptions/subscription-object#status) values: `in_trial`, `active`, `non_renewing`.  \n\n### Impacts\n\n**Subscription**  \nBased on the subscription's `status`, the following updates are made:\n\n* If the status is `in_trial`, the `trial_end` is set to the new date.\n* If the status is `active`, the `current_term_end` is set to the new date.\n* If the status is `non_renewing`, the upcoming cancellation date is set to the new date.  \n**Invoices and Credit Notes**  \nThe API can generate unbilled charges, invoice, or credit notes. You can control the behaviour using `prorate` and `invoice_immediately` parameters.\nTo preview invoices, credits, and dates, use the [Change term end estimate](/docs/api/estimates/subscription-change-term-end-estimate) endpoint.  \n**Advance Charges**  \nIf there are advance charges, then credit notes are issued for the unused portion of the service period.  \n**Scheduled Pause**  \nIf the subscription is **scheduled** to **pause** at the end of the current term, the pause date is updated to match the new term end date.  \n**Ramps**  \nIf [subscription ramps](/docs/api/ramps) are present, this operation moves them to the `draft` state. Update and reschedule the ramps as needed to keep them in sync.  \n\n### Implementation Notes\n\nThe request fails with `invalid_state` if the subscription is **not** in one of the `trial`, `active`, or `non_renewing` states. Validate the status before invoking this API.\n",
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdDelete = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/delete',
    tags: ['subscriptions'],
    summary: 'Delete a subscription',
    description:
      'Deletes a specified subscription.\n\nThis operation schedules the subscription resource for deletion, and it is **permanently** deleted after a few minutes.\nIf you wish to retain the subscription data but stop further renewals, consider [canceling](/docs/api/subscriptions/cancel-subscription-for-items) or [pausing](/docs/api/subscriptions/pause-a-subscription) the subscription instead.  \n\n### Prerequisites \\& Constraints\n\n* There must not be any [invoices](/docs/api/invoices) belonging to this subscription that have allocations from [credit notes](/docs/api/credit_notes) **not** belonging to this subscription.\n* There must not be any credit notes belonging to this subscription that have been allocated to invoices **not** belonging to this subscription.\n* There should not be any consolidated invoices for the [customer](/docs/api/customers) with lines belonging to this subscription.  \n\n### Impacts\n\n**Invoices**  \n* All the invoices belonging to the subscription are deleted.\n* See [Delete an invoice API](/docs/api/invoices/delete-an-invoice) for more details on the impacts of deleting an invoice.  \n**Credit notes**  \nAll the credit notes belonging to this subscription are deleted.  \n**Transactions**  \nAll the [transactions](/docs/api/transactions) belonging to this subscription are deleted.  \n**Usages**  \nAll [usages](/docs/api/usages) belonging to this subscription are deleted.  \n**Usage events**  \nDeleting a subscription does **not** delete the associated [usage events](/docs/api/usage_events).  \n**Reporting**  \nThe numbers in the following [reports](https://www.chargebee.com/docs/billing/2.0/reports-and-analytics/metric_description) are modified when a subscription is deleted: Payments, New Revenue, Signups, Activations, Cancellations, and Refunds.  \n**Integrations**  \nDeleting a subscription may affect any [third-party integrations](https://www.chargebee.com/docs/billing/2.0/integrations/sales-integration-index) you may have with Chargebee Billing. Review all integrations to assess the impact before proceeding.  \n\n### Implementation Notes\n\nBefore deleting a subscription, ensure the following:\n\n* Retrieve all the invoices for this subscription using the [List invoices API](/docs/api/invoices/list-invoices). For each invoice, look up all the applied credit notes (`credit_note.applied_credits.cn_id`). For all such credit notes, check if the associated subscription (`credit_note.subscription_id`) is this subscription. If not, use the [Remove credit note from an invoice API](/docs/api/invoices/remove-credit-note-from-an-invoice) to remove the credit note allocation.\n* Retrieve all the credit notes for this subscription using the [List credit notes API](/docs/api/credit_notes/list-credit-notes). For each credit note, look up all the invoice allocations (`credit_note.allocations.invoice_id`). For all such invoices, check if the associated subscription (`invoice.subscription_id`) is this subscription. If not, use the [Remove credit note from an invoice API](/docs/api/invoices/remove-credit-note-from-an-invoice) to remove the allocation.\n* [Delete](/docs/api/invoices/delete-an-invoice) any consolidated invoices containing lines belonging to this subscription.  \n\n#### Related APIs\n\n[Pause a subscription](/docs/api/subscriptions?prod_cat_ver=2#pause_a_subscription)[Cancel a subscription](/docs/api/subscriptions?prod_cat_ver=2#cancel_subscription_for_items)\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdImportUnbilledCharges = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/import_unbilled_charges',
    tags: ['subscriptions'],
    summary: 'Import unbilled charges',
    description:
      'Imports one or more [unbilled charges](/docs/api/unbilled_charges) into an existing subscription. Use this operation to add usage-based or other unbilled charges recorded in external systems to the subscription.  \n\n### Prerequisites \\& Constraints\n\nIf you are trying to use this operation on your live site, ensure you have requested [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable it, otherwise the API will return an "API not enabled" error.  \n\n### Impacts\n\n**Invoicing**  \n* Unbilled charges on the subscription are automatically invoiced on the next renewal.\n* You can also invoice unbilled charges on-demand using the [Create an invoice for unbilled charges API](/docs/api/unbilled_charges/create-an-invoice-for-unbilled-charges).  \n**Accounting Integrations**  \nImported unbilled charges will not sync with your [accounting integration](https://www.chargebee.com/docs/billing/2.0/integrations/finance-integration-index) until they are invoiced.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdRemoveScheduledResumption = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/remove_scheduled_resumption',
    tags: ['subscriptions'],
    summary: 'Remove scheduled resumption',
    description:
      'If the subscription is in **Paused** state and is scheduled to resume on a specific_date, this API can be used to remove the scheduled resumption. When the scheduled resumption is removed, the subscription will remain **Paused**.  \n**Warning**\nThis API will return an error when [multi-frequency billing](/docs/api/subscriptions) is enabled.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}',
    tags: ['subscriptions'],
    summary: 'Retrieve a subscription',
    description: 'Retrieves a subscription.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdImportContractTerm = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/import_contract_term',
    tags: ['subscriptions'],
    summary: 'Import contract term',
    description:
      "Imports an active or historical [contract term](/docs/api/contract_terms) for a subscription.\n\nUse this operation to import contract terms when migrating subscriptions from another billing system, or to add historical contract term data for existing subscriptions. You can import both active contract terms (currently running) and historical contract terms (completed, canceled, or terminated).  \n\n### Prerequisites \\& Constraints\n\n* The [Contract Terms](https://www.chargebee.com/docs/billing/2.0/subscriptions/contract-terms) feature must be enabled on the site.\n* The [Multi-Frequency Billing](https://www.chargebee.com/docs/billing/2.0/subscriptions/subscriptions#multi-frequency-billing) feature must not be enabled for the site.\n* The subscription must have a fixed billing cycle (the [`remaining_billing_cycles`](/docs/api/subscriptions#remaining_billing_cycles) must be set).\n* The contract term period must not overlap with any existing contract terms for the subscription.  \n\n### Impacts\n\n**Contract term**  \n* A new `contract_term` resource is created and [associated](/docs/api/subscriptions#contract_term) with the subscription.\n* For active contract terms:\n* the `total_contract_value` is calculated as the sum of the contract estimate and the `total_amount_raised` parameter.\n* The `contract_end` date is calculated based on the `contract_start` date and the `billing_cycle` parameter.  \n\n### Implementation Notes\n\n* Check the subscription's `remaining_billing_cycles` attribute. If it is not set, the subscription is set to forever renewal. [Update the subscription](subscriptions#update_subscription_for_items_billing_cycles) to a fixed billing cycle before importing a contract term.\n* [Check for existing contract terms](subscriptions#list_contract_terms_for_a_subscription) for the subscription. Ensure that the the `contract_start` and `contract_end` dates don't overlap with any existing contract term for the subscription.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdOverrideBillingProfile = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/override_billing_profile',
    tags: ['subscriptions'],
    summary: 'Override billing profile',
    description:
      "Assigns the payment source and sets auto collection state for the subscription.  \nWhen you don't pass any input param for this API, payment source and auto collection for the subscription will be the same as the customer's default settings.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdRemoveScheduledPause = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/remove_scheduled_pause',
    tags: ['subscriptions'],
    summary: 'Remove scheduled pause',
    description:
      'If the subscription is in **Active** or **Non Renewing** state and is also scheduled to pause at the end_of_term/specific_date, this API can be used to remove the scheduled pause.  \n**Warning**\nThis API will return an error when [multi-frequency billing](/docs/api/subscriptions) is enabled.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdEditAdvanceInvoiceSchedule = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/edit_advance_invoice_schedule',
    tags: ['subscriptions'],
    summary: 'Edit advance invoice schedule',
    description:
      '**Caution**\nThis API will return an error when [multi-frequency billing](/docs/api/subscriptions#subscription-billing-frequencies) is enabled.\n\nModifies the [advance invoicing schedule](/docs/api/advance_invoice_schedules) for a subscription.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdDiscounts = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/discounts',
    tags: ['subscriptions'],
    summary: 'List discounts for a subscription',
    description:
      'Retrieves a list of [discount](/docs/api/discounts)\nresources [currently attached](/docs/api/subscriptions/subscription-object#discounts)\nto a specific subscription. The list is sorted in descending order based on the [created_at](/docs/api/discounts/discount-object#created_at)\ntimestamp.  \n**Note**\nThis endpoint does not return [coupon](/docs/api/coupons) or [coupon_code](/docs/api/coupon_codes) resources.\n',
  })
  .input(
    v.object({
      'subscription-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdContractTerms = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/contract_terms',
    tags: ['subscriptions'],
    summary: 'List contract terms for a subscription',
    description:
      'Retrieves a list of contract term resources for the subscription specified in the path.  \n**Warning**\nThis API will return an error when [multi-frequency billing](/docs/api/subscriptions) is enabled.\n',
  })
  .input(
    v.object({
      'subscription-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      sort_by: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdPause = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/pause',
    tags: ['subscriptions'],
    summary: 'Pause a subscription',
    description:
      "Use this API to pause an active or non-renewing subscription. When a subscription is paused, it does not renew, and Chargebee does not generate renewal [invoices](/docs/api/invoices) for it. This allows you to temporarily suspend a customer's service without canceling the subscription.  \n\n### Prerequisites \\& Constraints\n\n* The [Pause Subscription](https://www.chargebee.com/docs/2.0/pause-subscription.html#configure-pause-resume-subscription) feature must be enabled for the site.\n* Only subscriptions in the `active` or `non_renewing` state can be paused.\n* Subscriptions with [active contract_terms](/docs/api/contract_terms/contract_term-object#status) cannot be paused.  \n\n### Impacts\n\n**Subscription**  \nIf the `pause_option` parameter is set to `immediately`, the subscription's `status` changes to `paused`. The `next_billing_at`, `pause_date`, and `resume_date` values are updated based on the input parameters.  \n**Unbilled Charges**  \nIf the subscription has [unbilled charges](/docs/api/unbilled_charges) and is paused immediately, you can choose to leave the charges unbilled or invoice them. If invoiced, Chargebee attempts payment collection based on the customer's auto-collection settings. If payment fails or auto-collection is not enabled, the invoice is marked as unpaid.\n\nUse the `unbilled_charges_handling` parameter to set your preference.  \n**Dunning**  \nIf the subscription has unpaid invoices in [dunning](https://www.chargebee.com/docs/payments/2.0/dunning/dunning-v2) and is paused immediately, you can choose to either stop or continue the dunning process.\n\nUse the `invoice_dunning_handling` parameter to set your preference.  \n**Scheduled Ramps**  \nAny future [subscription ramps](/docs/api/ramps) (such as price or quantity changes) effective on or after the pause date are automatically deleted.  \n**Advanced Invoices**  \nIf the subscription has an [advance invoice](/docs/api/subscriptions/charge-future-renewals), Chargebee creates an adjustment credit note if the invoice is unpaid or in a payment-due state. If the invoice is already paid, a refundable credit note is created.  \n\n### Implementation Notes\n\nBefore calling this API, perform the following checks:\n\n* Confirm that the subscription `status` is `active` or `non_renewing`. If it isn't, the API returns an `invalid_state_for_pause` error.\n* Check the `has_scheduled_changes` attribute. If `true`, either remove the scheduled changes before calling the API or avoid the operation. Otherwise, the API returns an `operation_failed` error.\n* Ensure that the `contract_term` attribute is not present, or if it is present, that `contract_term.status` is not `active`. Otherwise, the API returns an `invalid_request` error.\n* If a subscription is in the `non_renewing` state and you want to set the [pause date](/docs/api/subscriptions/pause-a-subscription#pause_date) to a future date, the pause date must be earlier than the [cancellation date](/docs/api/subscriptions). If you specify a [resume date](/docs/api/subscriptions/pause-a-subscription#resume_date), it must also be earlier than the cancellation date.\n",
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        subscription: v.pipe(
          SubscriptionSchema,
          v.description('Resource object representing subscription\n'),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        card: v.optional(v.pipe(CardSchema, v.description('Resource object representing card\n'))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdScheduledChanges = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/scheduled_changes',
    tags: ['subscriptions'],
    summary: 'Scheduled_changes a subscription_scheduled_change',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdUpdateScheduledChanges = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/update_scheduled_changes',
    tags: ['subscriptions'],
    summary: 'Update_scheduled_changes a subscription_scheduled_change',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdRenewalEstimate = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/renewal_estimate',
    tags: ['subscriptions'],
    summary: 'Subscription renewal estimate',
    description:
      "This returns an estimate of the amount that will be charged when the subscription is billed next. The estimate is calculated based on the current recurring items of the subscription - plan, addons, and coupons.\n\nIn the response,\n\n* **estimate.subscription_estimate** has the current subscription details like its status, next billing date, and so on.\n\n**estimate.invoice_estimate**\nhas details of the invoice that will be generated at the next billing date.  \nThe generated invoice estimate will include all the balances - [Promotional Credits](https://www.chargebee.com/docs/promotional-credits.html)\n, Refundable Credits, and Excess Payments - if any. If you don't want these balances to be included you can specify 'false' for the parameter *use_existing_balances*\n.  \nTo exclude the [delayed charges](https://www.chargebee.com/docs/charges.html)\nfrom the invoice estimate, specify 'false' for the parameter *include_delayed_charges*\n.\n\n**Note:**\n\n* This API will not generate a renewal invoice if an [advance invoice](https://www.chargebee.com/docs/advance-invoices.html) is already present for the subscription.\n* For 'Non Renewing' subscriptions, only the [delayed charges](https://www.chargebee.com/docs/charges.html) will be included in the invoice estimate.\n* This API is not supported for 'Cancelled' subscriptions.\n* Only the subscription's charges will be included. If you have enabled the Consolidated invoicing feature, use the *Upcoming Invoices* estimate available for the Customer object to get the actual estimate invoice for the customer.\n",
  })
  .input(
    v.object({
      'subscription-id': v.string(),
      include_delayed_charges: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      use_existing_balances: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      ignore_scheduled_cancellation: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      ignore_scheduled_changes: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      exclude_tax_type: v.optional(
        v.pipe(
          v.optional(v.picklist(['exclusive', 'none']), 'none'),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdCancelSubscriptionForItemsEstimate = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/cancel_subscription_for_items_estimate',
    tags: ['subscriptions'],
    summary: 'Cancel subscription for items estimate',
    description:
      'Creates an estimate for [canceling](/docs/api/subscriptions/cancel-subscription-for-items) the specified subscription.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdResumeSubscriptionEstimate = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/resume_subscription_estimate',
    tags: ['subscriptions'],
    summary: 'Resume subscription estimate',
    description:
      'Generates an estimate for the \'resume subscription\' operation. This is similar to the [Resume a subscription](/docs/api/subscriptions/resume-a-subscription) API, but the subscription will not be resumed. Only an estimate for this operation is created.\n\nIn the response,\n\n* **estimate.subscription_estimate** has the subscription details.\n\n**estimate.invoice_estimate**\nhas details of the invoice that will be generated immediately. This will not be present if no immediate invoice is generated for this operation. This will happen for in-term resumption++\n.  \n**++What is an "in-term resumption"?**\n\nAn "in-term resumption" is when the resumption happens within the billing term of the subscription.\n\n**estimate.next_invoice_estimate**\nhas details of the invoice that will be generated during the next billing date of this subscription. This will be present only if no immediate invoice is generated during this operation (scenario mentioned above) and this subscription has next billing.  \nThe generated invoice_estimate/next_invoice_estimate will include all the balances - [Promotional Credits](https://www.chargebee.com/docs/promotional-credits.html)\n, Refundable Credits, and Excess Payments - if any.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdRegenerateInvoiceEstimate = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/regenerate_invoice_estimate',
    tags: ['subscriptions'],
    summary: 'Regenerate invoice estimate',
    description:
      'Regenerates the invoice for the current term of the subscription. The subscription must have `status` as `active` or `non_renewing`. This operation is not allowed when any of the following conditions hold true for the subscription:\n\n* An invoice exists for the current term and its `status` is not `voided`.\n* There are [unbilled charges](https://www.chargebee.com/docs/unbilled-charges.html) for the current term.\n* The subscription has an [advance invoice](https://www.chargebee.com/docs/advance-invoices.html).\n\n#### Response\n\nReturns an `estimate` object with one of the following components depending on the value of `invoice_immediately`.\n\n* If the value is `true`: an `invoice_estimate` object that corresponds to the regenerated invoice.\n* If the value is `false`: a list of `unbilled_charge_estimate` objects corresponding to all the unbilled charges created for the current term of the subscription.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdChangeTermEndEstimate = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/change_term_end_estimate',
    tags: ['subscriptions'],
    summary: 'Subscription change term end estimate',
    description:
      "Generates an estimate for the 'change term end' operation. This is similar to the [Change term end](/docs/api/subscriptions/change-term-end) API but the subscription's term end will not be changed, only an estimate for this operation is created. This is applicable only for subscriptions in 'in-trial', 'active' and 'non-renewing' states.\n\nIn the response,\n\n* **estimate.subscription_estimate** has the subscription details like the status of the subscription (in_trial, active, etc.), next billing date, and so on.\n* **estimate.invoice_estimate** has details of the invoice that will be generated immediately. This will not be present if no immediate invoice is generated for this operation. This will happen when\n  * *prorate* parameter is false, or\n  * *invoice_immediately* parameter is false, or\n  * subscription is in *in-trial* state\n* **estimate.credit_note_estimates\\[\\]** has details of the credit-notes that will get generated during this operation. This list will be empty if no credit-note gets generated during this operation.\n* **estimate.unbilled_charge_estimates\\[\\]** has details of the unbilled charges. This is returned only if *invoice_immediately* is set as false.\n",
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdPauseSubscriptionEstimate = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/pause_subscription_estimate',
    tags: ['subscriptions'],
    summary: 'Pause subscription estimate',
    description:
      'This API provides an estimate of the details pertaining to the [pause_subscription](/docs/api/subscriptions/pause-a-subscription) operation. It returns attributes such as [pause_date](/docs/api/estimates/estimate-object#subscription_estimate_pause_date) and [resume_date](/docs/api/estimates/estimate-object#subscription_estimate_resume_date). This is similar to the [Pause a subscription](/docs/api/subscriptions/pause-a-subscription) API with the exception that the subscription is not paused. Only an estimate for this operation is created.\n\nIn the response,\n\n* **estimate.subscription_estimate** has the subscription details.\n* **estimate.invoice_estimate** has details of the invoice that are generated immediately. This is not present if no immediate invoices are generated for this operation.\n* **estimate.credit_note_estimates\\[\\]** has details of the credit notes that are generated during this operation. This list is empty if no credit notes are generated.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdAdvanceInvoiceEstimate = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/advance_invoice_estimate',
    tags: ['subscriptions'],
    summary: 'Advance invoice estimate',
    description:
      'This API is used to generate an invoice estimate for preview. Estimate details include the number of billing cycles to be invoiced in advance, the number of billing cycles in one interval, advance invoicing schedules, and so on.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdUsages = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/usages',
    tags: ['subscriptions'],
    description:
      '**Advanced Usage-Based Billing**\n\nFor high-scale usage ingestion, use [Advanced Usage-Based Billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages) with the [Usage Events API](/docs/api/usage_events). The Usage Events API supports schemaless event ingestion at scale, including [individual events](/docs/api/usage_events/create-a-usage-event), [batch ingestion](/docs/api/usage_events/ingest-usages-in-batch), and [usage file ingestion](/docs/api/usage_files/usage-file-object).\n\nRetrieves a usage record of a specific subscription. This endpoint is part of the [Usages API](/docs/api/usages) for **Automated Metered Billing**.\n',
  })
  .input(
    v.object({
      'subscription-id': v.string(),
      id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.metadata({ examples: [null], deprecated: false }),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdUsages = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/usages',
    tags: ['subscriptions'],
    description:
      '**Advanced Usage-Based Billing**\n\nFor high-scale usage ingestion, use [Advanced Usage-Based Billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages) with the [Usage Events API](/docs/api/usage_events). The Usage Events API supports schemaless event ingestion at scale, including [individual events](/docs/api/usage_events/create-a-usage-event), [batch ingestion](/docs/api/usage_events/ingest-usages-in-batch), and [usage file ingestion](/docs/api/usage_files/usage-file-object).\n\nCreates a usage record for an item price in a subscription. The item price must belong to a [`metered`](/docs/api/items/item-object#metered) item. This endpoint is part of the [Usages API](/docs/api/usages) for **Automated Metered Billing**.  \n**Max Usages**\n\nLegacy metered billing applies per-subscription usage limits over the subscription lifetime. [Contact Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) for the limit applicable to your site or to request an increase. For high-volume usage at scale, see [Usage-Based Billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages).\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        usage: v.pipe(UsageSchema, v.description('Resource object representing usage\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdDeleteUsage = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/delete_usage',
    tags: ['subscriptions'],
    description:
      '**Advanced Usage-Based Billing**\n\nFor high-scale usage ingestion, use [Advanced Usage-Based Billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages) with the [Usage Events API](/docs/api/usage_events). The Usage Events API supports schemaless event ingestion at scale, including [individual events](/docs/api/usage_events/create-a-usage-event), [batch ingestion](/docs/api/usage_events/ingest-usages-in-batch), and [usage file ingestion](/docs/api/usage_files/usage-file-object).\n\nDeletes a usage record. This operation cannot be invoked for a usage record that has been [invoiced](/docs/api/usages). This endpoint is part of the [Usages API](/docs/api/usages) for **Automated Metered Billing**.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        usage: v.pipe(UsageSchema, v.description('Resource object representing usage\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdSubscriptionEntitlementsSetAvailability = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/subscription_entitlements/set_availability',
    tags: ['subscriptions'],
    summary: 'Enable or disable subscription entitlements',
    description: 'Enables or disables specific `subscription_entitlements` for a subscription.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdSubscriptionEntitlements = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/subscription_entitlements',
    tags: ['subscriptions'],
    summary: 'List subscription entitlements',
    description:
      'Retrieves the list of `subscription_entitlements` for the [subscription](/docs/api/subscriptions).  \n**Note:**\n\nThe `components` attribute is not returned for any of the `subscription_entitlements`. Use the retrieve operation(coming soon) to obtain the `components`.\n',
  })
  .input(
    v.object({
      'subscription-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdEntitlementOverrides = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/entitlement_overrides',
    tags: ['subscriptions'],
    summary: 'List entitlement overrides for a subscription',
    description: 'Retrieve the list of entitlement overrides for a subscription.\n',
  })
  .input(
    v.object({
      'subscription-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdEntitlementOverrides = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/entitlement_overrides',
    tags: ['subscriptions'],
    summary: 'Upsert or remove entitlement overrides for a subscription',
    description:
      'Upserts or removes a set of `entitlement_overrides`\nfor a `subscription`\ndepending on the `action`\nspecified. The API returns the upserted or deleted `entitlement_overrides`\nafter successfully completing the operation. The operation returns an error when the first `entitlement_override`\nfails to be processed. Either all the `entitlement_overrides`\nprovided in the request are processed or none.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdCreateRamp = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/create_ramp',
    tags: ['subscriptions'],
    summary: 'Create a subscription ramp',
    description:
      'Creates a ramp for a subscription.  \n**Note**\n\n* **Subscription status** : You cannot create ramps for subscriptions in the `paused` or `cancelled` [status](/docs/api/subscriptions/subscription-object#status).\n* **Advance invoice** : You cannot create ramps for subscriptions that have an [advance invoice schedule](/docs/api/advance_invoice_schedules).\n* **Upcoming ramps limit** : A subscription can have a maximum of 12 upcoming ramps at any given time, excluding deleted ramps. Upcoming ramps are ramps with `status` as [scheduled](/docs/api/ramps/ramp-object#status).\n* **Total ramps limit**: A subscription can have a maximum of 100 ramps at any given time, excluding deleted ramps.\n* You cannot create a ramp for subscription, when ramps are in draft status.\n',
  })
  .input(v.object({ 'subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({ ramp: v.pipe(RampSchema, v.description('Resource object representing ramp\n')) }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdUsageSummary = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/usage_summary',
    tags: ['subscriptions'],
    summary: 'Retrieve usage summary for a subscription',
    description:
      'Retrieves aggregated usage data for a metered feature in a subscription over a specified reporting window.\n\nUnlike [Retrieve Current Usage Charges for a Subscription](/docs/api/usage_charges/retrieve-usage-charges-for-a-subscription) API, which returns the current unbilled usage snapshot including charges, this endpoint returns aggregated usage for a requested timeframe.\n\nUse this endpoint to power experiences such as:\n\n* plotting daily, weekly, or monthly usage trends\n* analyzing feature adoption over time\n* comparing recent usage against earlier periods\n* showing historical usage summaries to subscribers\n\n### What this endpoint returns\n\nReturns usage summary entries for the requested feature within the specified timeframe.\n\nIf `timeframe_start` and `timeframe_end` are not provided, the reporting range **defaults to the start of the subscription\'s current term for `timeframe_start` and the current time for `timeframe_end`.**\n\n### How aggregation works\n\n* If `window_size` is omitted, the response returns a single aggregate for the full reporting range.\n* If `window_size` is provided, the response returns one aggregated entry for each window in the reporting range.\n\nAggregation windows begin at `timeframe_start` and continue consecutively until `timeframe_end`.\n\nThe usages in the window will be bucketed into **rolling windows** aligned to `timeframe_start`, **not to calendar boundaries**.\n\n#### Example\n\nIf:\n\n* `timeframe_start` is `May 10 10:00:00 UTC`\n* `timeframe_end` is `June 10 10:00:00 UTC`\n* `window_size` is `day`\n\nThe response returns windows such as:\n\n* `May 10 10:00:00 UTC` → `May 11 10:00:00 UTC`\n* `May 11 10:00:00 UTC` → `May 12 10:00:00 UTC`\n\nand continues in the same pattern until the final window:\n\n* `June 9 10:00:00 UTC` → `June 10 10:00:00 UTC`\n\nIf you need calendar-aligned reporting, set `timeframe_start` to the required boundary. For example, use `00:00:00 UTC` for daily reporting aligned to calendar days, or the first day of the month at `00:00:00 UTC` for monthly reporting aligned to calendar months.\n\nEach aggregation window follows inclusive-exclusive semantics:\n\n* `aggregated_from` is inclusive\n* `aggregated_till` is exclusive\n\nIn other words, each window is represented as `aggregated_from` and `aggregated_till`.\n\nThis means:\n\n* an event with a timestamp exactly equal to `aggregated_from` is included in that window\n* an event with a timestamp exactly equal to `aggregated_till` is excluded from that window and counted in the next window, if one exists\n* an event with a timestamp exactly equal to `timeframe_end` is excluded\n\nThese inclusive-exclusive boundaries ensure that windows do not overlap and that events on boundaries are never double-counted.  \n\n### Distinct-count behavior\n\nIf a feature uses distinct-count aggregation, the distinct count is evaluated separately within each returned window.\n\nThis means the same entity can be counted once in multiple windows if it appears in each of them.\n\n#### Example\n\nIf the same user appears in both:\n\n* one daily window on **Jan 1**\n* another daily window on **Jan 2**\n\nThat user is counted once in the Jan 1 aggregate and once in the Jan 2 aggregate.  \n\n### Use Cases\n\n##### Retrieve grouped usage and apply filters\n\n**Prerequisites**\n\n* The metered feature\'s `query` includes a `GROUP BY` clause, such as `SELECT SUM(hours) FROM events GROUP BY gpu_type, region`.\n\nUse `group_by` to form one group for each distinct set of group-by attribute values in an aggregation window. The response returns each group as a separate `usage_summary` object and identifies it in the `attributes` list.\n\nThe order of names in `group_by` is preserved in each `attributes` list. For example, specifying `region` before `gpu_type` returns `region` first and `gpu_type` second. This does not determine the order of the `usage_summary` objects.\n\nUse optional `attributes` filters to restrict usage before it is grouped for the response. Attribute filtering is available only for grouped usage requests, so include at least one `group_by` value. Each filtered attribute and each `group_by` attribute must be configured on the metered feature, but they do not have to be the same. For example, you can filter usage to `region=us-east` and group the filtered result by `gpu_type`.  \n**Constraints**\n\n* You can specify up to 5 group-by attributes.\n* Each name is case-sensitive and must match a value in the metered feature\'s [`group_by`](/docs/api/metered_features/metered-feature-object#group_by) attribute.\n\nSupported operators:\n\n* `is` and `is_not` take a single value, for example `attributes[region][is]=us-east`.\n* `in` and `not_in` take a JSON-encoded array, for example `attributes[gpu_type][in]=["h100","a100"]`.\n\nGroup-by attribute values are also case-sensitive. For example, the value `"us"` is different from `"US"`. Filters on different group-by attributes are combined using `AND`.\n\n**Null and empty group-by attribute values**\n\nWhen usage is grouped by `region`, the response returns `"value": null` for the combined null group. This group includes:\n\n* Usage recorded before `region` was added to the metered feature\'s `GROUP BY` clause.\n* Events that do not contain `region`.\n* Events where `region` is JSON `null`, such as `"region": null`.\n* Events where the attribute is the exact string `"null"`, irrespective of capitalization, such as `"region": "null"`, `"region": "NULL"`, or `"region": "nULL"`.\n\nThe comparison with `"null"` is case-insensitive, but the entire value must match. Values containing leading or trailing whitespace, such as `"region": " null"` and `"region": "null "`, retain their original values and are returned as separate groups.\n\nAn event containing `"region": ""` is returned separately with `"value": ""`.\n\nTo select the complete null group, use the unquoted uppercase value `NULL`: `attributes[region][is]=NULL`. This filter includes historical usage, missing attributes, JSON-null values, and exact textual null values in any capitalization.\n\nUse uppercase `NULL` exactly as shown. Lowercase `null` is not the documented null-group selector. Similarly, `attributes[region][is]="NULL"` is not equivalent because the quotation marks become part of the filter value.\n\nTo select the empty-string group, pass an empty filter value: `attributes[region][is]=`.\n\nThe `is_not` and `not_in` operators include the null and empty-string groups when they do not match the excluded values. For example, `attributes[region][is_not]=us-east` includes both groups.\n',
  })
  .input(
    v.object({
      'subscription-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      timeframe_end: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      group_by: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(100)),
                v.metadata({ examples: [null], deprecated: false }),
              ),
            ),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      attributes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdUsageCharges = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/usage_charges',
    tags: ['subscriptions'],
    summary: 'Retrieve usage charges for a subscription',
    description:
      'Returns the current, unbilled usage charges for the metered features on a subscription.\n\nThis endpoint returns usage for each feature\'s current usage period. If entitlement or pricing changes during that period, the same feature can appear multiple times, with one usage_charge object returned for each interval.\n\nUse this endpoint to present the below information in your portal or customer-facing experiences.\n\n* current usage to date\n* included entitlement\n* on-demand or overage usage, if any\n* the current chargeable amount, when applicable\n\nThis endpoint does not return historical, billed, or invoice-backed usage.\n\nThis endpoint returns usage for the **active usage window of each feature**, not necessarily for the full subscription term.\n\nTo read the response correctly, keep these three concepts in mind:\n\n* **Subscription current term**: The overall billing term of the subscription, usually defined by the plan.\n* **Current usage period**: The active period for which usage is currently accruing and has not yet been billed for a feature.\n* **Usage interval**: A continuous segment within the current usage period where entitlement and pricing remain unchanged.\n\nRead more about time concepts  \n\n### 1. Subscription current term {#transfer-more-content}\n\nThe **subscription current term** is the broader billing term of the subscription. It is usually determined by the lowest-frequency item on the subscription, typically the plan.\n\nIt is included as context only.  \nThis endpoint does not return usage for the full subscription term unless that also happens to be the feature\'s active usage window.\n\n### 2. Current usage period\n\nThe **current usage period** is the time range in which usage is actively accruing and has not yet been billed for a feature.\n\nThis is the primary time window used by the API.\n\nHow it is determined\n\n**Feature with metered addon -** The current usage period is the overage addon\'s billing period.\n\n**Feature without metered addon -** The current usage period is the currently active entitlement window for that feature.\n\n### 3. Usage intervals\n\nA **current usage period** may be returned as a single interval or as multiple intervals.\n\nA **usage interval** is a continuous segment where the feature\'s entitlement and pricing remain unchanged.\n\nIf nothing changes during the period, the API returns one entry for that feature.\n\nIf something changes, the API returns multiple entries for the same feature.\n\n#### Changes that can create multiple intervals\n\n* Entitlement changes mid-period\n* A metered addon is added, removed, or expires\n* Overage pricing changes mid-period\n* Pricing configuration changes during the active period\n\nRead more about example scenario  \n\n### Example Scenario {#read-more-content}\n\n* **Base Plan:** Includes 100 GB/month (Starts 1 Jan).\n* **Mid-Period Change: Addon #1** (+200 GB/month) is added on **16 Jan 09:00:00**\n* **Snapshot Date:** API is called on **20 Jan.**\n\n**Current Usage Period: 1 Jan 00:00:00 -- 31 Jan 23:59:59**\n\n#### Usage Interval 1: 1 Jan 00:00:00 -- 16 Jan 08:59:59\n\nThis interval reflects the subscription\'s state before the addon was active.\n\n* **Entitlement:** 100 GB (Base Plan)\n* **Usage:** 80 GB consumed\n* **Carry-forward:** The remaining 20 GB of the base plan is carried into the next interval.\n\n#### Usage Interval 2: 16 Jan 09:00:00 -- 20 Jan 23:59:59\n\nThis interval begins the moment the entitlement context changes and ends at the response snapshot (20 Jan).\n\n* **Entitlement:** 220 GB total\n  * *Calculation: 20 GB (remaining from Base Plan) + 200 GB (Addon #1)*\n* **Usage:** 100 GB consumed during this specific 4-day window.\n* **Note:** Although the billing month ends on 31 Jan, the `usage_to` date is capped at the snapshot date (Jan 20).\n\nscreenshot\\|/images/retrieve_usage_charges_for_subscription_1.png\n\n#### Response Behaviour\n\nThe API returns separate usage charge objects for each interval where entitlement remains stable.\n\n1. **First object - Initial Plan Period**\n\n   Covers the storage feature from **1 Jan 00:00:00** to **16 Jan 08:59:59**.\n\n   During this interval, total entitlement is **100 GB**.\n\n   **80 GB** is consumed, so **20 GB** remains and carries forward into the next interval.\n2. **Second object - Post-Addon Addition**\n\n   * Covers the storage feature from **16 Jan 09:00:00** to **20 Jan 23:59:59**.\n   * During this interval, total entitlement is **220 GB** , calculated as:\n     * **200 GB** from Addon #1\n     * **20 GB** carried forward from the plan\n   * **100 GB** is consumed out of 220 GB; hence, no charges.\n\n##### **Response for Jan 20**\n\n```bg-gray-100 text-gray-800 font-medium border border-gray-300 rounded px-1.5 py-0.5 mx-1 text-sm font-mono whitespace-nowrap\n"list": [\n        "usage_charge": {\n            "subscription_id":"sub-001",\n            "feature_id": "storage_abc",\n            "usage_from":"1 Jan 00:00:00", // For readability, the exact dates are shown here; the actual response will have timestamps.\n            "usage_to":"16 Jan 08:59:59",\n            "included_usage": "100",\n            "total_usage": "80",\n            "on_demand_usage": "0",              \n            "amount": "0",\n            "metered_item_price_id":"storage_001"\n          },\n        "usage_charge": {\n            "subscription_id":"sub-001",\n            "feature_id": "storage_abc",\n            "usage_from":"16 Jan 09:00:00",\n            "usage_to":"20 Jan 23:59:59",\n            "included_usage": "220",\n            "total_usage": "100",\n            "on_demand_usage": "0",                  \n            "amount": "0",\n            "metered_item_price_id":"storage_001"\n          }\n  ]\n```\n\n**Note:** For readability, the example above uses dates such as `1 Jan` and `16 Jan`. In the actual API response, `usage_from` and `usage_to` are returned as timestamps.\n\nIntegration notes\n-----------------\n\nWhen processing the response:\n\n* Group entries by `feature_id`\n* Sort intervals by `usage_from`\n* Do not assume one entry per feature\n* Use `amount` only when present\n* Treat the response as a snapshot of current unbilled usage\n',
  })
  .input(
    v.object({
      'subscription-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      feature_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdApplicableAlerts = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/applicable_alerts',
    tags: ['subscriptions'],
    summary: 'List applicable alerts for a subscription',
    description:
      "Returns the effective set of alert configurations for a given subscription. This includes global alerts (filtered by the subscription's plan) and any subscription-scoped alerts, giving you a single view of all threshold rules in force.\n\nUse this endpoint when building subscription dashboards or evaluating which alerts apply to a specific customer.  \n**Note:** This endpoint returns alert configurations only. To check the runtime state (whether alerts are currently `within_limit` or `in_alarm`), use [List alert statuses for a subscription](/docs/api/alert_statuses/list-alert-statuses-for-a-subscription).\n",
  })
  .input(
    v.object({
      'subscription-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionIdAlertStatuses = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}/alert_statuses',
    tags: ['subscriptions'],
    summary: 'List alert statuses for a subscription',
    description:
      'Returns the runtime state of all alerts for a given subscription. Each entry in the response indicates whether the subscription is `within_limit` or `in_alarm` for a specific [alert](/docs/api/alerts).\n\nUse this endpoint to build a subscription-level dashboard showing which thresholds have been breached and when.  \n**Note:** This endpoint returns runtime state, not alert configurations. To retrieve the alert rules that apply to a subscription, use [List applicable alerts](/docs/api/alerts/list-applicable-alerts-for-a-subscription).\n',
  })
  .input(
    v.object({
      'subscription-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      alarm_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
