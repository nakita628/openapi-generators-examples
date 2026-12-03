import { os } from '@orpc/server'
import * as v from 'valibot'
import { EnvImpactReportSchema } from '../components'

export const getEnvImpactPeriod = os
  .route({
    method: 'GET',
    path: '/env-impact/{period}',
    tags: ['organization'],
    summary: '[BETA] Retrieve organization environmental impact reports',
    description: '[BETA] Returns environmental impact reports for an organization',
    successDescription: '200',
  })
  .input(v.object({ period: v.string() }))
  .output(EnvImpactReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
