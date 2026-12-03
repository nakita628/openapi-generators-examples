import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiLogSchema, ApiLogsPaginatedSchema } from '../components'

export const getApiLogs = os
  .route({
    method: 'GET',
    path: '/api_logs',
    tags: ['api_logs'],
    summary: 'List all API logs',
    description:
      "This endpoint retrieves all existing API logs, which represent the requests made to Lago's API. Logs are returned from the most recent to the oldest. Logs older than the retention period of your organization are left out. The retention period is 30 days unless another one was set for your organization.",
    successDescription: 'List of API logs',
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
      'http_methods[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'post' | 'put' | 'patch' | 'delete'").array(),
      ),
      'http_statuses[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type("'succeeded' | 'failed'"),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 100 & number.integer <= 599'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).array(),
      ),
      'api_version?': type('string'),
      'request_paths[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'clients[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(ApiLogsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogsRequestId = os
  .route({
    method: 'GET',
    path: '/api_logs/{request_id}',
    tags: ['api_logs'],
    summary: 'Retrieve an API log',
    description:
      "This endpoint retrieves an existing API log, which represents a request made to Lago's API. The API log is identified by its request id.",
    successDescription: 'API log',
  })
  .input(type({ request_id: type('string') }))
  .output(ApiLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
