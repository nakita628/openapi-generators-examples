import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        q: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(z.array(SubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdChangeItems: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdInterimInvoice: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdTimeline: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(z.array(OrderTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdTimeline: t.procedure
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
          .meta({
            description: 'Shows who or what triggered the Timeline message.',
            readOnly: true,
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdTimelineMessageId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsIdTimelineMessageId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        messageId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdUpcomingInvoices: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdUpcomingInvoicesInvoiceIdIssue: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
