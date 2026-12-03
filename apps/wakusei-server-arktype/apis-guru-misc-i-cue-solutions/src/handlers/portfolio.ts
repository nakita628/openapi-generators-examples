import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ForecastPerformanceRequestSchema,
  PortfolioAbcModelSchema,
  PortfolioModelSchema,
  PortfolioRequestSchema,
  PortfolioXyzModelSchema,
  RewindResponseSchema,
} from '../components'

export const postPortfolio = os
  .route({
    method: 'POST',
    path: '/portfolio',
    tags: ['Portfolio Performance Management'],
    summary: 'ABCxyz Analysis',
    description:
      'Calculate and retrieve results of ABC (pareto analysis) and xyz (Coefficient of variation) per timeseries and planning level. This analysis is a powerful means to estbalish a proper planning cadence, best accuracy messures and optimal hyperparameters for the organization. It provides a balanced and actionable overview of the entire product portfolio.',
    successDescription: 'Success',
  })
  .input(PortfolioRequestSchema)
  .output(type(PortfolioModelSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioAbc = os
  .route({
    method: 'POST',
    path: '/portfolio/abc',
    tags: ['Portfolio Performance Management'],
    summary: 'ABC Analysis',
    description:
      'Calculate and retrieve results of ABC (pareto analysis) per timeseries and planning level.',
    successDescription: 'Success',
  })
  .input(PortfolioRequestSchema)
  .output(type(PortfolioAbcModelSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioFileToPortfolio = os
  .route({
    method: 'POST',
    path: '/portfolio/file-to-portfolio',
    tags: ['Portfolio Performance Management'],
    summary: 'ABCxyz Analysis',
    description:
      'Calculate and retrieve results of ABC (pareto analysis) and xyz (Coefficient of variation) per timeseries and planning level. This analysis is a powerful means to estbalish a proper planning cadence, best accuracy messures and optimal hyperparameters for the organization. It provides a balanced and actionable overview of the entire product portfolio.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioForecastPerformanceRewind = os
  .route({
    method: 'POST',
    path: '/portfolio/forecast-performance-rewind',
    tags: ['Portfolio Performance Management'],
    summary:
      'Planning level rewind to calculate and measure performance potential (internal versus iCUE).',
    description:
      'Planning level rewind to calculate and measure performance potential (internal versus iCUE).',
    successDescription: 'Success',
  })
  .input(ForecastPerformanceRequestSchema)
  .output(RewindResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortfolioXyz = os
  .route({
    method: 'POST',
    path: '/portfolio/xyz',
    tags: ['Portfolio Performance Management'],
    summary: 'xyz Analysis',
    description:
      'Calculate and retrieve results of xyz (Coefficient of variation) per timeseries and planning level.',
    successDescription: 'Success',
  })
  .input(PortfolioRequestSchema)
  .output(type(PortfolioXyzModelSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
