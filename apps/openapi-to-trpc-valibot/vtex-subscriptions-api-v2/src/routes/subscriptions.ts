import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({ customerId: v.pipe(v.string(), v.metadata({ examples: ['user@vtex.com.br'] })) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        isSkipped: v.boolean(),
        item: ItemSchema,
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
  postSubscriptionsSubscriptionIdAddresses: t.procedure
    .input(
      v.object({
        subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        body: v.pipe(v.array(InsertAddressesforSubscriptionRequestSchema), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionIdCancel: t.procedure
    .input(v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdFrequencyOptions: t.procedure
    .input(v.object({ subscriptionId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
