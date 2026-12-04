import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ customerId: z.string().meta({ examples: ['user@vtex.com.br'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsList: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        subscriptionId: z.string().meta({ examples: ['1'] }),
        isSkipped: z.boolean(),
        item: ItemSchema,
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
  postSubscriptionsSubscriptionIdAddresses: t.procedure
    .input(
      z.object({
        subscriptionId: z.string().meta({ examples: ['1'] }),
        body: z.array(InsertAddressesforSubscriptionRequestSchema).meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscriptionsSubscriptionIdCancel: t.procedure
    .input(z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionsSubscriptionIdFrequencyOptions: t.procedure
    .input(z.object({ subscriptionId: z.string().meta({ examples: ['1'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
