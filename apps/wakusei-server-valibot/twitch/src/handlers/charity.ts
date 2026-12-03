import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetCharityCampaignDonationsResponseSchema,
  GetCharityCampaignResponseSchema,
} from '../components'

export const getCharityCampaigns = os
  .route({
    method: 'GET',
    path: '/charity/campaigns',
    tags: ['Charity'],
    summary: 'Gets information about the broadcaster’s active charity campaign.',
    description:
      'Gets information about the charity campaign that a broadcaster is running. For example, the campaign’s fundraising goal and the current amount of donations.\n\nTo receive events when progress is made towards the campaign’s goal or the broadcaster changes the fundraising goal, subscribe to the [channel.charity\\_campaign.progress](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelcharity%5Fcampaignprogress) subscription type.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:charity** scope.',
    successDescription:
      'Successfully retrieved information about the broadcaster’s active charity campaign.',
  })
  .input(v.object({ broadcaster_id: v.string() }))
  .output(GetCharityCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharityDonations = os
  .route({
    method: 'GET',
    path: '/charity/donations',
    tags: ['Charity'],
    summary:
      'Gets the list of donations that users have made to the broadcaster’s active charity campaign.',
    description:
      'Gets the list of donations that users have made to the broadcaster’s active charity campaign.\n\nTo receive events as donations occur, subscribe to the [channel.charity\\_campaign.donate](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelcharity%5Fcampaigndonate) subscription type.\n\n__Authorization:__\n\nRequires a user access token that includes the **channel:read:charity** scope.',
    successDescription:
      'Successfully retrieved the list of donations that users contributed to the broadcaster’s charity campaign.',
  })
  .input(
    v.object({
      broadcaster_id: v.string(),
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
      after: v.optional(v.string()),
    }),
  )
  .output(GetCharityCampaignDonationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
