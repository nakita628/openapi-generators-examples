import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DedicatedHostIdSchema } from '../components'

const t = initTRPC.create()

export const ActionGetHostReservationPurchasePreviewRouter = t.router({
  getActionGetHostReservationPurchasePreview: t.procedure
    .input(
      z.object({
        HostIdSet: z.array(z.intersection(DedicatedHostIdSchema, z.any())),
        OfferingId: z.string(),
        Action: z.literal('GetHostReservationPurchasePreview'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetHostReservationPurchasePreview: t.procedure
    .input(
      z.object({
        Action: z.literal('GetHostReservationPurchasePreview'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
