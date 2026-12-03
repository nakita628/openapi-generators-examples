import { os } from '@orpc/server'
import * as z from 'zod'

export const getReportingDates = os
  .route({
    method: 'GET',
    path: '/reporting-dates/',
    tags: ['dates'],
    description: '\nFEC election dates since 1995.\n',
  })
  .input(
    z.object({
      max_update_date: z.iso.date().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      max_due_date: z.iso.date().exactOptional(),
      min_create_date: z.iso.date().exactOptional(),
      min_due_date: z.iso.date().exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      min_update_date: z.iso.date().exactOptional(),
      max_create_date: z.iso.date().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      sort: z.string().default('-due_date').exactOptional(),
      report_year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      report_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
