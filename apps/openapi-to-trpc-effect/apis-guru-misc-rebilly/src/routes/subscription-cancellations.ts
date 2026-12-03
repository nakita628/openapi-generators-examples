import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SubscriptionCancellationSchema,
  UpcomingInvoiceItemCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionCancellationsRouter = t.router({
  getSubscriptionCancellations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubscriptionCancellationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionCancellations: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionCancellationSchema))
    .output(Schema.toStandardSchemaV1(SubscriptionCancellationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionCancellationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionCancellationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscriptionCancellationsId: t.procedure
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
          appliedInvoiceId: Schema.optionalKey(
            ResourceIdSchema.annotate({
              description:
                'The identifier of the invoice where the cancellation fees or credits are applied.',
              readOnly: true,
            }),
          ),
          canceledBy: Schema.Literals(['merchant', 'customer'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('customer')))
            .annotate({ description: 'Who did the cancellation.' }),
          canceledTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
              readOnly: true,
            }),
          ),
          churnTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The time when the subscription will be deactivated.' }),
          createdTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({
              description: 'The time of resource creation (when it is posted).',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Cancel reason description in free form.' }),
          ),
          lineItemSubtotal: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "Subtotal of the line items which will be added after the subscription's cancellation.",
              jsonSchemaExamples: [49.95],
              readOnly: true,
            }),
          ),
          lineItems: Schema.optionalKey(
            UpcomingInvoiceItemCollectionSchema.annotate({
              description:
                'Items to be added to the new invoice. Proration item is generated and added automatically.',
            }),
          ),
          prorated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
            },
          ),
          proratedInvoiceId: Schema.optionalKey(
            ResourceIdSchema.annotate({
              description:
                'Identifier of the invoice on which the cancellation proration is calculated.',
              readOnly: true,
            }),
          ),
          reason: Schema.Literals([
            'did-not-use',
            'did-not-want',
            'missing-features',
            'bugs-or-problems',
            'do-not-remember',
            'risk-warning',
            'contract-expired',
            'too-expensive',
            'other',
            'billing-failure',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('other')))
            .annotate({ description: 'Cancellation reason.' }),
          status: Schema.Literals(['draft', 'confirmed', 'completed', 'revoked'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('confirmed')))
            .annotate({
              description:
                '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
            }),
          subscriptionId: ResourceIdSchema.annotate({
            description: 'Identifier of the canceled subscription order.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionCancellationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscriptionCancellationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
