import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DateTimeSchema, FilterSchema, ScheduledInstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeScheduledInstancesRouter = t.router({
  getActionDescribeScheduledInstances: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        ScheduledInstanceId: z
          .array(z.intersection(ScheduledInstanceIdSchema, z.any()))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScheduledInstances: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeScheduledInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
