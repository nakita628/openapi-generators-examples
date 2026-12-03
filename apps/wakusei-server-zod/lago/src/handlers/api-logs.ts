import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      from_date: z.iso
        .date()
        .meta({ examples: ['2022-08-09'] })
        .exactOptional(),
      to_date: z.iso
        .date()
        .meta({ examples: ['2022-08-09'] })
        .exactOptional(),
      'http_methods[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['post', 'put', 'patch', 'delete'])),
        )
        .meta({ examples: [['post', 'put']] })
        .exactOptional(),
      'http_statuses[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.enum(['succeeded', 'failed']),
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(100).max(599),
              ),
            ]),
          ),
        )
        .meta({ examples: [['failed', 'succeeded', 404]] })
        .exactOptional(),
      api_version: z
        .string()
        .meta({ examples: ['v1'] })
        .exactOptional(),
      'request_paths[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['/api/v1/billable_metrics', '*billable_metrics*']] })
        .exactOptional(),
      'clients[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['Lago Ruby v1.26.0']] })
        .exactOptional(),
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
  .input(
    z.object({
      request_id: z.string().meta({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
    }),
  )
  .output(ApiLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
