import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      FirstSlotStartTimeRange: type({
        EarliestTime: type(DateTimeSchema).and(
          type('unknown').describe(
            'The earliest date and time, in UTC, for the Scheduled Instance to start.',
          ),
        ),
        LatestTime: type(DateTimeSchema).and(
          type('unknown').describe(
            'The latest date and time, in UTC, for the Scheduled Instance to start. This value must be later than or equal to the earliest date and at most three months in the future.',
          ),
        ),
      }).describe(
        'Describes the time period for a Scheduled Instance to start its first schedule. The time period must span less than one day.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 300'),
      'MaxSlotDurationInHours?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MinSlotDurationInHours?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': type('string'),
      Recurrence: type({
        'Frequency?': type(StringSchema).and(
          type('unknown').describe(
            'The frequency (<code>Daily</code>, <code>Weekly</code>, or <code>Monthly</code>).',
          ),
        ),
        'Interval?': type(IntegerSchema).and(
          type('unknown').describe(
            'The interval quantity. The interval unit depends on the value of <code>Frequency</code>. For example, every 2 weeks or every 2 months.',
          ),
        ),
        'OccurrenceDays?': type(OccurrenceDayRequestSetSchema).and(
          type('unknown').describe(
            "The days. For a monthly schedule, this is one or more days of the month (1-31). For a weekly schedule, this is one or more days of the week (1-7, where 1 is Sunday). You can't specify this value with a daily schedule. If the occurrence is relative to the end of the month, you can specify only a single day.",
          ),
        ),
        'OccurrenceRelativeToEnd?': type(BooleanSchema).and(
          type('unknown').describe(
            "Indicates whether the occurrence is relative to the end of the specified week or month. You can't specify this value with a daily schedule.",
          ),
        ),
        'OccurrenceUnit?': type(StringSchema).and(
          type('unknown').describe(
            "The unit for <code>OccurrenceDays</code> (<code>DayOfWeek</code> or <code>DayOfMonth</code>). This value is required for a monthly schedule. You can't specify <code>DayOfWeek</code> with a weekly schedule. You can't specify this value with a daily schedule.",
          ),
        ),
      }).describe('Describes the recurring schedule for a Scheduled Instance.'),
      Action: type("'DescribeScheduledInstanceAvailability'"),
      Version: type("'2016-11-15'"),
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeScheduledInstanceAvailability'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
