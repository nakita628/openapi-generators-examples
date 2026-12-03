import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(ReportModelGetSchema))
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
  .input(z.object({ report_id: z.string() }))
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
  .input(z.object({ report_id: z.string() }))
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
    z.object({
      report_id: z.string(),
      annotations: AnnotationOptionsSchema.exactOptional(),
      automation_blockers: SimpleIncludeSchema.exactOptional(),
      automation_score: SimpleIncludeSchema.exactOptional(),
      automation_what_if: SimpleIncludeSchema.exactOptional(),
      cover: SimpleIncludeSchema.exactOptional(),
      documents: z
        .array(
          z
            .string()
            .regex(/[A-z0-9]/)
            .length(24)
            .meta({ examples: ['abcdef123456789abcdef123'] }),
        )
        .exactOptional(),
      elapse_time: SimpleIncludeSchema.exactOptional(),
      evaluations: EvaluationsOptionsSchema.exactOptional(),
      field_automation: SimpleIncludeSchema.exactOptional(),
      inboxes: z
        .array(
          z
            .string()
            .regex(/[A-z0-9]/)
            .length(24)
            .meta({ examples: ['abcdef123456789abcdef123'] }),
        )
        .exactOptional(),
      lines: SimpleIncludeSchema.exactOptional(),
      metadata: MetadataOptionsSchema.exactOptional(),
      name: z.string().exactOptional(),
      page_classification: SimpleIncludeSchema.exactOptional(),
      projects: z
        .array(
          z
            .string()
            .regex(/[A-z0-9]/)
            .length(24)
            .meta({ examples: ['abcdef123456789abcdef123'] }),
        )
        .exactOptional(),
      sections: SimpleIncludeSchema.exactOptional(),
      separator: z.string().default('|').exactOptional(),
      sources: z
        .array(z.enum(['human', 'machine']).meta({ examples: ['human'] }))
        .default(['human', 'machine'])
        .exactOptional(),
      text: SimpleIncludeSchema.exactOptional(),
      version_name: z.string().exactOptional(),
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
    z.object({
      report_id: z.string(),
      delivery_method: z.enum(['download', 'email']),
      email: z.string().exactOptional(),
      start_date: z.iso.datetime({ offset: true }).exactOptional(),
      end_date: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
