import { os } from '@orpc/server'
import { InstallationUsageReportSchema } from '../components'

export const getUsageReportSummary = os
  .route({
    method: 'GET',
    path: '/usage-report/summary',
    tags: ['internal'],
    summary: 'get usage report summary',
    successDescription: 'Usage report',
  })
  .output(InstallationUsageReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
