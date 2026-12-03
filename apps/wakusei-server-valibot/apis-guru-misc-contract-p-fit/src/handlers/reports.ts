import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnnotationOptionsSchema,
  EvaluationsOptionsSchema,
  MetadataOptionsSchema,
  ReportModelFullGenerateSchema,
  ReportModelGetSchema,
  ReportModelPostSchema,
  SimpleIncludeSchema,
} from '../components'

export const getReports = os
  .route({
    method: 'GET',
    path: '/reports',
    tags: ['reports'],
    summary: 'Get all reports',
    description: 'Return the list of reports\n\n**Permission required:** read_reports',
    successDescription: 'Success',
  })
  .output(v.array(ReportModelGetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReports = os
  .route({
    method: 'POST',
    path: '/reports',
    tags: ['reports'],
    summary: 'Create report',
    description: 'Create a new report\n\n**Permission required:** edit_reports',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(ReportModelPostSchema)
  .output(ReportModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsGenerate = os
  .route({
    method: 'POST',
    path: '/reports/generate',
    tags: ['reports'],
    summary: 'Generate report based on input',
    description:
      '**Note**: start_date and end_date filter on status update\n\n**Permission required:** read_reports',
    successStatus: 201,
  })
  .input(ReportModelFullGenerateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsReportId = os
  .route({
    method: 'GET',
    path: '/reports/{report_id}',
    tags: ['reports'],
    summary: 'Get report',
    description: 'Return report attributes\n\n**Permission required:** read_reports',
    successDescription: 'Success',
  })
  .input(v.object({ report_id: v.string() }))
  .output(ReportModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsReportId = os
  .route({
    method: 'DELETE',
    path: '/reports/{report_id}',
    tags: ['reports'],
    summary: 'Delete a report',
    description:
      'Delete the given report.\n\n**WARNING** This will completely remove the report, this is not recoverable\n\n**Permission required:** edit_reports',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ report_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReportsReportId = os
  .route({
    method: 'PATCH',
    path: '/reports/{report_id}',
    tags: ['reports'],
    summary: 'Update report',
    description:
      'Modify the report with the given arguments\n\n**Permission required:** edit_reports',
    successDescription: 'Success',
  })
  .input(
    v.object({
      report_id: v.string(),
      annotations: v.optional(AnnotationOptionsSchema),
      automation_blockers: v.optional(SimpleIncludeSchema),
      automation_score: v.optional(SimpleIncludeSchema),
      automation_what_if: v.optional(SimpleIncludeSchema),
      cover: v.optional(SimpleIncludeSchema),
      documents: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
            v.metadata({ examples: ['abcdef123456789abcdef123'] }),
          ),
        ),
      ),
      elapse_time: v.optional(SimpleIncludeSchema),
      evaluations: v.optional(EvaluationsOptionsSchema),
      field_automation: v.optional(SimpleIncludeSchema),
      inboxes: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
            v.metadata({ examples: ['abcdef123456789abcdef123'] }),
          ),
        ),
      ),
      lines: v.optional(SimpleIncludeSchema),
      metadata: v.optional(MetadataOptionsSchema),
      name: v.optional(v.string()),
      page_classification: v.optional(SimpleIncludeSchema),
      projects: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
            v.metadata({ examples: ['abcdef123456789abcdef123'] }),
          ),
        ),
      ),
      sections: v.optional(SimpleIncludeSchema),
      separator: v.optional(v.optional(v.string(), '|')),
      sources: v.optional(
        v.optional(
          v.array(v.pipe(v.picklist(['human', 'machine']), v.metadata({ examples: ['human'] }))),
          ['human', 'machine'],
        ),
      ),
      text: v.optional(SimpleIncludeSchema),
      version_name: v.optional(v.string()),
    }),
  )
  .output(ReportModelPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportsReportIdGenerate = os
  .route({
    method: 'POST',
    path: '/reports/{report_id}/generate',
    tags: ['reports'],
    summary: 'Generate report based on report id',
    description:
      '**Note**: start_date and end_date filter on status update\n\n**Permission required:** read_reports',
    successStatus: 201,
  })
  .input(
    v.object({
      report_id: v.string(),
      delivery_method: v.picklist(['download', 'email']),
      email: v.optional(v.string()),
      start_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
