import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      product_id: z.string().min(6).max(50).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(20),
        )
        .default(10)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      total_required: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string(), pricing_schemes: UpdatePricingSchemeRequestListSchema }))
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
  .input(z.object({ id: z.string(), fields: z.string().min(1).max(100).exactOptional() }))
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      plan_id: z
        .string()
        .regex(/^P-[A-Z0-9]*$/)
        .length(26)
        .meta({ description: 'The unique PayPal-generated ID for the plan.' })
        .exactOptional(),
      quantity: z
        .string()
        .regex(/^([0-9]+|([0-9]+)?[.][0-9]+)$/)
        .min(1)
        .max(32)
        .meta({ description: 'The quantity of the product or service in the subscription.' })
        .exactOptional(),
      shipping_amount: MoneySchema.exactOptional(),
      shipping_address: ShippingDetailSchema.exactOptional(),
      application_context: z
        .object({
          brand_name: z
            .string()
            .regex(/^.*$/)
            .min(1)
            .max(127)
            .meta({
              description:
                'The label that overrides the business name in the PayPal account on the PayPal site.',
            })
            .exactOptional(),
          locale: LanguageSchema.meta({
            description:
              'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
          }).exactOptional(),
          shipping_preference: z
            .enum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
            .default('GET_FROM_FILE')
            .meta({ description: 'The location from which the shipping address is derived.' })
            .exactOptional(),
          payment_method: z
            .object({ payee_preferred: PayeePaymentMethodPreferenceSchema.exactOptional() })
            .meta({ description: 'The customer and merchant payment preferences.' })
            .exactOptional(),
          return_url: z
            .url()
            .min(10)
            .max(4000)
            .meta({
              description:
                'The URL where the customer is redirected after the customer approves the payment.',
            }),
          cancel_url: z
            .url()
            .min(10)
            .max(4000)
            .meta({
              description:
                'The URL where the customer is redirected after the customer cancels the payment.',
            }),
        })
        .meta({
          description:
            'The application context, which customizes the payer experience during the subscription approval process with PayPal.',
        })
        .exactOptional(),
      plan: PlanOverrideSchema.exactOptional(),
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
    z.object({
      id: z.string(),
      reason: z
        .string()
        .regex(/^.*$/)
        .min(1)
        .max(128)
        .meta({ description: 'The reason for suspension of the Subscription.' }),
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
    z.object({
      id: z.string(),
      reason: z
        .string()
        .regex(/^.*$/)
        .min(1)
        .max(128)
        .meta({ description: 'The reason for the cancellation of a subscription.' }),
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
    z.object({
      id: z.string(),
      reason: z
        .string()
        .regex(/^.*$/)
        .min(1)
        .max(128)
        .meta({
          description:
            'The reason for activation of a subscription. Required to reactivate the subscription.',
        })
        .exactOptional(),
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
    z.object({
      id: z.string(),
      note: z
        .string()
        .regex(/^.*$/)
        .min(1)
        .max(128)
        .meta({ description: 'The reason or note for the subscription charge.' }),
      capture_type: z.literal('OUTSTANDING_BALANCE').meta({ description: 'The type of capture.' }),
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
    z.object({
      id: z.string(),
      start_time: z
        .string()
        .regex(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .min(20)
        .max(64),
      end_time: z
        .string()
        .regex(
          /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
        )
        .min(20)
        .max(64),
    }),
  )
  .output(TransactionsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
