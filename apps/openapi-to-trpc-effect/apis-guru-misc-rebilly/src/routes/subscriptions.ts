import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          q: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubscriptionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          orderType: Schema.optionalKey(
            Schema.Literals(['subscription-order', 'one-time-order']).annotate({
              description: 'Specifies the type of order, a subscription or a one-time purchase.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          expand: Schema.optionalKey(Schema.String),
          orderType: Schema.optionalKey(
            Schema.Literals(['subscription-order', 'one-time-order']).annotate({
              description: 'Specifies the type of order, a subscription or a one-time purchase.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdChangeItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          effectiveTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              plan: FlexiblePlanSchema,
              quantity: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of units of the product on the given plan.',
              }),
            }).annotate({
              description:
                'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
            }),
          ).check(Schema.isMinLength(1)),
          keepTrial: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
          }),
          preview: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
          }),
          prorated: Schema.Boolean.annotate({
            description:
              'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
          }),
          renewalPolicy: Schema.Literals(['reset', 'retain']).annotate({
            description:
              'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdInterimInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          transactionId: Schema.optionalKey(
            ResourceIdSchema.annotate({
              description:
                'If present, applies a payment to the invoice created.  If the payment is for the invoice total, it would be marked as paid.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdTimeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrderTimelineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdTimeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          _links: Schema.optionalKey(
            Schema.Array(SelfLinkSchema)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'The links related to resource.', readOnly: true }),
          ),
          extraData: Schema.optionalKey(TimelineExtraDataSchema),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The message that describes the message details.',
            }),
          ),
          occurredTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({
              description: 'Timeline message time.',
              readOnly: true,
            }),
          ),
          triggeredBy: Schema.optionalKey(
            Schema.Literals(['rebilly', 'app', 'direct-api']).annotate({
              description: 'Shows who or what triggered the Timeline message.',
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Timeline message type.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderTimelineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdTimelineMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          messageId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionsIdTimelineMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          messageId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsIdUpcomingInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsIdUpcomingInvoicesInvoiceIdIssue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          invoiceId: Schema.String,
          dueTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
            }),
          ),
          issuedTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Invoice issued time. Will be issued immediately if `null` or omitted.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
