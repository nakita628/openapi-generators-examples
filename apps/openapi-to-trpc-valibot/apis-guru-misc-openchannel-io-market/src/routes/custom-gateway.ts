import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const customGatewayRouter = t.router({
  postCustomGatewayPaymentOwnershipId: t.procedure
    .input(
      v.object({
        ownershipId: v.string(),
        amount: v.pipe(v.number(), v.integer()),
        date: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        feeAmount: v.optional(v.pipe(v.number(), v.integer())),
        marketplaceAmount: v.optional(v.pipe(v.number(), v.integer())),
        developerAmount: v.optional(v.pipe(v.number(), v.integer())),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomGatewayRefundOwnershipId: t.procedure
    .input(
      v.object({
        ownershipId: v.string(),
        amount: v.pipe(v.number(), v.integer()),
        date: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        feeAmount: v.optional(v.pipe(v.number(), v.integer())),
        marketplaceAmount: v.optional(v.pipe(v.number(), v.integer())),
        developerAmount: v.optional(v.pipe(v.number(), v.integer())),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
