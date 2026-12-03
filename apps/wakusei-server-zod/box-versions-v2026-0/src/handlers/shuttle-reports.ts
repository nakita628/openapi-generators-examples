import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ShuttleReportCreateRequestSchema,
  ShuttleReportSchema,
  ShuttleReportsSchema,
} from '../components'

export const getShuttleReports = os
  .route({
    method: 'GET',
    path: '/shuttle_reports',
    tags: ['Shuttle'],
    summary: 'List shuttle reports',
    description:
      'Returns a paginated list of reports generated for the shuttle run\nidentified by `run_id`.',
    successDescription: 'Returns a paginated list of shuttle reports.',
  })
  .input(
    z.object({
      run_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(ShuttleReportsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShuttleReports = os
  .route({
    method: 'POST',
    path: '/shuttle_reports',
    tags: ['Shuttle'],
    summary: 'Create shuttle report',
    description:
      'Requests asynchronous generation of a report for a shuttle run. The\nreport is returned immediately in `pending` or `processing` status.\nPoll `GET /shuttle_reports/{shuttle_report_id}` while `status` is\n`pending` or `processing`. Stop when `status` is `complete`, `failed`,\n`canceled`, or `unknown`. Repeating this request with the same\nparameters reuses the existing report instead of creating a duplicate.',
    successStatus: 202,
    successDescription:
      'The report was accepted for generation. Returns the shuttle report;\ngeneration continues asynchronously. Repeating this request with the\nsame parameters reuses the existing report instead of creating a\nduplicate.',
  })
  .input(ShuttleReportCreateRequestSchema)
  .output(ShuttleReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShuttleReportsShuttleReportId = os
  .route({
    method: 'GET',
    path: '/shuttle_reports/{shuttle_report_id}',
    tags: ['Shuttle'],
    summary: 'Get shuttle report by ID',
    description:
      'Returns details for a single shuttle report identified by its ID,\nincluding generation status and, once generation finishes, the Box\noutput reference.',
    successDescription: 'Returns the shuttle report.',
  })
  .input(z.object({ shuttle_report_id: z.string() }))
  .output(ShuttleReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
