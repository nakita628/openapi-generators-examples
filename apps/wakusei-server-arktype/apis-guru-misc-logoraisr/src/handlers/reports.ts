import { os } from '@orpc/server'
import { type } from 'arktype'
import { ReportRequestSchema, ReportResponseSchema, ReportSchema } from '../components'

export const getReports = os
  .route({
    method: 'GET',
    path: '/reports/',
    tags: ['reports'],
    summary: 'Get user report list.',
    description: "This GET method lists the user's reports.",
  })
  .output(ReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReports = os
  .route({
    method: 'POST',
    path: '/reports/',
    tags: ['reports'],
    summary: 'Create a new report.',
    description: 'This POST-Method creates a new report.',
    successStatus: 201,
  })
  .input(ReportRequestSchema)
  .output(ReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsReportNumber = os
  .route({
    method: 'GET',
    path: '/reports/{report_number}/',
    tags: ['reports'],
    summary: 'Get report details.',
    description: 'This GET-Method returns the details of a specific report.',
  })
  .input(type({ report_number: type('string') }))
  .output(ReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
