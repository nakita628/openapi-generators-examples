import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AppliedCouponInputSchema,
  AppliedCouponSchema,
  AppliedCouponsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const appliedCouponsRouter = t.router({
  getAppliedCoupons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'terminated']).annotate({ jsonSchemaExamples: ['active'] }),
          ),
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          'coupon_code[]': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppliedCouponsPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppliedCoupons: t.procedure
    .input(Schema.toStandardSchemaV1(AppliedCouponInputSchema))
    .output(Schema.toStandardSchemaV1(AppliedCouponSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
