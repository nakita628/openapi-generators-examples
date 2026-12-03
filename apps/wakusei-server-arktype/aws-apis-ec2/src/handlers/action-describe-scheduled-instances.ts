import { os } from '@orpc/server'
import { type } from 'arktype'
import { DateTimeSchema, FilterSchema, ScheduledInstanceIdSchema } from '../components'

export const getActionDescribeScheduledInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeScheduledInstances',
    description: 'Describes the specified Scheduled Instances or all your Scheduled Instances.',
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
      'MaxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': type('string'),
      'ScheduledInstanceId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ScheduledInstanceIdSchema).and('unknown')).array(),
      ),
      'SlotStartTimeRange?': type({
        'EarliestTime?': type(DateTimeSchema).and(
          type('unknown').describe(
            'The earliest date and time, in UTC, for the Scheduled Instance to start.',
          ),
        ),
        'LatestTime?': type(DateTimeSchema).and(
          type('unknown').describe(
            'The latest date and time, in UTC, for the Scheduled Instance to start.',
          ),
        ),
      }).describe(
        'Describes the time period for a Scheduled Instance to start its first schedule.',
      ),
      Action: type("'DescribeScheduledInstances'"),
      Version: type("'2016-11-15'"),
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeScheduledInstances'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
