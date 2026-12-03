import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          q: v.string(),
          expand: v.string(),
        }),
      ),
    )
    .output(v.array(SubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          expand: v.string(),
          orderType: v.pipe(
            v.picklist(['subscription-order', 'one-time-order']),
            v.description('Specifies the type of order, a subscription or a one-time purchase.\n'),
          ),
        }),
      ),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdChangeItems: t.procedure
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
        keepTrial: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
          ),
        ),
        preview: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdInterimInvoice: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdTimeline: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        filter: v.optional(v.string()),
        sort: v.optional(v.array(v.string())),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(OrderTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdTimeline: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdTimelineMessageId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .output(OrderTimelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsIdTimelineMessageId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdUpcomingInvoices: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdUpcomingInvoicesInvoiceIdIssue: t.procedure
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
            v.description(
              'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
