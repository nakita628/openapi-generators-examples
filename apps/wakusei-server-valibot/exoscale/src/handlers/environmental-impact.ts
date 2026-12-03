import { os } from '@orpc/server'
import * as v from 'valibot'
import { ImpactBreakdownSchema, ImpactValueWithUnitSchema } from '../components'

export const postEnvironmentalImpactEstimate = os
  .route({
    method: 'POST',
    path: '/environmental-impact/estimate',
    summary: 'Return an estimate of the impact of a given usage',
    successDescription: 'Impact estimate',
  })
  .input(v.object({ sku: v.string(), metadata: v.optional(v.object({})) }))
  .output(v.object({ impact: v.record(v.string(), ImpactValueWithUnitSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentalImpactReport = os
  .route({
    method: 'GET',
    path: '/environmental-impact/report',
    summary: 'Return an environmental impact report for the given period',
    successDescription: 'Environmental impact report',
  })
  .input(v.object({ from: v.optional(v.string()), to: v.optional(v.string()) }))
  .output(ImpactBreakdownSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
