import { os } from '@orpc/server'
import * as z from 'zod'
import { ImpactBreakdownSchema, ImpactValueWithUnitSchema } from '../components'

export const postEnvironmentalImpactEstimate = os
  .route({
    method: 'POST',
    path: '/environmental-impact/estimate',
    summary: 'Return an estimate of the impact of a given usage',
    successDescription: 'Impact estimate',
  })
  .input(z.object({ sku: z.string(), metadata: z.object({}).exactOptional() }))
  .output(z.object({ impact: z.record(z.string(), ImpactValueWithUnitSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentalImpactReport = os
  .route({
    method: 'GET',
    path: '/environmental-impact/report',
    summary: 'Return an environmental impact report for the given period',
    successDescription: 'Environmental impact report',
  })
  .input(z.object({ from: z.string().exactOptional(), to: z.string().exactOptional() }))
  .output(ImpactBreakdownSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
