import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetBitsLeaderboardResponseSchema,
  GetCheermotesResponseSchema,
  GetCustomPowerUpResponseSchema,
  GetExtensionBitsProductsResponseSchema,
  UpdateExtensionBitsProductBodySchema,
  UpdateExtensionBitsProductResponseSchema,
} from '../components'

export const getBitsLeaderboard = os
  .route({
    method: 'GET',
    path: '/bits/leaderboard',
    tags: ['Bits'],
    summary: 'Gets the Bits leaderboard for the authenticated broadcaster.',
    description:
      'Gets the Bits leaderboard for the authenticated broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **bits:read** scope.',
    successDescription: 'Successfully retrieved the broadcaster’s Bits leaderboard.',
  })
  .input(
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      period: z.enum(['day', 'week', 'month', 'year', 'all']).exactOptional(),
      started_at: z.iso.datetime({ offset: true }).exactOptional(),
      user_id: z.string().exactOptional(),
    }),
  )
  .output(GetBitsLeaderboardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBitsCheermotes = os
  .route({
    method: 'GET',
    path: '/bits/cheermotes',
    tags: ['Bits'],
    summary: 'Gets a list of Cheermotes that users can use to cheer Bits.',
    description:
      'Gets a list of Cheermotes that users can use to cheer Bits in any Bits-enabled channel’s chat room. Cheermotes are animated emotes that viewers can assign Bits to.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the Cheermotes.',
  })
  .input(z.object({ broadcaster_id: z.string().exactOptional() }))
  .output(GetCheermotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBitsCustomPowerUps = os
  .route({
    method: 'GET',
    path: '/bits/custom_power_ups',
    tags: ['Bits'],
    summary: 'NEW Gets a list of custom Power-ups that the specified broadcaster created.',
    description:
      'NEW Gets a list of custom Power-ups that the specified broadcaster created.\n\n**NOTE**: A channel may offer a maximum of 50 custom Power-ups, which includes both enabled and disabled Power-ups.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **bits:read** scope.',
    successDescription: 'Successfully retrieved the broadcaster’s list of custom Power-ups.',
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(GetCustomPowerUpResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBitsExtensions = os
  .route({
    method: 'GET',
    path: '/bits/extensions',
    tags: ['Extensions'],
    summary: 'Gets the list of Bits products that belongs to the extension.',
    description:
      'Gets the list of Bits products that belongs to the extension. The client ID in the app access token identifies the extension.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The client ID in the app access token must be the extension’s client ID.',
    successDescription: 'Successfully retrieved the list of products.',
  })
  .input(z.object({ should_include_all: z.stringbool().exactOptional() }))
  .output(GetExtensionBitsProductsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBitsExtensions = os
  .route({
    method: 'PUT',
    path: '/bits/extensions',
    tags: ['Extensions'],
    summary: 'Adds or updates a Bits product that the extension created.',
    description:
      'Adds or updates a Bits product that the extension created. If the SKU doesn’t exist, the product is added. You may update all fields except the `sku` field.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The client ID in the app access token must match the extension’s client ID.',
    successDescription: 'Successfully created the product.',
  })
  .input(UpdateExtensionBitsProductBodySchema)
  .output(UpdateExtensionBitsProductResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
