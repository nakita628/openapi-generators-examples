import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetReportCsvResponseSchema,
  MetaSchema,
  PaginatedMetaSchema,
  ReportCreateSchema,
  ReportSchema,
  ReportStatusQueryEnumSchema,
} from '../components'

export const getReports = os
  .route({
    method: 'GET',
    path: '/reports',
    tags: ['Reports'],
    summary: 'List reports',
    description:
      'Returns a paginated list of reports. Use the query parameters to page through results.\n\nBy default, Paddle returns reports that are `pending` or `ready`. Use the `status` query parameter to return reports that are `failed`, `expired`, or `deleted`.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': type('string'),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReportStatusQueryEnumSchema).array(),
        ),
      ),
    }),
  )
  .output(type({ data: type(ReportSchema).array(), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReports = os
  .route({
    method: 'POST',
    path: '/reports',
    tags: ['Reports'],
    summary: 'Create a report',
    description:
      "Creates a new report.\n\nReports are created as `pending` initially while Paddle generates your report. They move to `ready` when they're ready to download.\n\nYou can download a report when it's ready using the [get a CSV file for a report operation](https://developer.paddle.com/api-reference/reports/get-report-csv).\n\nIf successful, your response includes a copy of the new report entity.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(ReportCreateSchema)
  .output(type({ data: ReportSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsReportId = os
  .route({
    method: 'GET',
    path: '/reports/{report_id}',
    tags: ['Reports'],
    summary: 'Get a report',
    description: 'Returns a report using its ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ report_id: type('string') }))
  .output(type({ data: ReportSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsReportIdDownloadUrl = os
  .route({
    method: 'GET',
    path: '/reports/{report_id}/download-url',
    tags: ['Reports'],
    summary: 'Get a CSV file for a report',
    description:
      "Returns a link to a CSV file for a report.\n\nOnly returned for reports that are `ready`. This means Paddle has completed processing the report and it's ready to download.\n\nThe link returned is not a permanent link. It expires after 3 minutes.",
    successDescription: 'The request has succeeded.',
  })
  .input(type({ report_id: type('string') }))
  .output(GetReportCsvResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
