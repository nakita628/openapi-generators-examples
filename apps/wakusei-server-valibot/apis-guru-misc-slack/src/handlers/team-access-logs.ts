import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      token: v.string(),
      before: v.optional(v.string()),
      count: v.optional(v.string()),
      page: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        logins: v.pipe(
          v.array(
            v.strictObject({
              count: v.pipe(v.number(), v.integer()),
              country: v.nullable(v.string()),
              date_first: v.pipe(v.number(), v.integer()),
              date_last: v.pipe(v.number(), v.integer()),
              ip: v.nullable(v.string()),
              isp: v.nullable(v.string()),
              region: v.nullable(v.string()),
              user_agent: v.string(),
              user_id: DefsUserIdSchema,
              username: v.string(),
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
      }),
      v.description('Schema for successful response from team.accessLogs method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
