import { os } from '@orpc/server'
import * as z from 'zod'
import { DateTimeSchema, FilterSchema, ScheduledInstanceIdSchema } from '../components'

export const getActionDescribeScheduledInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeScheduledInstances',
    description: 'Describes the specified Scheduled Instances or all your Scheduled Instances.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      ScheduledInstanceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ScheduledInstanceIdSchema, z.any())),
        )
        .exactOptional(),
      SlotStartTimeRange: z
        .object({
          EarliestTime: z
            .intersection(
              DateTimeSchema,
              z
                .any()
                .meta({
                  description:
                    'The earliest date and time, in UTC, for the Scheduled Instance to start.',
                }),
            )
            .exactOptional(),
          LatestTime: z
            .intersection(
              DateTimeSchema,
              z
                .any()
                .meta({
                  description:
                    'The latest date and time, in UTC, for the Scheduled Instance to start.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Describes the time period for a Scheduled Instance to start its first schedule.',
        })
        .exactOptional(),
      Action: z.literal('DescribeScheduledInstances'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeScheduledInstances = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeScheduledInstances',
    description: 'Describes the specified Scheduled Instances or all your Scheduled Instances.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeScheduledInstances'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
