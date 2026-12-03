import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetDropsEntitlementsResponseSchema,
  UpdateDropsEntitlementsBodySchema,
  UpdateDropsEntitlementsResponseSchema,
} from '../components'

export const getEntitlementsDrops = os
  .route({
    method: 'GET',
    path: '/entitlements/drops',
    tags: ['Entitlements'],
    summary:
      'Gets an organization’s list of entitlements that have been granted to a game, a user, or both.',
    description:
      'Gets an organization’s list of entitlements that have been granted to a game, a user, or both.\n\n**NOTE:** Entitlements returned in the response body data are not guaranteed to be sorted by any field returned by the API. To retrieve **CLAIMED** or **FULFILLED** entitlements, use the `fulfillment_status` query parameter to filter results. To retrieve entitlements for a specific game, use the `game_id` query parameter to filter results.\n\nThe following table identifies the request parameters that you may specify based on the type of access token used.\n\n| Access token type | Parameter | Description |\n| - | - | - |\n| App | None | If you don’t specify request parameters, the request returns all entitlements that your organization owns. |\n| App | user_id | The request returns all entitlements for any game that the organization granted to the specified user. |\n| App | user_id, game_id | The request returns all entitlements that the specified game granted to the specified user. |\n| App | game_id | The request returns all entitlements that the specified game granted to all entitled users. |\n| User | None | If you don’t specify request parameters, the request returns all entitlements for any game that the organization granted to the user identified in the access token. |\n| User | user_id | Invalid. |\n| User | user_id, game_id | Invalid. |\n| User | game_id | The request returns all entitlements that the specified game granted to the user identified in the access token. |\n\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens). The Client ID associated with the access token must be owned by a user who is a member of the [organization](https://dev.twitch.tv/docs/docs/companies/) that holds ownership of the game.',
    successDescription: 'Successfully retrieved the entitlements.',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      user_id: v.optional(v.string()),
      game_id: v.optional(v.string()),
      fulfillment_status: v.optional(v.picklist(['CLAIMED', 'FULFILLED'])),
      after: v.optional(v.string()),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(GetDropsEntitlementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEntitlementsDrops = os
  .route({
    method: 'PATCH',
    path: '/entitlements/drops',
    tags: ['Entitlements'],
    summary: 'Updates the Drop entitlement’s fulfillment status.',
    description:
      'Updates the Drop entitlement’s fulfillment status.\n\nThe following table identifies which entitlements are updated based on the type of access token used.\n\n| Access token type | Data that’s updated |\n| - | - |\n| App | Updates all entitlements with benefits owned by the organization in the access token. |\n| User | Updates all entitlements owned by the user in the access token and where the benefits are owned by the organization in the access token. |\n\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens). The Client ID associated with the access token must be owned by a user who is a member of the [organization](https://dev.twitch.tv/docs/docs/companies/) that holds ownership of the game.',
    successDescription:
      'Successfully requested the updates. Check the response to determine which updates succeeded.',
  })
  .input(UpdateDropsEntitlementsBodySchema)
  .output(UpdateDropsEntitlementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
