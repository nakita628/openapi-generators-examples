import { os } from '@orpc/server'
import * as z from 'zod'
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
      'activity_types[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['billable_metric.created', 'billable_metric.updated']] })
        .exactOptional(),
      'activity_sources[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['api', 'front', 'system'])),
        )
        .meta({ examples: [['api', 'front']] })
        .exactOptional(),
      'user_emails[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['dinesh@piedpiper.example']] })
        .exactOptional(),
      external_customer_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
        .exactOptional(),
      external_subscription_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
        .exactOptional(),
      'resource_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .meta({
          examples: [
            ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba', '1a901a90-1a90-1a90-1a90-1a901a901a90'],
          ],
        })
        .exactOptional(),
      'resource_types[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['BillableMetric', 'Invoice']] })
        .exactOptional(),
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
  .input(
    z.object({
      activity_id: z.uuid().meta({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
    }),
  )
  .output(ActivityLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
