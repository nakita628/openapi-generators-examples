import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  DateTimeSchema,
  FilterSchema,
  IntegerSchema,
  OccurrenceDayRequestSetSchema,
  StringSchema,
} from '../components'

export const getActionDescribeScheduledInstanceAvailability = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeScheduledInstanceAvailability',
    description:
      '<p>Finds available schedules that meet the specified criteria.</p> <p>You can search for an available schedule no more than 3 months in advance. You must meet the minimum required duration of 1,200 hours per year. For example, the minimum daily schedule is 4 hours, the minimum weekly schedule is 24 hours, and the minimum monthly schedule is 100 hours.</p> <p>After you find a schedule that meets your needs, call <a>PurchaseScheduledInstances</a> to purchase Scheduled Instances with that schedule.</p>',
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
      FirstSlotStartTimeRange: z
        .object({
          EarliestTime: z.intersection(
            DateTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The earliest date and time, in UTC, for the Scheduled Instance to start.',
              }),
          ),
          LatestTime: z.intersection(
            DateTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The latest date and time, in UTC, for the Scheduled Instance to start. This value must be later than or equal to the earliest date and at most three months in the future.',
              }),
          ),
        })
        .meta({
          description:
            'Describes the time period for a Scheduled Instance to start its first schedule. The time period must span less than one day.',
        }),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(300),
        )
        .exactOptional(),
      MaxSlotDurationInHours: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      MinSlotDurationInHours: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Recurrence: z
        .object({
          Frequency: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The frequency (<code>Daily</code>, <code>Weekly</code>, or <code>Monthly</code>).',
                }),
            )
            .exactOptional(),
          Interval: z
            .intersection(
              IntegerSchema,
              z
                .any()
                .meta({
                  description:
                    'The interval quantity. The interval unit depends on the value of <code>Frequency</code>. For example, every 2 weeks or every 2 months.',
                }),
            )
            .exactOptional(),
          OccurrenceDays: z
            .intersection(
              OccurrenceDayRequestSetSchema,
              z
                .any()
                .meta({
                  description:
                    "The days. For a monthly schedule, this is one or more days of the month (1-31). For a weekly schedule, this is one or more days of the week (1-7, where 1 is Sunday). You can't specify this value with a daily schedule. If the occurrence is relative to the end of the month, you can specify only a single day.",
                }),
            )
            .exactOptional(),
          OccurrenceRelativeToEnd: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    "Indicates whether the occurrence is relative to the end of the specified week or month. You can't specify this value with a daily schedule.",
                }),
            )
            .exactOptional(),
          OccurrenceUnit: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    "The unit for <code>OccurrenceDays</code> (<code>DayOfWeek</code> or <code>DayOfMonth</code>). This value is required for a monthly schedule. You can't specify <code>DayOfWeek</code> with a weekly schedule. You can't specify this value with a daily schedule.",
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes the recurring schedule for a Scheduled Instance.' }),
      Action: z.literal('DescribeScheduledInstanceAvailability'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeScheduledInstanceAvailability = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeScheduledInstanceAvailability',
    description:
      '<p>Finds available schedules that meet the specified criteria.</p> <p>You can search for an available schedule no more than 3 months in advance. You must meet the minimum required duration of 1,200 hours per year. For example, the minimum daily schedule is 4 hours, the minimum weekly schedule is 24 hours, and the minimum monthly schedule is 100 hours.</p> <p>After you find a schedule that meets your needs, call <a>PurchaseScheduledInstances</a> to purchase Scheduled Instances with that schedule.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeScheduledInstanceAvailability'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
