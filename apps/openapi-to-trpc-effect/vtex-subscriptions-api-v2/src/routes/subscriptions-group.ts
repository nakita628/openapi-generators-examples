import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdditionalComponentSchema,
  Item1Schema,
  MetadatumSchema,
  PlanSchema,
  PurchaseSettingsSchema,
  ShippingAddressSchema,
  SkuSchema,
} from '../components'

const t = initTRPC.create()

export const subscriptionsGroupRouter = t.router({
  getSubscriptionsGroup: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsGroupList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsGroupNextPurchaseDateStr: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dateStr: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupSimulateGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsGroupGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          isSkipped: Schema.Boolean,
          item: Schema.Array(Item1Schema).annotate({ description: '' }),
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
  postSubscriptionsGroupGroupIdAdditem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          endpoint: Schema.String,
          priceAtSubscriptionDate: Schema.Number.check(Schema.isInt32()),
          quantity: Schema.Number.check(Schema.isInt32()),
          sellingPrice: Schema.Number.check(Schema.isInt32()),
          sku: SkuSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: [''] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsGroupGroupIdAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          additionalComponents: Schema.Array(AdditionalComponentSchema).annotate({
            description: '',
          }),
          addressId: Schema.String,
          addressName: Schema.String,
          addressType: Schema.String,
          city: Schema.String,
          complement: Schema.String,
          country: Schema.String,
          formattedAddress: Schema.String,
          geoCoordinate: Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
            description: '',
          }),
          neighborhood: Schema.String,
          number: Schema.String,
          postalCode: Schema.String,
          receiverName: Schema.String,
          reference: Schema.String,
          state: Schema.String,
          street: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsGroupGroupIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdConversationMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdFrequencyOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdPaymentSystems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdWillCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsGroupGroupidInstancesInstanceIdRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupid: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          instanceId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
