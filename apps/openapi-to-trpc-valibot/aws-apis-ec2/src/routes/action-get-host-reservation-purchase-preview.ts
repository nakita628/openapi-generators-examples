import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DedicatedHostIdSchema } from '../components'

const t = initTRPC.create()

export const ActionGetHostReservationPurchasePreviewRouter = t.router({
  getActionGetHostReservationPurchasePreview: t.procedure
    .input(
      v.object({
        HostIdSet: v.array(v.intersect([DedicatedHostIdSchema, v.any()])),
        OfferingId: v.string(),
        Action: v.literal('GetHostReservationPurchasePreview'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetHostReservationPurchasePreview: t.procedure
    .input(
      v.object({
        Action: v.literal('GetHostReservationPurchasePreview'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
