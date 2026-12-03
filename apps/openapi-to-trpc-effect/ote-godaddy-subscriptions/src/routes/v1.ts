import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ProductGroupSchema, SubscriptionListSchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Subscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productGroupKeys: Schema.optionalKey(Schema.Array(Schema.String)),
          includes: Schema.optionalKey(
            Schema.Union([Schema.Literal('addons'), Schema.Literal('relations')]),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          sort: Schema.Literals(['expiresAt', '-expiresAt']).pipe(
            Schema.withDecodingDefault(Effect.succeed('-expiresAt')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsProductGroups: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProductGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          paymentProfileId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Unique identifier of the payment profile you want to be used for automatic renewal',
            }),
          ),
          renewAuto: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not you want the Subscription renew automatically',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
