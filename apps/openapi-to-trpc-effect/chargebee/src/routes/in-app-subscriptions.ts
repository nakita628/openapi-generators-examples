import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InAppSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const inAppSubscriptionsRouter = t.router({
  postInAppSubscriptionsInAppSubscriptionAppIdRetrieve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'in-app-subscription-app-id': Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          in_app_subscriptions: Schema.Array(
            InAppSubscriptionSchema.annotate({
              description: 'Resource object representing in_app_subscription',
            }),
          ).annotate({
            description: 'Array of in_app_subscription object\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdImportReceipt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'in-app-subscription-app-id': Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          in_app_subscriptions: Schema.Array(
            InAppSubscriptionSchema.annotate({
              description: 'Resource object representing in_app_subscription',
            }),
          ).annotate({
            description: 'Array of in_app_subscription object\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdImportSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'in-app-subscription-app-id': Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          in_app_subscription: InAppSubscriptionSchema.annotate({
            description: 'Resource object representing in_app_subscription\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInAppSubscriptionsInAppSubscriptionAppIdProcessPurchaseCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'in-app-subscription-app-id': Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          in_app_subscription: InAppSubscriptionSchema.annotate({
            description: 'Resource object representing in_app_subscription\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
