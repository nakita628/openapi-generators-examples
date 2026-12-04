import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ dateStr: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupSimulateGroupId: t.procedure
    .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupId: t.procedure
    .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsGroupGroupId: t.procedure
    .input(
      z.object({
        groupId: z.string().meta({ examples: ['1'] }),
        isSkipped: z.boolean(),
        item: z.array(Item1Schema).meta({ description: '' }),
        metadata: z.array(MetadatumSchema).meta({ description: '' }),
        plan: PlanSchema,
        purchaseSettings: PurchaseSettingsSchema,
        shippingAddress: ShippingAddressSchema,
        status: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsGroupGroupIdAdditem: t.procedure
    .input(
      z.object({
        groupId: z.string().meta({ examples: ['1'] }),
        endpoint: z.string(),
        priceAtSubscriptionDate: z.int32(),
        quantity: z.int32(),
        sellingPrice: z.int32(),
        sku: SkuSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdAddresses: t.procedure
    .input(z.object({ groupId: z.string().meta({ examples: [''] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsGroupGroupIdAddresses: t.procedure
    .input(
      z.object({
        groupId: z.string().meta({ examples: ['1'] }),
        additionalComponents: z.array(AdditionalComponentSchema).meta({ description: '' }),
        addressId: z.string(),
        addressName: z.string(),
        addressType: z.string(),
        city: z.string(),
        complement: z.string(),
        country: z.string(),
        formattedAddress: z.string(),
        geoCoordinate: z.array(z.int32()).meta({ description: '' }),
        neighborhood: z.string(),
        number: z.string(),
        postalCode: z.string(),
        receiverName: z.string(),
        reference: z.string(),
        state: z.string(),
        street: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsGroupGroupIdCancel: t.procedure
    .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdConfig: t.procedure
    .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdConversationMessage: t.procedure
    .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdFrequencyOptions: t.procedure
    .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdPaymentSystems: t.procedure
    .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdWillCreate: t.procedure
    .input(z.object({ groupId: z.string().meta({ examples: ['1'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsGroupGroupidInstancesInstanceIdRetry: t.procedure
    .input(z.object({ groupid: z.string().meta({ examples: ['1'] }), instanceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
