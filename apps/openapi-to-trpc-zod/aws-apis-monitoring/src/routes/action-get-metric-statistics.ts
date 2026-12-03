import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DimensionSchema, ExtendedStatisticSchema, StatisticSchema } from '../components'

const t = initTRPC.create()

export const ActionGetMetricStatisticsRouter = t.router({
  getActionGetMetricStatistics: t.procedure
    .input(
      z.object({
        Namespace: z
          .string()
          .regex(/[^:].*/)
          .min(1)
          .max(255),
        MetricName: z.string().min(1).max(255),
        Dimensions: z.array(DimensionSchema).max(30).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }),
        EndTime: z.iso.datetime({ offset: true }),
        Period: z.int().min(1),
        Statistics: z.array(StatisticSchema).min(1).max(5).exactOptional(),
        ExtendedStatistics: z.array(ExtendedStatisticSchema).min(1).max(10).exactOptional(),
        Unit: z
          .enum([
            'Seconds',
            'Microseconds',
            'Milliseconds',
            'Bytes',
            'Kilobytes',
            'Megabytes',
            'Gigabytes',
            'Terabytes',
            'Bits',
            'Kilobits',
            'Megabits',
            'Gigabits',
            'Terabits',
            'Percent',
            'Count',
            'Bytes/Second',
            'Kilobytes/Second',
            'Megabytes/Second',
            'Gigabytes/Second',
            'Terabytes/Second',
            'Bits/Second',
            'Kilobits/Second',
            'Megabits/Second',
            'Gigabits/Second',
            'Terabits/Second',
            'Count/Second',
            'None',
          ])
          .exactOptional(),
        Action: z.literal('GetMetricStatistics'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetMetricStatistics: t.procedure
    .input(z.object({ Action: z.literal('GetMetricStatistics'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
