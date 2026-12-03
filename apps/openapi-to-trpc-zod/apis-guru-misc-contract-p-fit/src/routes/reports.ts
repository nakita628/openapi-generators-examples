import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure.output(z.array(ReportModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postReports: t.procedure
    .input(ReportModelPostSchema)
    .output(ReportModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsGenerate: t.procedure.input(ReportModelFullGenerateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsReportId: t.procedure
    .input(z.object({ report_id: z.string() }))
    .output(ReportModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsReportId: t.procedure.input(z.object({ report_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchReportsReportId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsReportIdGenerate: t.procedure
    .input(
      z.object({
        report_id: z.string(),
        delivery_method: z.enum(['download', 'email']),
        email: z.string().exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
