import { os } from '@orpc/server'
import * as z from 'zod'
import { CrsReportDetailSchema, CrsReportSchema } from '../components'

export const getCrsreport = os
  .route({
    method: 'GET',
    path: '/crsreport',
    tags: ['crsreport'],
    summary: 'Returns a list of Congressional Research Service (CRS) reports',
    description: 'Returns a list of Congressional Research Service (CRS) reports',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
    }),
  )
  .output(CrsReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrsreportReportNumber = os
  .route({
    method: 'GET',
    path: '/crsreport/{reportNumber}',
    tags: ['crsreport'],
    summary: 'Returns a specific Congressional Research Service (CRS) report',
    description: 'Returns a specific Congressional Research Service (CRS) report',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      reportNumber: z.string(),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
    }),
  )
  .output(CrsReportDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
