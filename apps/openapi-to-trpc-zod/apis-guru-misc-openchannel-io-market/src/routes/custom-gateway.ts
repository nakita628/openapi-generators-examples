import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const customGatewayRouter = t.router({
  postCustomGatewayPaymentOwnershipId: t.procedure
    .input(
      z.object({
        ownershipId: z.string(),
        amount: z.int(),
        date: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        feeAmount: z.int().exactOptional(),
        marketplaceAmount: z.int().exactOptional(),
        developerAmount: z.int().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomGatewayRefundOwnershipId: t.procedure
    .input(
      z.object({
        ownershipId: z.string(),
        amount: z.int(),
        date: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        feeAmount: z.int().exactOptional(),
        marketplaceAmount: z.int().exactOptional(),
        developerAmount: z.int().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
