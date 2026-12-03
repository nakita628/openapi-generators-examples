import { os } from '@orpc/server'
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

export const postForecast = os
  .route({
    method: 'POST',
    path: '/forecast',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Forecasts only, for faster results',
    description:
      'To support maximum operation and integration speed, this endpoint only returns the calculated forecast.',
    successDescription: 'Success',
  })
  .input(PlanningLevelRequestSchema)
  .output(ForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postForecastAI = os
  .route({
    method: 'POST',
    path: '/forecast/AI',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Forecast utilizing advanced machine learning models',
    description:
      'Forecast AI is utilizing advanced machine learning models. Please be mindful of enhanced execution times (~1-2s per timeseries).',
    successDescription: 'Success',
  })
  .input(AiPlanningLevelRequestSchema)
  .output(JobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postForecastAIHistoryAndForecast = os
  .route({
    method: 'POST',
    path: '/forecast/AI/history-and-forecast',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'History and forecast utilizing advanced machine learning models',
    description:
      'History and forecast utilizing advanced machine learning models. Please be mindful of enhanced execution times (~1-2s per timeseries).',
    successDescription: 'Success',
  })
  .input(AiPlanningLevelRequestSchema)
  .output(JobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postForecastFileToForecast = os
  .route({
    method: 'POST',
    path: '/forecast/file-to-forecast',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Forecast from file',
    description:
      'Forecast from file allows for quick analysis via Microsoft Excel and CSV file format. Please check documentation link for help.',
    successDescription: 'Success',
  })
  .output(JobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postForecastForecastBottomUp = os
  .route({
    method: 'POST',
    path: '/forecast/forecast-bottom-up',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Bottom up forecasting',
    description:
      'Calculate forecast by timeseries and sum results up to establish forecast for top level timeseries.',
    successDescription: 'Success',
  })
  .input(PlanningLevelRequestSchema)
  .output(ForecastBottomUpResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postForecastForecastTopDown = os
  .route({
    method: 'POST',
    path: '/forecast/forecast-top-down',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Top down forecasting',
    description:
      'Calculate forecast based on sum of of lower level timeseries and distribute forecast down based on ratios. Great feature for planning levels with dynamic timeseries.',
    successDescription: 'Success',
  })
  .input(PlanningLevelRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postForecastFullDetail = os
  .route({
    method: 'POST',
    path: '/forecast/full-detail',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Full forecast result details, including error, trend seasonality and outlier',
    description:
      'Response provides full forecast result details, including error, trend seasonality and outlier. Great for advanced analysis.',
    successDescription: 'Success',
  })
  .input(PlanningLevelRequestSchema)
  .output(FullDetailsForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postForecastHistoryAndForecast = os
  .route({
    method: 'POST',
    path: '/forecast/history-and-forecast',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'History and forecast for fast timeseries view',
    description:
      'Reponse provides history and forecast per timeseries. Great for visualizing results.',
    successDescription: 'Success',
  })
  .input(PlanningLevelRequestSchema)
  .output(HistoryAndForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postForecastOptimalParameter = os
  .route({
    method: 'POST',
    path: '/forecast/optimal-parameter',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Get optimal parameter per method',
    description:
      'Use the optimal parameter sets created by iCUE to set the method parameters of your internal planning system.',
    successDescription: 'Success',
  })
  .input(PlanningLevelRequestSchema)
  .output(OptimalParameterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postForecastRerun = os
  .route({
    method: 'POST',
    path: '/forecast/rerun',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Rerun previously uploaded planning level',
    description: 'Rerun previously uploaded planning level.',
    successDescription: 'Success',
  })
  .input(PlanningLevelReRunRequestSchema)
  .output(ForecastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForecastResultJobId = os
  .route({
    method: 'GET',
    path: '/forecast/result/{jobId}',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Forecast result',
    description: 'Get result for forecast job',
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getForecastStatusJobId = os
  .route({
    method: 'GET',
    path: '/forecast/status/{jobId}',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Forecast status',
    description: 'Get status for forecast job',
    successDescription: 'Success',
  })
  .input(
    v.object({
      jobId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
