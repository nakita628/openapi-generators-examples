import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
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
    v.object({
      reportNumber: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
    }),
  )
  .output(CrsReportDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
