import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      filter: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      q: v.optional(v.string()),
      expand: v.optional(v.string()),
    }),
  )
  .output(v.array(SubscriptionSchema))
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
    v.object({
      expand: v.optional(v.string()),
      orderType: v.optional(
        v.pipe(
          v.picklist(['subscription-order', 'one-time-order']),
          v.description('Specifies the type of order, a subscription or a one-time purchase.\n'),
        ),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      expand: v.optional(v.string()),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      expand: v.optional(v.string()),
      orderType: v.optional(
        v.pipe(
          v.picklist(['subscription-order', 'one-time-order']),
          v.description('Specifies the type of order, a subscription or a one-time purchase.\n'),
        ),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      effectiveTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
          ),
        ),
      ),
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              plan: FlexiblePlanSchema,
              quantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of units of the product on the given plan.'),
              ),
            }),
            v.description(
              'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
            ),
          ),
        ),
        v.minLength(1),
      ),
      keepTrial: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
          ),
        ),
      ),
      preview: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
          ),
        ),
      ),
      prorated: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
        ),
      ),
      renewalPolicy: v.pipe(
        v.picklist(['reset', 'retain']),
        v.description(
          'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
        ),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      transactionId: v.optional(
        v.pipe(
          ResourceIdSchema,
          v.description(
            'If present, applies a payment to the invoice created.  If the payment is for the invoice total, it would be marked as paid.',
          ),
        ),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      q: v.optional(v.string()),
    }),
  )
  .output(v.array(OrderTimelineSchema))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      extraData: v.optional(TimelineExtraDataSchema),
      message: v.optional(
        v.pipe(v.string(), v.description('The message that describes the message details.')),
      ),
      occurredTime: v.optional(
        v.pipe(
          ServerTimestampSchema,
          v.description('Timeline message time.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      triggeredBy: v.optional(
        v.pipe(
          v.picklist(['rebilly', 'app', 'direct-api']),
          v.description('Shows who or what triggered the Timeline message.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('Timeline message type.'),
          v.metadata({ readOnly: true }),
        ),
      ),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      messageId: v.string(),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      messageId: v.string(),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      expand: v.optional(v.string()),
    }),
  )
  .output(v.array(InvoiceSchema))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      invoiceId: v.string(),
      dueTime: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Invoice due time. Will be set same as `issuedTime` if `null` or omitted.'),
        ),
      ),
      issuedTime: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Invoice issued time. Will be issued immediately if `null` or omitted.'),
        ),
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
