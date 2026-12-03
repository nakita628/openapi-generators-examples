import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AiPlanningLevelRequestSchema,
  ForecastBottomUpResponseSchema,
  ForecastResponseSchema,
  FullDetailsForecastResponseSchema,
  HistoryAndForecastResponseSchema,
  JobResponseSchema,
  OptimalParameterResponseSchema,
  PlanningLevelReRunRequestSchema,
  PlanningLevelRequestSchema,
} from '../components'

const t = initTRPC.create()

export const forecastRouter = t.router({
  postForecast: t.procedure
    .input(PlanningLevelRequestSchema)
    .output(ForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastAI: t.procedure
    .input(AiPlanningLevelRequestSchema)
    .output(JobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastAIHistoryAndForecast: t.procedure
    .input(AiPlanningLevelRequestSchema)
    .output(JobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastFileToForecast: t.procedure.output(JobResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postForecastForecastBottomUp: t.procedure
    .input(PlanningLevelRequestSchema)
    .output(ForecastBottomUpResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastForecastTopDown: t.procedure.input(PlanningLevelRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postForecastFullDetail: t.procedure
    .input(PlanningLevelRequestSchema)
    .output(FullDetailsForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastHistoryAndForecast: t.procedure
    .input(PlanningLevelRequestSchema)
    .output(HistoryAndForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastOptimalParameter: t.procedure
    .input(PlanningLevelRequestSchema)
    .output(OptimalParameterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastRerun: t.procedure
    .input(PlanningLevelReRunRequestSchema)
    .output(ForecastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForecastResultJobId: t.procedure
    .input(
      v.object({
        jobId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForecastStatusJobId: t.procedure
    .input(
      v.object({
        jobId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
