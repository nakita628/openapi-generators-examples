import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(PlanningLevelRequestSchema))
    .output(Schema.toStandardSchemaV1(ForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastAI: t.procedure
    .input(Schema.toStandardSchemaV1(AiPlanningLevelRequestSchema))
    .output(Schema.toStandardSchemaV1(JobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastAIHistoryAndForecast: t.procedure
    .input(Schema.toStandardSchemaV1(AiPlanningLevelRequestSchema))
    .output(Schema.toStandardSchemaV1(JobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastFileToForecast: t.procedure
    .output(Schema.toStandardSchemaV1(JobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastForecastBottomUp: t.procedure
    .input(Schema.toStandardSchemaV1(PlanningLevelRequestSchema))
    .output(Schema.toStandardSchemaV1(ForecastBottomUpResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastForecastTopDown: t.procedure
    .input(Schema.toStandardSchemaV1(PlanningLevelRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastFullDetail: t.procedure
    .input(Schema.toStandardSchemaV1(PlanningLevelRequestSchema))
    .output(Schema.toStandardSchemaV1(FullDetailsForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastHistoryAndForecast: t.procedure
    .input(Schema.toStandardSchemaV1(PlanningLevelRequestSchema))
    .output(Schema.toStandardSchemaV1(HistoryAndForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastOptimalParameter: t.procedure
    .input(Schema.toStandardSchemaV1(PlanningLevelRequestSchema))
    .output(Schema.toStandardSchemaV1(OptimalParameterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForecastRerun: t.procedure
    .input(Schema.toStandardSchemaV1(PlanningLevelReRunRequestSchema))
    .output(Schema.toStandardSchemaV1(ForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForecastResultJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForecastStatusJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
