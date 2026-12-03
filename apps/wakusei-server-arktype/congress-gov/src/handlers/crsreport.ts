import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': type('string'),
      'toDateTime?': type('string'),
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
  .input(type({ reportNumber: type('string'), 'format?': type("'xml' | 'json'") }))
  .output(CrsReportDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
