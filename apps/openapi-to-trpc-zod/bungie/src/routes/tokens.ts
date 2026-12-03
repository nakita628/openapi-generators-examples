import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TokensBungieRewardDisplaySchema,
  TokensPartnerOfferClaimRequestSchema,
  TokensPartnerOfferSkuHistoryResponseSchema,
  TokensPartnerRewardHistoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const TokensRouter = t.router({
  postTokensPartnerForceDropsRepair: t.procedure
    .output(
      z.object({
        Response: z.boolean().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensPartnerClaimOffer: t.procedure
    .input(TokensPartnerOfferClaimRequestSchema)
    .output(
      z.object({
        Response: z.boolean().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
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
    .output(
      z.object({
        Response: z.boolean().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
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
    .output(
      z.object({
        Response: z.array(TokensPartnerOfferSkuHistoryResponseSchema).exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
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
    .output(
      z.object({
        Response: TokensPartnerRewardHistoryResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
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
    .output(
      z.object({
        Response: z.record(z.string(), TokensBungieRewardDisplaySchema).exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipType: t.procedure
    .input(
      z.object({
        membershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    )
    .output(
      z.object({
        Response: z.record(z.string(), TokensBungieRewardDisplaySchema).exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensRewardsBungieRewards: t.procedure
    .output(
      z.object({
        Response: z.record(z.string(), TokensBungieRewardDisplaySchema).exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
