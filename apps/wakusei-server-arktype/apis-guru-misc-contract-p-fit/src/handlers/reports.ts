import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(ReportModelGetSchema).array())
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
  .input(type({ report_id: type('string') }))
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
  .input(type({ report_id: type('string') }))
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
    type({
      report_id: type('string'),
      'annotations?': AnnotationOptionsSchema,
      'automation_blockers?': SimpleIncludeSchema,
      'automation_score?': SimpleIncludeSchema,
      'automation_what_if?': SimpleIncludeSchema,
      'cover?': SimpleIncludeSchema,
      'documents?': type(
        type('string')
          .and(/[A-z0-9]/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
      ).array(),
      'elapse_time?': SimpleIncludeSchema,
      'evaluations?': EvaluationsOptionsSchema,
      'field_automation?': SimpleIncludeSchema,
      'inboxes?': type(
        type('string')
          .and(/[A-z0-9]/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
      ).array(),
      'lines?': SimpleIncludeSchema,
      'metadata?': MetadataOptionsSchema,
      'name?': type('string'),
      'page_classification?': SimpleIncludeSchema,
      'projects?': type(
        type('string')
          .and(/[A-z0-9]/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
      ).array(),
      'sections?': SimpleIncludeSchema,
      'separator?': type('string'),
      'sources?': type("'human' | 'machine'").array(),
      'text?': SimpleIncludeSchema,
      'version_name?': type('string'),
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
    type({
      report_id: type('string'),
      delivery_method: type("'download' | 'email'"),
      'email?': type('string'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
