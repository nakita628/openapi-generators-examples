import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetCreatorGoalsResponseSchema } from '../components'

export const getGoals = os
  .route({
    method: 'GET',
    path: '/goals',
    tags: ['Goals'],
    summary: 'Gets the broadcaster’s list of active goals.',
    description:
      'Gets the broadcaster’s list of active goals. Use this endpoint to get the current progress of each goal.\n\nInstead of polling for the progress of a goal, consider [subscribing](https://dev.twitch.tv/docs/eventsub/manage-subscriptions) to receive notifications when a goal makes progress using the [channel.goal.progress](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelgoalprogress) subscription type. [Read More](https://dev.twitch.tv/docs/api/goals#requesting-event-notifications)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:goals** scope.',
    successDescription: 'Successfully retrieved the broadcaster’s goals.',
  })
  .input(type({ broadcaster_id: type('string') }))
  .output(GetCreatorGoalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
