import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }))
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
  .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }))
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
    v.object({
      teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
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
  .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }))
  .output(OkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
