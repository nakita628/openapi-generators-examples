import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ dateStr: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupSimulateGroupId: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupId: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsGroupGroupId: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        isSkipped: v.boolean(),
        item: v.pipe(v.array(Item1Schema), v.description('')),
        metadata: v.pipe(v.array(MetadatumSchema), v.description('')),
        plan: PlanSchema,
        purchaseSettings: PurchaseSettingsSchema,
        shippingAddress: ShippingAddressSchema,
        status: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsGroupGroupIdAdditem: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        endpoint: v.string(),
        priceAtSubscriptionDate: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        sellingPrice: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        sku: SkuSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdAddresses: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: [''] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsGroupGroupIdAddresses: t.procedure
    .input(
      v.object({
        groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        additionalComponents: v.pipe(v.array(AdditionalComponentSchema), v.description('')),
        addressId: v.string(),
        addressName: v.string(),
        addressType: v.string(),
        city: v.string(),
        complement: v.string(),
        country: v.string(),
        formattedAddress: v.string(),
        geoCoordinate: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(''),
        ),
        neighborhood: v.string(),
        number: v.string(),
        postalCode: v.string(),
        receiverName: v.string(),
        reference: v.string(),
        state: v.string(),
        street: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsGroupGroupIdCancel: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdConfig: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdConversationMessage: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdFrequencyOptions: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdPaymentSystems: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsGroupGroupIdWillCreate: t.procedure
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscriptionsGroupGroupidInstancesInstanceIdRetry: t.procedure
    .input(
      v.object({
        groupid: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        instanceId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
