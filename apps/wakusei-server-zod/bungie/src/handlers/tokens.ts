import { os } from '@orpc/server'
import * as z from 'zod'
import {
  TokensBungieRewardDisplaySchema,
  TokensPartnerOfferClaimRequestSchema,
  TokensPartnerOfferSkuHistoryResponseSchema,
  TokensPartnerRewardHistoryResponseSchema,
} from '../components'

export const postTokensPartnerForceDropsRepair = os
  .route({
    method: 'POST',
    path: '/Tokens/Partner/ForceDropsRepair/',
    tags: ['Tokens'],
    description:
      'Twitch Drops self-repair function - scans twitch for drops not marked as fulfilled and resyncs them.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTokensPartnerClaimOffer = os
  .route({
    method: 'POST',
    path: '/Tokens/Partner/ClaimOffer/',
    tags: ['Tokens'],
    description: 'Claim a partner offer as the authenticated user.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTokensPartnerApplyMissingOffersPartnerApplicationIdTargetBnetMembershipId = os
  .route({
    method: 'POST',
    path: '/Tokens/Partner/ApplyMissingOffers/{partnerApplicationId}/{targetBnetMembershipId}/',
    tags: ['Tokens'],
    description:
      'Apply a partner offer to the targeted user. This endpoint does not claim a new offer, but any already claimed offers will be applied to the game if not already.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    z.object({
      partnerApplicationId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      targetBnetMembershipId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensPartnerHistoryPartnerApplicationIdTargetBnetMembershipId = os
  .route({
    method: 'GET',
    path: '/Tokens/Partner/History/{partnerApplicationId}/{targetBnetMembershipId}/',
    tags: ['Tokens'],
    description:
      'Returns the partner sku and offer history of the targeted user. Elevated permissions are required to see users that are not yourself.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    z.object({
      partnerApplicationId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      targetBnetMembershipId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensPartnerHistoryTargetBnetMembershipIdApplicationPartnerApplicationId = os
  .route({
    method: 'GET',
    path: '/Tokens/Partner/History/{targetBnetMembershipId}/Application/{partnerApplicationId}/',
    tags: ['Tokens'],
    description:
      'Returns the partner rewards history of the targeted user, both partner offers and Twitch drops.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    z.object({
      partnerApplicationId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      targetBnetMembershipId: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensRewardsGetRewardsForUserMembershipId = os
  .route({
    method: 'GET',
    path: '/Tokens/Rewards/GetRewardsForUser/{membershipId}/',
    tags: ['Tokens'],
    description: 'Returns the bungie rewards for the targeted user.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(z.object({ membershipId: z.coerce.bigint().pipe(z.int64()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensRewardsGetRewardsForPlatformUserMembershipIdMembershipType = os
  .route({
    method: 'GET',
    path: '/Tokens/Rewards/GetRewardsForPlatformUser/{membershipId}/{membershipType}/',
    tags: ['Tokens'],
    description:
      'Returns the bungie rewards for the targeted user when a platform membership Id and Type are used.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    z.object({
      membershipId: z.coerce.bigint().pipe(z.int64()),
      membershipType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensRewardsBungieRewards = os
  .route({
    method: 'GET',
    path: '/Tokens/Rewards/BungieRewards/',
    tags: ['Tokens'],
    description: 'Returns a list of the current bungie rewards',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
