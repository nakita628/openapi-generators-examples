import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure.output(v.array(ReportModelGetSchema)).query(() => {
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
    .input(v.object({ report_id: v.string() }))
    .output(ReportModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsReportId: t.procedure.input(v.object({ report_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchReportsReportId: t.procedure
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
        separator: v.optional(v.string(), '|'),
        sources: v.optional(
          v.array(v.pipe(v.picklist(['human', 'machine']), v.metadata({ examples: ['human'] }))),
          ['human', 'machine'],
        ),
        text: v.optional(SimpleIncludeSchema),
        version_name: v.optional(v.string()),
      }),
    )
    .output(ReportModelPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsReportIdGenerate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
