import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      broadcaster_id: z.string(),
      user_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      first: z.string().exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
  .input(z.object({ broadcaster_id: z.string(), user_id: z.string() }))
  .output(CheckUserSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
