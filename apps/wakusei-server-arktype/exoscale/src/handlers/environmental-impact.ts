import { os } from '@orpc/server'
import { type } from 'arktype'
import { ImpactBreakdownSchema, ImpactValueWithUnitSchema } from '../components'

export const postEnvironmentalImpactEstimate = os
  .route({
    method: 'POST',
    path: '/environmental-impact/estimate',
    summary: 'Return an estimate of the impact of a given usage',
    successDescription: 'Impact estimate',
  })
  .input(type({ sku: 'string', 'metadata?': type({}) }))
  .output(type({ impact: type({ '[string]': ImpactValueWithUnitSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentalImpactReport = os
  .route({
    method: 'GET',
    path: '/environmental-impact/report',
    summary: 'Return an environmental impact report for the given period',
    successDescription: 'Environmental impact report',
  })
  .input(type({ 'from?': type('string'), 'to?': type('string') }))
  .output(ImpactBreakdownSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
