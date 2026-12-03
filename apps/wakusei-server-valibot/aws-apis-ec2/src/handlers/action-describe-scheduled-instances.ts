import { os } from '@orpc/server'
import * as v from 'valibot'
import { DateTimeSchema, FilterSchema, ScheduledInstanceIdSchema } from '../components'

export const getActionDescribeScheduledInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeScheduledInstances',
    description: 'Describes the specified Scheduled Instances or all your Scheduled Instances.',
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
      MaxResults: v.optional(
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
      ScheduledInstanceId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ScheduledInstanceIdSchema, v.any()])),
        ),
      ),
      SlotStartTimeRange: v.optional(
        v.pipe(
          v.partial(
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
                    'The latest date and time, in UTC, for the Scheduled Instance to start.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Describes the time period for a Scheduled Instance to start its first schedule.',
          ),
        ),
      ),
      Action: v.literal('DescribeScheduledInstances'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeScheduledInstances'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
