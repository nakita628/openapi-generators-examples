import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsUserIdSchema, ObjsPagingSchema } from '../components'

export const getTeamAccessLogs = os
  .route({
    method: 'GET',
    path: '/team.accessLogs',
    tags: ['team'],
    description: 'Gets the access logs for the current team.',
    successDescription: 'This response demonstrates pagination and two access log entries.',
  })
  .input(
    type({
      token: type('string'),
      'before?': type('string'),
      'count?': type('string'),
      'page?': type('string'),
    }),
  )
  .output(
    type({
      logins: type(
        type(
          type({
            count: 'number.integer',
            country: 'string | null',
            date_first: 'number.integer',
            date_last: 'number.integer',
            ip: 'string | null',
            isp: 'string | null',
            region: 'string | null',
            user_agent: 'string',
            user_id: DefsUserIdSchema,
            username: 'string',
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
      '+': 'reject',
    }).describe('Schema for successful response from team.accessLogs method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
