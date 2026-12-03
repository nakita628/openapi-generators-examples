import { os } from '@orpc/server'
import * as z from 'zod'
import { OkSchema, TeamUpdatesOfTeamSchema, TeamUpdatesSchema } from '../components'

export const postTeamTeamIdJoin = os
  .route({
    method: 'POST',
    path: '/team/{teamId}/join',
    tags: ['Teams'],
    summary: 'Join a team',
    description:
      'Join a team.\nIf the team requires a password but the `password` field is incorrect,\nthen the call fails with `403 Forbidden`.\nSimilarly, if the team join policy requires a confirmation but the\n`message` parameter is not given, then the call fails with\n`403 Forbidden`.\n',
    successDescription: 'The request to join a team was successfully sent.',
  })
  .input(z.object({ teamId: z.string().meta({ examples: ['coders'] }) }))
  .output(OkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamTeamIdQuit = os
  .route({
    method: 'POST',
    path: '/team/{teamId}/quit',
    tags: ['Teams'],
    summary: 'Leave a team',
    description: 'Leave a team.\n- <https://lichess.org/team>\n',
    successDescription: 'The logged in user has successfully left the team.',
  })
  .input(z.object({ teamId: z.string().meta({ examples: ['coders'] }) }))
  .output(OkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamUpdates = os
  .route({
    method: 'GET',
    path: '/team/updates',
    tags: ['Teams'],
    summary: 'Get updates from your teams',
    description:
      'Paginator of the most recent updates posted by team leaders of teams you have joined.\n',
    successDescription: 'A paginated list of team updates',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(TeamUpdatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamUpdatesTeamId = os
  .route({
    method: 'GET',
    path: '/team/updates/{teamId}',
    tags: ['Teams'],
    summary: 'Get updates from one of your teams',
    description:
      'Paginator of the most recent updates posted by team leaders of a team you have joined.\n',
    successDescription: 'A paginated list of team updates',
  })
  .input(
    z.object({
      teamId: z.string().meta({ examples: ['coders'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(TeamUpdatesOfTeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamTeamIdPmAll = os
  .route({
    method: 'POST',
    path: '/team/{teamId}/pm-all',
    tags: ['Teams'],
    summary: 'Send a team update',
    description:
      'Send a team update to all members of a team.\nYou must be a team leader with the "Updates" permission.\n',
    successDescription: 'The update has been posted successfully.',
  })
  .input(z.object({ teamId: z.string().meta({ examples: ['coders'] }) }))
  .output(OkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
