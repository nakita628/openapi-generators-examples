import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      FirstSlotStartTimeRange: v.pipe(
        v.object({
          EarliestTime: v.intersect([
            DateTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The earliest date and time, in UTC, for the Scheduled Instance to start.',
              ),
            ),
          ]),
          LatestTime: v.intersect([
            DateTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The latest date and time, in UTC, for the Scheduled Instance to start. This value must be later than or equal to the earliest date and at most three months in the future.',
              ),
            ),
          ]),
        }),
        v.description(
          'Describes the time period for a Scheduled Instance to start its first schedule. The time period must span less than one day.',
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 300 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(300),
        ),
      ),
      MaxSlotDurationInHours: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      MinSlotDurationInHours: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      NextToken: v.optional(v.string()),
      Recurrence: v.pipe(
        v.partial(
          v.object({
            Frequency: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The frequency (<code>Daily</code>, <code>Weekly</code>, or <code>Monthly</code>).',
                ),
              ),
            ]),
            Interval: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The interval quantity. The interval unit depends on the value of <code>Frequency</code>. For example, every 2 weeks or every 2 months.',
                ),
              ),
            ]),
            OccurrenceDays: v.intersect([
              OccurrenceDayRequestSetSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The days. For a monthly schedule, this is one or more days of the month (1-31). For a weekly schedule, this is one or more days of the week (1-7, where 1 is Sunday). You can't specify this value with a daily schedule. If the occurrence is relative to the end of the month, you can specify only a single day.",
                ),
              ),
            ]),
            OccurrenceRelativeToEnd: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Indicates whether the occurrence is relative to the end of the specified week or month. You can't specify this value with a daily schedule.",
                ),
              ),
            ]),
            OccurrenceUnit: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The unit for <code>OccurrenceDays</code> (<code>DayOfWeek</code> or <code>DayOfMonth</code>). This value is required for a monthly schedule. You can't specify <code>DayOfWeek</code> with a weekly schedule. You can't specify this value with a daily schedule.",
                ),
              ),
            ]),
          }),
        ),
        v.description('Describes the recurring schedule for a Scheduled Instance.'),
      ),
      Action: v.literal('DescribeScheduledInstanceAvailability'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeScheduledInstanceAvailability'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
