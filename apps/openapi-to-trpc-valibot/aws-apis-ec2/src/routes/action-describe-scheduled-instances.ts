import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DateTimeSchema, FilterSchema, ScheduledInstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeScheduledInstancesRouter = t.router({
  getActionDescribeScheduledInstances: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        ScheduledInstanceId: v.optional(v.array(v.intersect([ScheduledInstanceIdSchema, v.any()]))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScheduledInstances: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeScheduledInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
