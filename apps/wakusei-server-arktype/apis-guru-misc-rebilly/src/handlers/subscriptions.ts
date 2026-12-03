import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FlexiblePlanSchema,
  InvoiceSchema,
  OrderTimelineSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SubscriptionSchema,
  TimelineExtraDataSchema,
} from '../components'

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['Orders'],
    summary: 'Retrieve a list of orders',
    description: 'Retrieve a list of orders.\n',
    successDescription: 'A list of subscriptions was retrieved successfully.',
  })
  .input(
    type({
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': type('string'),
      'expand?': type('string'),
    }),
  )
  .output(type(SubscriptionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptions = os
  .route({
    method: 'POST',
    path: '/subscriptions',
    tags: ['Orders'],
    summary: 'Create an order',
    description:
      'Create an order. Consider using the upsert.\noperation to accomplish this task.\n',
    successStatus: 201,
    successDescription: 'Order was created.',
  })
  .input(
    type({
      'expand?': type('string'),
      'orderType?': type("'subscription-order' | 'one-time-order'").describe(
        'Specifies the type of order, a subscription or a one-time purchase.\n',
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{id}',
    tags: ['Orders'],
    summary: 'Retrieve an order',
    description: 'Retrieve an order with specified identifier string.\n',
    successDescription: 'Order was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'expand?': type('string'),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsId = os
  .route({
    method: 'PUT',
    path: '/subscriptions/{id}',
    tags: ['Orders'],
    summary: 'Upsert an order with predefined ID',
    description: 'Create or update an order with predefined identifier string.\n',
    successDescription: 'Order was updated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'expand?': type('string'),
      'orderType?': type("'subscription-order' | 'one-time-order'").describe(
        'Specifies the type of order, a subscription or a one-time purchase.\n',
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsIdChangeItems = os
  .route({
    method: 'POST',
    path: '/subscriptions/{id}/change-items',
    tags: ['Orders'],
    summary: "Change an order's items",
    description:
      "Change an order's items or quantities and designate when and if there should be pro-rata credits given.\n",
    successStatus: 201,
    successDescription: 'Order was changed.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'effectiveTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
      ),
      items: type(
        type(
          type({
            plan: FlexiblePlanSchema,
            quantity: type('number.integer').describe(
              'Number of units of the product on the given plan.',
            ),
          }).describe(
            'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
          ),
        ).array(),
      ).and(type('unknown[] >= 1')),
      'keepTrial?': type('boolean').describe(
        "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
      ),
      'preview?': type('boolean').describe(
        'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
      ),
      prorated: type('boolean').describe(
        'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
      ),
      renewalPolicy: type("'reset' | 'retain'").describe(
        'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsIdInterimInvoice = os
  .route({
    method: 'POST',
    path: '/subscriptions/{id}/interim-invoice',
    tags: ['Orders'],
    summary: 'Issue an interim invoice for a subscription order',
    description:
      "Issue an interim invoice for a subscription, typically used in conjunction. with plan changes and pro rata adjustments.\nThis process creates an invoice, adds the subscription's line items to the invoice, and issues the invoice, and applies\npayment to it if a transaction id is supplied.\n",
    successStatus: 201,
    successDescription: 'Invoice was created.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'transactionId?': ResourceIdSchema.describe(
        'If present, applies a payment to the invoice created.  If the payment is for the invoice total, it would be marked as paid.',
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsIdTimeline = os
  .route({
    method: 'GET',
    path: '/subscriptions/{id}/timeline',
    tags: ['Orders'],
    summary: 'Retrieve a list of order timeline messages',
    description: 'Retrieve a list of order timeline messages.\n',
    successDescription: 'A list of order timeline messages was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'q?': type('string'),
    }),
  )
  .output(type(OrderTimelineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsIdTimeline = os
  .route({
    method: 'POST',
    path: '/subscriptions/{id}/timeline',
    tags: ['Orders'],
    summary: 'Create an order Timeline comment',
    description: 'Create an order Timeline comment.\n',
    successStatus: 201,
    successDescription: 'Order Timeline comment was created.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_links?': type(type(SelfLinkSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'extraData?': TimelineExtraDataSchema,
      'message?': type('string').describe('The message that describes the message details.'),
      'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
      'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
        'Shows who or what triggered the Timeline message.',
      ),
      'type?': type
        .enumerated(
          'timeline-comment-created',
          'order-renewed',
          'order-activated',
          'order-completed',
          'order-reactivated',
          'order-canceled',
          'order-upgraded',
          'order-downgraded',
          'order-billing-address-changed',
          'order-delivery-address-changed',
          'order-renewal-time-changed',
          'order-churned',
          'order-custom-fields-changed',
          'order-items-changed',
          'order-billing-anchor-changed',
          'order-recurring-interval-changed',
          'order-risk-metadata-changed',
          'order-paid-early',
          'order-quantity-changed',
          'email-message-sent',
          'coupon-applied',
          'invoice-created',
          'invoice-issued',
          'invoice-abandoned',
          'invoice-voided',
          'invoice-past-due',
          'invoice-paid',
          'invoice-partially-paid',
          'invoice-disputed',
          'invoice-refunded',
          'invoice-partially-refunded',
          'invoice-renewal-payment-declined',
        )
        .describe('Timeline message type.'),
    }),
  )
  .output(OrderTimelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsIdTimelineMessageId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{id}/timeline/{messageId}',
    tags: ['Orders'],
    summary: 'Retrieve an Order Timeline message',
    description: 'Retrieve a order message with specified identifier string.\n',
    successDescription: 'Order message was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: type('string'),
    }),
  )
  .output(OrderTimelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsIdTimelineMessageId = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{id}/timeline/{messageId}',
    tags: ['Orders'],
    summary: 'Delete an Order Timeline message',
    description: 'Delete an Order Timeline message with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'Order Timeline message was deleted.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsIdUpcomingInvoices = os
  .route({
    method: 'GET',
    path: '/subscriptions/{id}/upcoming-invoices',
    tags: ['Orders'],
    summary: "Retrieve subscription order's upcoming invoice",
    description:
      'Retrieve an upcoming invoice from the specified subscription order.\nThe endpoint is temporary before upcoming invoices get a complete integration.\n',
    successDescription: 'Upcoming invoices are retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'expand?': type('string'),
    }),
  )
  .output(type(InvoiceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsIdUpcomingInvoicesInvoiceIdIssue = os
  .route({
    method: 'POST',
    path: '/subscriptions/{id}/upcoming-invoices/{invoiceId}/issue',
    tags: ['Orders'],
    summary: 'Issue an upcoming invoice for early pay',
    description: 'Issue an upcoming invoice with specified identifier string for early pay.\n',
    successStatus: 201,
    successDescription: 'Upcoming Invoice was issued successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      invoiceId: type('string'),
      'dueTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Invoice due time. Will be set same as `issuedTime` if `null` or omitted.'),
      'issuedTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Invoice issued time. Will be issued immediately if `null` or omitted.'),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
