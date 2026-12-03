import { os } from '@orpc/server'
import { type } from 'arktype'
import { ActivityLogSchema, ActivityLogsPaginatedSchema } from '../components'

export const getActivityLogs = os
  .route({
    method: 'GET',
    path: '/activity_logs',
    tags: ['activity_logs'],
    summary: 'List all activity logs',
    description:
      'This endpoint retrieves all existing activity logs that represent actions performed on application resources. Logs are returned from the most recent to the oldest.',
    successDescription: 'List of activity logs',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'activity_types[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'activity_sources[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'api' | 'front' | 'system'").array(),
      ),
      'user_emails[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'external_customer_id?': type('string'),
      'external_subscription_id?': type('string'),
      'resource_ids[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'resource_types[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(ActivityLogsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActivityLogsActivityId = os
  .route({
    method: 'GET',
    path: '/activity_logs/{activity_id}',
    tags: ['activity_logs'],
    summary: 'Retrieve an activity log',
    description:
      'This endpoint retrieves an existing activity log that represents an action performed on some resource. The activity log is identified by its unique activity_id.',
    successDescription: 'Activity log',
  })
  .input(type({ activity_id: type('string.uuid') }))
  .output(ActivityLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
