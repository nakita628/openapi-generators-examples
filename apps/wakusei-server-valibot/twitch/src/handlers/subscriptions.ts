import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CheckUserSubscriptionResponseSchema,
  GetBroadcasterSubscriptionsResponseSchema,
} from '../components'

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['Subscriptions'],
    summary: 'Gets a list of users that subscribe to the specified broadcaster.',
    description:
      'Gets a list of users that subscribe to the specified broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:subscriptions** scope.\n\nA Twitch extensions may use an app access token if the broadcaster has granted the **channel:read:subscriptions** scope from within the Twitch Extensions manager.',
    successDescription: 'Successfully retrieved the broadcaster’s list of subscribers.',
  })
  .input(
    v.object({
      broadcaster_id: v.string(),
      user_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      first: v.optional(v.string()),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(GetBroadcasterSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsUser = os
  .route({
    method: 'GET',
    path: '/subscriptions/user',
    tags: ['Subscriptions'],
    summary: 'Checks whether the user subscribes to the broadcaster’s channel.',
    description:
      'Checks whether the user subscribes to the broadcaster’s channel.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:subscriptions** scope.',
    successDescription: 'The user subscribes to the broadcaster.',
  })
  .input(v.object({ broadcaster_id: v.string(), user_id: v.string() }))
  .output(CheckUserSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
