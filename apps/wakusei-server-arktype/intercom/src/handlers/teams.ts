import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ team_id: type('string') }))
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
    type({
      team_id: type('string'),
      'idle_threshold?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(TeamMetricListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
