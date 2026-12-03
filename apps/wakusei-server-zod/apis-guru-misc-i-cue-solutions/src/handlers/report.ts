import { os } from '@orpc/server'
import * as z from 'zod'
import { PortfolioModelSchema } from '../components'

export const getReportPerformanceSkuRationalizationPlanningLevelId = os
  .route({
    method: 'GET',
    path: '/report/performance/sku-rationalization/{planningLevelId}',
    tags: ['Reporting and Monitoring'],
    summary: 'SKU rationalization report',
    description: 'SKU rationalization report',
    successDescription: 'Success',
  })
  .input(
    z.object({
      planningLevelId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(PortfolioModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPerformancePlanningLevelId = os
  .route({
    method: 'GET',
    path: '/report/performance/{planningLevelId}',
    tags: ['Reporting and Monitoring'],
    summary: 'Month over month performance per planning level',
    description: 'Month over month performance per planning level',
    successDescription: 'Success',
  })
  .input(z.object({ planningLevelId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPlanningLevelOrganization = os
  .route({
    method: 'GET',
    path: '/report/planning-level/organization',
    tags: ['Reporting and Monitoring'],
    summary: 'Get list of plannign levels by organization',
    description: 'Get list of plannign levels by organization',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportPlanningLevelUser = os
  .route({
    method: 'GET',
    path: '/report/planning-level/user',
    tags: ['Reporting and Monitoring'],
    summary: 'Get list of plannign levels by user',
    description: 'Get list of plannign levels by user',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportUser = os
  .route({
    method: 'GET',
    path: '/report/user',
    tags: ['Reporting and Monitoring'],
    summary: 'Get usage statistics per user',
    description: 'Get usage statistics per user',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
