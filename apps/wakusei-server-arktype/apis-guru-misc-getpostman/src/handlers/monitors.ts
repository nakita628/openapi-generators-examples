import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMonitors = os
  .route({
    method: 'GET',
    path: '/monitors',
    tags: ['Monitors'],
    summary: 'All Monitors',
    description:
      'The `/monitors` endpoint returns a list of all [monitors](https://monitor.getpostman.com/) that are accessible by you.\n\nThe response contains an array of monitors information containing the `name`, `id`, `owner` and `uid` of each monitor.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful Response',
  })
  .output(
    type({
      'monitors?': type(
        type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMonitors = os
  .route({
    method: 'POST',
    path: '/monitors',
    tags: ['Monitors'],
    summary: 'Create Monitor',
    description:
      'This endpoint allows you to create a monitor.\n\nSome sample `cron` values are:\n\n| Frequency                  | Cron Pattern   |\n|-----------------------|----------------|\n| Every 5 minutes       | `*/5 * * * *`  |\n| Every 30 minutes     | `*/30 * * * *` |\n| Every Hour         | `0 */1 * * *`  |\n| Every 6 Hours      | `0 */6 * * *`  |\n| Every day at 5pm    | `0 17 * * *`   |\n| Every Monday at 12pm  | `0 12 * * MON` |\n| Every weekday (Monday - Friday) at 6am | `0 6 * * MON-FRI` |\n\nNote: Currently, you can only create monitors at some limited schedules. You can head to [Postman Monitors](https://monitor.getpostman.com) to see the allowed schedules. \n\nFor more information about the format of the `timezone` value, check this [list of time zones.](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)\n\nYou can also specify the context of a workspace to create a monitor in directly by passing the `workspace` as a query param.\n\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Create Monitor in a Workspace',
  })
  .input(
    type({
      'monitor?': type({
        'collection?': 'string',
        'environment?': 'string',
        'name?': 'string',
        'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
      }),
    }),
  )
  .output(type({ 'monitor?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMonitorsMonitorUid = os
  .route({
    method: 'GET',
    path: '/monitors/{monitor_uid}',
    tags: ['Monitors'],
    summary: 'Single Monitor',
    description:
      'This endpoint fetches you basic information about the monitor using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful Response',
  })
  .input(type({ monitor_uid: type('string') }))
  .output(
    type({
      'monitor?': type({
        'collectionUid?': 'string',
        'distribution?': 'unknown[]',
        'environmentUid?': 'string',
        'id?': 'string',
        'lastRun?': type({
          'finishedAt?': 'string',
          'startedAt?': 'string',
          'stats?': type({
            'assertions?': type({ 'failed?': 'number', 'total?': 'number' }),
            'requests?': type({ 'total?': 'number' }),
          }),
          'status?': 'string',
        }),
        'name?': 'string',
        'notifications?': type({
          'onError?': type(type({ 'email?': 'string' })).array(),
          'onFailure?': type(type({ 'email?': 'string' })).array(),
        }),
        'options?': type({
          'followRedirects?': 'boolean',
          'requestDelay?': 'number',
          'requestTimeout?': 'number',
          'strictSSL?': 'boolean',
        }),
        'owner?': 'string',
        'schedule?': type({ 'cron?': 'string', 'nextRun?': 'string', 'timezone?': 'string' }),
        'uid?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMonitorsMonitorUid = os
  .route({
    method: 'PUT',
    path: '/monitors/{monitor_uid}',
    tags: ['Monitors'],
    summary: 'Update Monitor',
    description:
      'This endpoint allows you to update a monitor using its `uid`. Only the monitor name and its schedule can be updated.\n\nSome example `cron` values are:\n\n| Frequency                  | Cron Pattern   |\n|-----------------------|----------------|\n| Every 5 minutes       | `*/5 * * * *`  |\n| Every 30 minutes     | `*/30 * * * *` |\n| Every Hour         | `0 */1 * * *`  |\n| Every 6 Hours      | `0 */6 * * *`  |\n| Every day at 5pm    | `0 17 * * *`   |\n| Every Monday at 12pm  | `0 12 * * MON` |\n| Every weekday (Monday - Friday) at 6am | `0 6 * * MON-FRI` |\n\nNote: Currently, you can only create monitors at some limited schedules. You can head to [Postman Monitors](https://monitor.getpostman.com) to see the allowed schedules. \n\nFor more information about the format of the `timezone` value, check this [list of time zones.](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Monitor Updated',
  })
  .input(
    type({
      monitor_uid: type('string'),
      'monitor?': type({
        'name?': 'string',
        'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
      }),
    }),
  )
  .output(type({ 'monitor?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMonitorsMonitorUid = os
  .route({
    method: 'DELETE',
    path: '/monitors/{monitor_uid}',
    tags: ['Monitors'],
    summary: 'Delete Monitor',
    description:
      'This endpoint can be used to delete an existing monitor using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Monitor Deleted',
  })
  .input(type({ monitor_uid: type('string') }))
  .output(type({ 'monitor?': type({ 'id?': 'string', 'uid?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMonitorsMonitorUidRun = os
  .route({
    method: 'POST',
    path: '/monitors/{monitor_uid}/run',
    tags: ['Monitors'],
    summary: 'Run a Monitor',
    description:
      'This endpoint will run the monitor instantly and wait for the monitor to run completely. It responds with the run results.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Monitor Run with Errors',
  })
  .input(type({ monitor_uid: type('string') }))
  .output(
    type({
      'run?': type({
        'executions?': type(
          type({
            'id?': 'number',
            'item?': type({ 'id?': 'string', 'name?': 'string' }),
            'request?': type({
              'body?': type({ 'contentLength?': 'number', 'mode?': 'string' }),
              'headers?': type({
                'accept?': 'string',
                'accept-encoding?': 'string',
                'content-length?': 'number',
                'content-type?': 'string',
              }),
              'method?': 'string',
              'timestamp?': 'string',
              'url?': 'string',
            }),
            'response?': type({
              'body?': type({ 'contentLength?': 'number' }),
              'code?': 'number',
              'headers?': type({
                'connection?': 'string',
                'content-encoding?': 'string',
                'content-type?': 'string',
                'date?': 'string',
                'transfer-encoding?': 'string',
              }),
              'responseSize?': 'number',
              'responseTime?': 'number',
            }),
          }),
        ).array(),
        'failures?': type(
          type({
            'assertion?': type({ 'Status code is 400?': 'boolean' }),
            'executionId?': 'number',
            'message?': 'string',
            'name?': 'string',
          }),
        ).array(),
        'info?': type({
          'collectionUid?': 'string',
          'finishedAt?': 'string',
          'jobId?': 'string',
          'monitorId?': 'string',
          'name?': 'string',
          'startedAt?': 'string',
          'status?': 'string',
        }),
        'stats?': type({
          'assertions?': type({ 'failed?': 'number', 'total?': 'number' }),
          'requests?': type({ 'failed?': 'number', 'total?': 'number' }),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
