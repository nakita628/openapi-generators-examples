import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ReportStatusQueryEnumSchema),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(ReportSchema), meta: PaginatedMetaSchema }))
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
  .output(z.object({ data: ReportSchema, meta: MetaSchema }))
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
  .input(z.object({ report_id: z.string() }))
  .output(z.object({ data: ReportSchema, meta: MetaSchema }))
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
  .input(z.object({ report_id: z.string() }))
  .output(GetReportCsvResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
