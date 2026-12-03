import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CouponRestrictionSchema,
  CouponSchema,
  DiscountSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
} from '../components'

const t = initTRPC.create()

export const couponsRouter = t.router({
  getCoupons: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(CouponSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoupons: t.procedure
    .input(CouponSchema)
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCouponsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(CouponSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCouponsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        _links: z
          .array(SelfLinkSchema)
          .min(1)
          .meta({ description: 'The links related to resource.', readOnly: true })
          .exactOptional(),
        createdTime: ServerTimestampSchema.meta({
          description: 'Coupon created time.',
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
          })
          .exactOptional(),
        discount: DiscountSchema,
        expiredTime: z.iso
          .datetime({ offset: true })
          .meta({ description: "Coupon's expire time (end time)." })
          .exactOptional(),
        issuedTime: z.iso
          .datetime({ offset: true })
          .meta({ description: "Coupon's issued time (start time)." }),
        redemptionsCount: z
          .int()
          .min(0)
          .meta({ description: "Coupon's redemptions count.", readOnly: true })
          .exactOptional(),
        restrictions: z
          .array(CouponRestrictionSchema)
          .meta({ description: 'Coupon restrictions.' })
          .exactOptional(),
        status: z
          .enum(['draft', 'issued', 'expired'])
          .meta({ description: 'If coupon enabled.', readOnly: true })
          .exactOptional(),
        updatedTime: ServerTimestampSchema.meta({
          description: 'Coupon updated time.',
        }).exactOptional(),
      }),
    )
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponsIdExpiration: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        expiredTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
          }),
      }),
    )
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
