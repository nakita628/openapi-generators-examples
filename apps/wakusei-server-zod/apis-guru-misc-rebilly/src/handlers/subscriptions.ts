import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      filter: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(SubscriptionSchema))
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
    z.object({
      expand: z.string().exactOptional(),
      orderType: z
        .enum(['subscription-order', 'one-time-order'])
        .meta({
          description: 'Specifies the type of order, a subscription or a one-time purchase.\n',
        })
        .exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      expand: z.string().exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      expand: z.string().exactOptional(),
      orderType: z
        .enum(['subscription-order', 'one-time-order'])
        .meta({
          description: 'Specifies the type of order, a subscription or a one-time purchase.\n',
        })
        .exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      effectiveTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
        })
        .exactOptional(),
      items: z
        .array(
          z
            .object({
              plan: FlexiblePlanSchema,
              quantity: z
                .int()
                .meta({ description: 'Number of units of the product on the given plan.' }),
            })
            .meta({
              description:
                'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
            }),
        )
        .min(1),
      keepTrial: z
        .boolean()
        .default(false)
        .meta({
          description:
            "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
        })
        .exactOptional(),
      preview: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
        })
        .exactOptional(),
      prorated: z
        .boolean()
        .meta({
          description:
            'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
        }),
      renewalPolicy: z
        .enum(['reset', 'retain'])
        .meta({
          description:
            'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
        }),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      transactionId: ResourceIdSchema.meta({
        description:
          'If present, applies a payment to the invoice created.  If the payment is for the invoice total, it would be marked as paid.',
      }).exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
    }),
  )
  .output(z.array(OrderTimelineSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _links: z
        .array(SelfLinkSchema)
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      extraData: TimelineExtraDataSchema.exactOptional(),
      message: z
        .string()
        .meta({ description: 'The message that describes the message details.' })
        .exactOptional(),
      occurredTime: ServerTimestampSchema.meta({
        description: 'Timeline message time.',
        readOnly: true,
      }).exactOptional(),
      triggeredBy: z
        .enum(['rebilly', 'app', 'direct-api'])
        .meta({ description: 'Shows who or what triggered the Timeline message.', readOnly: true })
        .exactOptional(),
      type: z
        .enum([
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
        ])
        .meta({ description: 'Timeline message type.', readOnly: true })
        .exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      messageId: z.string(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      messageId: z.string(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(InvoiceSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      invoiceId: z.string(),
      dueTime: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
        })
        .exactOptional(),
      issuedTime: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'Invoice issued time. Will be issued immediately if `null` or omitted.',
        })
        .exactOptional(),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
