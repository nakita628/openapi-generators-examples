import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'period?': type("'day' | 'week' | 'month' | 'year' | 'all'"),
      'started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user_id?': type('string'),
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
  .input(type({ 'broadcaster_id?': type('string') }))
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
    type({
      broadcaster_id: type('string'),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(
    type({
      'should_include_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
