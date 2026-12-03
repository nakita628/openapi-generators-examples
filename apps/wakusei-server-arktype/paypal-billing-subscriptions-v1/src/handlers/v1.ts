import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  LanguageSchema,
  MoneySchema,
  PayeePaymentMethodPreferenceSchema,
  PlanCollectionSchema,
  PlanOverrideSchema,
  PlanRequestPOSTSchema,
  PlanSchema,
  ShippingDetailSchema,
  SubscriptionRequestPostSchema,
  SubscriptionReviseResponseSchema,
  SubscriptionSchema,
  TransactionSchema,
  TransactionsListSchema,
  UpdatePricingSchemeRequestListSchema,
} from '../components'

export const getV1BillingPlans = os
  .route({
    method: 'GET',
    path: '/v1/billing/plans',
    tags: ['plans'],
    summary: 'List plans',
    description: 'Lists billing plans.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists billing plans.',
  })
  .input(
    type({
      'product_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100000'),
      'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(PlanCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingPlans = os
  .route({
    method: 'POST',
    path: '/v1/billing/plans',
    tags: ['plans'],
    summary: 'Create plan',
    description: 'Creates a plan that defines pricing and billing cycle details for subscriptions.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows billing plan details.',
  })
  .input(PlanRequestPOSTSchema)
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BillingPlansId = os
  .route({
    method: 'GET',
    path: '/v1/billing/plans/{id}',
    tags: ['plans'],
    summary: 'Show plan details',
    description: 'Shows details for a plan, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows plan details.',
  })
  .input(type({ id: type('string') }))
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BillingPlansId = os
  .route({
    method: 'PATCH',
    path: '/v1/billing/plans/{id}',
    tags: ['plans'],
    summary: 'Update plan',
    description:
      'Updates a plan with the `CREATED` or `ACTIVE` status. For an `INACTIVE` plan, you can make only status updates.<br/>You can patch these attributes and objects:<table><thead><tr><th>Attribute or object</th><th>Operations</th></tr></thead><tbody><tr><td><code>description</code></td><td>replace</td></tr><tr><td><code>payment_preferences.auto_bill_outstanding</code></td><td>replace</td></tr><tr><td><code>taxes.percentage</code></td><td>replace</td></tr><tr><td><code>payment_preferences.payment_failure_threshold</code></td><td>replace</td></tr><tr><td><code>payment_preferences.setup_fee</code></td><td>replace</td></tr><tr><td><code>payment_preferences.setup_fee_failure_action</code></td><td>replace</td></tr><tr><td><code>name</code></td><td>replace</td></tr></tbody></table>',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingPlansIdActivate = os
  .route({
    method: 'POST',
    path: '/v1/billing/plans/{id}/activate',
    tags: ['plans'],
    summary: 'Activate plan',
    description: 'Activates a plan, by ID.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingPlansIdDeactivate = os
  .route({
    method: 'POST',
    path: '/v1/billing/plans/{id}/deactivate',
    tags: ['plans'],
    summary: 'Deactivate plan',
    description: 'Deactivates a plan, by ID.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingPlansIdUpdatePricingSchemes = os
  .route({
    method: 'POST',
    path: '/v1/billing/plans/{id}/update-pricing-schemes',
    tags: ['plans'],
    summary: 'Update pricing',
    description:
      'Updates pricing for a plan. For example, you can update a regular billing cycle from $5 per month to $7 per month.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(type({ id: type('string'), pricing_schemes: UpdatePricingSchemeRequestListSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingSubscriptions = os
  .route({
    method: 'POST',
    path: '/v1/billing/subscriptions',
    tags: ['subscriptions'],
    summary: 'Create subscription',
    description: 'Creates a subscription.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows subscription details.',
  })
  .input(SubscriptionRequestPostSchema)
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BillingSubscriptionsId = os
  .route({
    method: 'GET',
    path: '/v1/billing/subscriptions/{id}',
    tags: ['subscriptions'],
    summary: 'Show subscription details',
    description: 'Shows details for a subscription, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows subscription details.',
  })
  .input(
    type({
      id: type('string'),
      'fields?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BillingSubscriptionsId = os
  .route({
    method: 'PATCH',
    path: '/v1/billing/subscriptions/{id}',
    tags: ['subscriptions'],
    summary: 'Update subscription',
    description:
      'Updates a subscription which could be in <code>ACTIVE</code> or <code>SUSPENDED</code> status. You can override plan level default attributes by providing customised values for plan path in the patch request.<br /> <ul> <li>You cannot update attributes that have already completed (Example - trial cycles can’t be updated if completed).</li> <li>Once overridden, changes to plan resource will not impact subscription.</li> <li>Any price update will not impact billing cycles within next 10 days (Applicable only for subscriptions funded by PayPal account).</li> </ul> Following are the fields eligible for patch.<table><thead><tr><th>Attribute or object</th><th>Operations</th></tr></thead><tbody><tr><td><code>billing_info.outstanding_balance</code></td><td>replace</td></tr><tr><td><code>custom_id</code></td><td>add,replace</td></tr><tr><td><code>plan.billing_cycles[@sequence==n].<br/>pricing_scheme.fixed_price</code></td><td>add,replace</td></tr><tr><td><code>plan.billing_cycles[@sequence==n].<br/>pricing_scheme.tiers</code></td><td>replace</td></tr><tr><td><code>plan.billing_cycles[@sequence==n].<br/>total_cycles</code></td><td>replace</td></tr><tr><td><code>plan.payment_preferences.<br/>auto_bill_outstanding</code></td><td>replace</td></tr><tr><td><code>plan.payment_preferences.<br/>payment_failure_threshold</code></td><td>replace</td></tr><tr><td><code>plan.taxes.inclusive</code></td><td>add,replace</td></tr><tr><td><code>plan.taxes.percentage</code></td><td>add,replace</td></tr><tr><td><code>shipping_amount</code></td><td>add,replace</td></tr><tr><td><code>start_time</code></td><td>replace</td></tr><tr><td><code>subscriber.shipping_address</code></td><td>add,replace</td></tr><tr><td><code>subscriber.payment_source (for subscriptions funded<br/>by card payments)</code></td><td>replace</td></tr></tbody></table>',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingSubscriptionsIdRevise = os
  .route({
    method: 'POST',
    path: '/v1/billing/subscriptions/{id}/revise',
    tags: ['subscriptions'],
    summary: 'Revise plan or quantity of subscription',
    description:
      "Updates the quantity of the product or service in a subscription. You can also use this method to switch the plan and update the `shipping_amount`, `shipping_address` values for the subscription. This type of update requires the buyer's consent.",
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows subscription details.',
  })
  .input(
    type({
      id: type('string'),
      'plan_id?': type('string')
        .and(/^P-[A-Z0-9]*$/)
        .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
        .describe('The unique PayPal-generated ID for the plan.'),
      'quantity?': type('string')
        .and(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The quantity of the product or service in the subscription.'),
      'shipping_amount?': MoneySchema,
      'shipping_address?': ShippingDetailSchema,
      'application_context?': type({
        'brand_name?': type('string')
          .and(/^.*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe(
            'The label that overrides the business name in the PayPal account on the PayPal site.',
          ),
        'locale?': LanguageSchema.describe(
          'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
        ),
        'shipping_preference?': type(
          "'GET_FROM_FILE' | 'NO_SHIPPING' | 'SET_PROVIDED_ADDRESS'",
        ).describe('The location from which the shipping address is derived.'),
        'payment_method?': type({
          'payee_preferred?': PayeePaymentMethodPreferenceSchema,
        }).describe('The customer and merchant payment preferences.'),
        return_url: type('string.url')
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe(
            'The URL where the customer is redirected after the customer approves the payment.',
          ),
        cancel_url: type('string.url')
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
          .describe(
            'The URL where the customer is redirected after the customer cancels the payment.',
          ),
      }).describe(
        'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
      ),
      'plan?': PlanOverrideSchema,
    }),
  )
  .output(SubscriptionReviseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingSubscriptionsIdSuspend = os
  .route({
    method: 'POST',
    path: '/v1/billing/subscriptions/{id}/suspend',
    tags: ['subscriptions'],
    summary: 'Suspend subscription',
    description: 'Suspends the subscription.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(
    type({
      id: type('string'),
      reason: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The reason for suspension of the Subscription.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingSubscriptionsIdCancel = os
  .route({
    method: 'POST',
    path: '/v1/billing/subscriptions/{id}/cancel',
    tags: ['subscriptions'],
    summary: 'Cancel subscription',
    description: 'Cancels the subscription.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(
    type({
      id: type('string'),
      reason: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The reason for the cancellation of a subscription.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingSubscriptionsIdActivate = os
  .route({
    method: 'POST',
    path: '/v1/billing/subscriptions/{id}/activate',
    tags: ['subscriptions'],
    summary: 'Activate subscription',
    description: 'Activates the subscription.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(
    type({
      id: type('string'),
      'reason?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The reason for activation of a subscription. Required to reactivate the subscription.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingSubscriptionsIdCapture = os
  .route({
    method: 'POST',
    path: '/v1/billing/subscriptions/{id}/capture',
    tags: ['subscriptions'],
    summary: 'Capture authorized payment on subscription',
    description: 'Captures an authorized payment from the subscriber on the subscription.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows subscription details.',
  })
  .input(
    type({
      id: type('string'),
      note: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The reason or note for the subscription charge.'),
      capture_type: type("'OUTSTANDING_BALANCE'").describe('The type of capture.'),
      amount: MoneySchema,
    }),
  )
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BillingSubscriptionsIdTransactions = os
  .route({
    method: 'GET',
    path: '/v1/billing/subscriptions/{id}/transactions',
    tags: ['subscriptions'],
    summary: 'List transactions for subscription',
    description: 'Lists transactions for a subscription.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows subscription details.',
  })
  .input(
    type({
      id: type('string'),
      start_time: type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      end_time: type('string')
        .and(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(TransactionsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
