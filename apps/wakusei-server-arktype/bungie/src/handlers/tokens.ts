import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Response?': 'boolean',
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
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
    type({
      'Response?': 'boolean',
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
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
    type({
      partnerApplicationId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      targetBnetMembershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'Response?': 'boolean',
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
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
    type({
      partnerApplicationId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      targetBnetMembershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'Response?': type(TokensPartnerOfferSkuHistoryResponseSchema).array(),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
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
    type({
      partnerApplicationId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      targetBnetMembershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'Response?': TokensPartnerRewardHistoryResponseSchema,
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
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
  .input(
    type({
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(
    type({
      'Response?': type({ '[string]': TokensBungieRewardDisplaySchema }),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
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
    type({
      membershipId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      membershipType: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
        ),
    }),
  )
  .output(
    type({
      'Response?': type({ '[string]': TokensBungieRewardDisplaySchema }),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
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
    type({
      'Response?': type({ '[string]': TokensBungieRewardDisplaySchema }),
      'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'ErrorStatus?': 'string',
      'Message?': 'string',
      'MessageData?': type({ '[string]': 'string' }),
      'DetailedErrorTrace?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
