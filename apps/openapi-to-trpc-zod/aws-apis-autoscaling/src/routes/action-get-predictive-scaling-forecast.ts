import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetPredictiveScalingForecastRouter = t.router({
  getActionGetPredictiveScalingForecast: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        PolicyName: z.string().min(1).max(255),
        StartTime: z.iso.datetime({ offset: true }),
        EndTime: z.iso.datetime({ offset: true }),
        Action: z.literal('GetPredictiveScalingForecast'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetPredictiveScalingForecast: t.procedure
    .input(
      z.object({
        Action: z.literal('GetPredictiveScalingForecast'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
