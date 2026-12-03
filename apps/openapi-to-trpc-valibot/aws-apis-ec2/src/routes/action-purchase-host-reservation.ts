import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DedicatedHostIdSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseHostReservationRouter = t.router({
  getActionPurchaseHostReservation: t.procedure
    .input(
      v.object({
        ClientToken: v.optional(v.string()),
        CurrencyCode: v.optional(v.literal('USD')),
        HostIdSet: v.array(v.intersect([DedicatedHostIdSchema, v.any()])),
        LimitPrice: v.optional(v.string()),
        OfferingId: v.string(),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('PurchaseHostReservation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseHostReservation: t.procedure
    .input(
      v.object({ Action: v.literal('PurchaseHostReservation'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
