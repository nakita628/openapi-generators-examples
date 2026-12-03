import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CouponRedemptionSchema } from '../components'

const t = initTRPC.create()

export const couponsRedemptionsRouter = t.router({
  getCouponsRedemptions: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(CouponRedemptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponsRedemptions: t.procedure
    .input(CouponRedemptionSchema)
    .output(CouponRedemptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCouponsRedemptionsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(CouponRedemptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponsRedemptionsIdCancel: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
