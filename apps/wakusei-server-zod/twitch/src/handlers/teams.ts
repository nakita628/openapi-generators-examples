import { os } from '@orpc/server'
import * as z from 'zod'
import { GetChannelTeamsResponseSchema, GetTeamsResponseSchema } from '../components'

export const getTeamsChannel = os
  .route({
    method: 'GET',
    path: '/teams/channel',
    tags: ['Teams'],
    summary: 'Gets the list of Twitch teams that the broadcaster is a member of.',
    description:
      'Gets the list of Twitch teams that the broadcaster is a member of.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: 'Successfully retrieved the list of teams.',
  })
  .input(z.object({ broadcaster_id: z.string() }))
  .output(GetChannelTeamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['Teams'],
    summary: 'Gets information about the specified Twitch team.',
    description:
      'Gets information about the specified Twitch team. [Read More](https://help.twitch.tv/s/article/twitch-teams)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
    successDescription: "Successfully retrieved the team's information.",
  })
  .input(z.object({ name: z.string().exactOptional(), id: z.string().exactOptional() }))
  .output(GetTeamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
