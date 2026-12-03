import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DedicatedHostIdSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseHostReservationRouter = t.router({
  getActionPurchaseHostReservation: t.procedure
    .input(
      z.object({
        ClientToken: z.string().exactOptional(),
        CurrencyCode: z.literal('USD').exactOptional(),
        HostIdSet: z.array(z.intersection(DedicatedHostIdSchema, z.any())),
        LimitPrice: z.string().exactOptional(),
        OfferingId: z.string(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('PurchaseHostReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseHostReservation: t.procedure
    .input(
      z.object({ Action: z.literal('PurchaseHostReservation'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
