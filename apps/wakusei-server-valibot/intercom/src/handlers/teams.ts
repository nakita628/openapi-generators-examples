import { os } from '@orpc/server'
import * as v from 'valibot'
import { TeamListSchema, TeamMetricListSchema, TeamSchema } from '../components'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['Teams'],
    summary: 'List all teams',
    description: 'This will return a list of team objects for the App.',
    successDescription: 'successful',
  })
  .output(TeamListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/teams/{team_id}',
    tags: ['Teams'],
    summary: 'Retrieve a team',
    description:
      'You can fetch the details of a single team, containing an array of admins that belong to this team.',
    successDescription: 'successful',
  })
  .input(v.object({ team_id: v.string() }))
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdMetrics = os
  .route({
    method: 'GET',
    path: '/teams/{team_id}/metrics',
    tags: ['Teams'],
    summary: 'Retrieve team metrics',
    description:
      'Returns real-time activity metrics for admins in the specified team. For each admin, the response includes counts of open, idle, and snoozed conversations.\n\nThis endpoint requires the `realtime_monitoring` feature to be enabled for your workspace.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      team_id: v.string(),
      idle_threshold: v.optional(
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
            '1800',
          ),
          v.metadata({ examples: [1800], default: 1800 }),
        ),
      ),
    }),
  )
  .output(TeamMetricListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
