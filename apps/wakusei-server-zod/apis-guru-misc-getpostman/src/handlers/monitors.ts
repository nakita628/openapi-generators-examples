import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      monitors: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ examples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Batman & Sherlock Holmes Monitor'] })
              .exactOptional(),
            owner: z
              .string()
              .meta({ examples: ['5852'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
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
    z.object({
      monitor: z
        .object({
          collection: z
            .string()
            .meta({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] })
            .exactOptional(),
          environment: z
            .string()
            .meta({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['This is a Monitor Name'] })
            .exactOptional(),
          schedule: z
            .object({
              cron: z
                .string()
                .meta({ examples: ['0 0 * * *'] })
                .exactOptional(),
              timezone: z
                .string()
                .meta({ examples: ['Asia/Kolkata'] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      monitor: z
        .object({
          id: z
            .string()
            .meta({ examples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Monitor Name'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ monitor_uid: z.string() }))
  .output(
    z.object({
      monitor: z
        .object({
          collectionUid: z
            .string()
            .meta({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] })
            .exactOptional(),
          distribution: z.array(z.any()).exactOptional(),
          environmentUid: z
            .string()
            .meta({ examples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] })
            .exactOptional(),
          lastRun: z
            .object({
              finishedAt: z
                .string()
                .meta({ examples: ['2020-03-25T15:45:31.340Z'] })
                .exactOptional(),
              startedAt: z
                .string()
                .meta({ examples: ['2020-03-25T15:45:29.218Z'] })
                .exactOptional(),
              stats: z
                .object({
                  assertions: z
                    .object({
                      failed: z
                        .number()
                        .meta({ examples: [1] })
                        .exactOptional(),
                      total: z
                        .number()
                        .meta({ examples: [8] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  requests: z
                    .object({
                      total: z
                        .number()
                        .meta({ examples: [4] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              status: z
                .string()
                .meta({ examples: ['failed'] })
                .exactOptional(),
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Postman Echo Monitor'] })
            .exactOptional(),
          notifications: z
            .object({
              onError: z
                .array(
                  z.object({
                    email: z
                      .string()
                      .meta({ examples: ['john.appleseed@example.com'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              onFailure: z
                .array(
                  z.object({
                    email: z
                      .string()
                      .meta({ examples: ['john.appleseed@example.com'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .exactOptional(),
          options: z
            .object({
              followRedirects: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
              requestDelay: z
                .number()
                .meta({ examples: [0] })
                .exactOptional(),
              requestTimeout: z
                .number()
                .meta({ examples: [3000] })
                .exactOptional(),
              strictSSL: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
            })
            .exactOptional(),
          owner: z
            .string()
            .meta({ examples: ['5852'] })
            .exactOptional(),
          schedule: z
            .object({
              cron: z
                .string()
                .meta({ examples: ['0 0 * * * *'] })
                .exactOptional(),
              nextRun: z
                .string()
                .meta({ examples: ['2016-11-30T09:30:00.000Z'] })
                .exactOptional(),
              timezone: z
                .string()
                .meta({ examples: ['Asia/Calcutta'] })
                .exactOptional(),
            })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      monitor_uid: z.string(),
      monitor: z
        .object({
          name: z
            .string()
            .meta({ examples: ['Updated Monitor Name'] })
            .exactOptional(),
          schedule: z
            .object({
              cron: z
                .string()
                .meta({ examples: ['*/5 * * * *'] })
                .exactOptional(),
              timezone: z
                .string()
                .meta({ examples: ['America/Chicago'] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      monitor: z
        .object({
          id: z
            .string()
            .meta({ examples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Updated Monitor Name'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ monitor_uid: z.string() }))
  .output(
    z.object({
      monitor: z
        .object({
          id: z
            .string()
            .meta({ examples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ monitor_uid: z.string() }))
  .output(
    z.object({
      run: z
        .object({
          executions: z
            .array(
              z.object({
                id: z
                  .number()
                  .meta({ examples: [1] })
                  .exactOptional(),
                item: z
                  .object({
                    id: z
                      .string()
                      .meta({ examples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Sample POST Request'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                request: z
                  .object({
                    body: z
                      .object({
                        contentLength: z
                          .number()
                          .meta({ examples: [18] })
                          .exactOptional(),
                        mode: z
                          .string()
                          .meta({ examples: ['raw'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    headers: z
                      .object({
                        accept: z
                          .string()
                          .meta({ examples: ['*/*'] })
                          .exactOptional(),
                        'accept-encoding': z
                          .string()
                          .meta({ examples: ['gzip, deflate'] })
                          .exactOptional(),
                        'content-length': z
                          .number()
                          .meta({ examples: [18] })
                          .exactOptional(),
                        'content-type': z
                          .string()
                          .meta({ examples: ['application/json'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    method: z
                      .string()
                      .meta({ examples: ['POST'] })
                      .exactOptional(),
                    timestamp: z
                      .string()
                      .meta({ examples: ['2016-12-04T14:30:26.025Z'] })
                      .exactOptional(),
                    url: z
                      .string()
                      .meta({ examples: ['echo.getpostman.com/post'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                response: z
                  .object({
                    body: z
                      .object({
                        contentLength: z
                          .number()
                          .meta({ examples: [298] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    code: z
                      .number()
                      .meta({ examples: [200] })
                      .exactOptional(),
                    headers: z
                      .object({
                        connection: z
                          .string()
                          .meta({ examples: ['keep-alive'] })
                          .exactOptional(),
                        'content-encoding': z
                          .string()
                          .meta({ examples: ['gzip'] })
                          .exactOptional(),
                        'content-type': z
                          .string()
                          .meta({ examples: ['application/json'] })
                          .exactOptional(),
                        date: z
                          .string()
                          .meta({ examples: ['Sun, 04 Dec 2016 14:30:26 GMT'] })
                          .exactOptional(),
                        'transfer-encoding': z
                          .string()
                          .meta({ examples: ['chunked'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    responseSize: z
                      .number()
                      .meta({ examples: [298] })
                      .exactOptional(),
                    responseTime: z
                      .number()
                      .meta({ examples: [26] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          failures: z
            .array(
              z.object({
                assertion: z
                  .object({
                    'Status code is 400': z
                      .boolean()
                      .meta({ examples: [false] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                executionId: z
                  .number()
                  .meta({ examples: [2] })
                  .exactOptional(),
                message: z
                  .string()
                  .meta({ examples: ["Expected 'Status code is 400' to be truthy"] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['AssertionError'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          info: z
            .object({
              collectionUid: z
                .string()
                .meta({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] })
                .exactOptional(),
              finishedAt: z
                .string()
                .meta({ examples: ['2016-12-04T14:30:26.000Z'] })
                .exactOptional(),
              jobId: z
                .string()
                .meta({ examples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'] })
                .exactOptional(),
              monitorId: z
                .string()
                .meta({ examples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Sample Collection monitor 1 #56'] })
                .exactOptional(),
              startedAt: z
                .string()
                .meta({ examples: ['2016-12-04T14:30:25.000Z'] })
                .exactOptional(),
              status: z
                .string()
                .meta({ examples: ['failed'] })
                .exactOptional(),
            })
            .exactOptional(),
          stats: z
            .object({
              assertions: z
                .object({
                  failed: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  total: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                })
                .exactOptional(),
              requests: z
                .object({
                  failed: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  total: z
                    .number()
                    .meta({ examples: [3] })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
