import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  DateTimeSchema,
  FilterSchema,
  IntegerSchema,
  OccurrenceDayRequestSetSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDescribeScheduledInstanceAvailabilityRouter = t.router({
  getActionDescribeScheduledInstanceAvailability: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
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
        MaxResults: z.int().min(5).max(300).exactOptional(),
        MaxSlotDurationInHours: z.int().exactOptional(),
        MinSlotDurationInHours: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScheduledInstanceAvailability: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeScheduledInstanceAvailability'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
