import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const TokensRouter = t.router({
  postTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipId: t.procedure
    .input(
      z.object({
        partnerApplicationId: z.int32(),
        targetBnetMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensPartnerClaimOffer: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTokensPartnerForceDropsRepair: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipId: t.procedure
    .input(
      z.object({
        partnerApplicationId: z.int32(),
        targetBnetMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationId: t.procedure
    .input(
      z.object({
        partnerApplicationId: z.int32(),
        targetBnetMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensRewardsBungieRewards: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipType: t.procedure
    .input(
      z.object({
        membershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        membershipType: z.int32(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensRewardsGetRewardsForUserMembershipId: t.procedure
    .input(
      z.object({
        membershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
