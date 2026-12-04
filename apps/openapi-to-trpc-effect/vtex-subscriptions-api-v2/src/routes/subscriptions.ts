import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InsertAddressesforSubscriptionRequestSchema,
  ItemSchema,
  MetadatumSchema,
  PlanSchema,
  PurchaseSettingsSchema,
  ShippingAddressSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsRouter = t.router({
  getSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          isSkipped: Schema.Boolean,
          item: ItemSchema,
          metadata: Schema.Array(MetadatumSchema).annotate({ description: '' }),
          plan: PlanSchema,
          purchaseSettings: PurchaseSettingsSchema,
          shippingAddress: ShippingAddressSchema,
          status: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsSubscriptionIdAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          body: Schema.Array(InsertAddressesforSubscriptionRequestSchema).annotate({
            description: '',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdFrequencyOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
