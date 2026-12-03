import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CouponCodeSchema } from '../components'

const t = initTRPC.create()

export const couponCodesRouter = t.router({
  getCouponCodes: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        code: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['OFF2009'], deprecated: false })
          .exactOptional(),
        coupon_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['OFF20'], deprecated: false })
          .exactOptional(),
        coupon_set_name: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['OFF20'], deprecated: false })
          .exactOptional(),
        status: z
          .object({
            is: z
              .enum(['not_redeemed', 'redeemed', 'archived'])
              .meta({
                description:
                  '* `not_redeemed` - Can be applied to a subscription.\n* `redeemed` - Cannot be applied to a subscription as the coupon code has been already used.\n* `archived` - Cannot be applied to a subscription as it has been made inactive.',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['not_redeemed', 'redeemed', 'archived'])
              .meta({
                description:
                  '* `not_redeemed` - Can be applied to a subscription.\n* `redeemed` - Cannot be applied to a subscription as the coupon code has been already used.\n* `archived` - Cannot be applied to a subscription as it has been made inactive.',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['not_redeemed', 'redeemed', 'archived'])
              .meta({
                description:
                  '* `not_redeemed` - Can be applied to a subscription.\n* `redeemed` - Cannot be applied to a subscription as the coupon code has been already used.\n* `archived` - Cannot be applied to a subscription as it has been made inactive.',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['not_redeemed', 'redeemed', 'archived'])
              .meta({
                description:
                  '* `not_redeemed` - Can be applied to a subscription.\n* `redeemed` - Cannot be applied to a subscription as the coupon code has been already used.\n* `archived` - Cannot be applied to a subscription as it has been made inactive.',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['redeemed'], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  coupon_code: CouponCodeSchema.meta({
                    description: 'Resource object representing coupon_code',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCouponCodesCouponCodeCode: t.procedure
    .input(z.object({ 'coupon-code-code': z.string() }))
    .output(
      z
        .object({
          coupon_code: CouponCodeSchema.meta({
            description: 'Resource object representing coupon_code\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponCodesCouponCodeCodeArchive: t.procedure
    .input(z.object({ 'coupon-code-code': z.string() }))
    .output(
      z
        .object({
          coupon_code: CouponCodeSchema.meta({
            description: 'Resource object representing coupon_code\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
