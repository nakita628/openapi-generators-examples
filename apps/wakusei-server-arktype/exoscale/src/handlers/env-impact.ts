import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ period: type('string') }))
  .output(EnvImpactReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
