import { initTRPC, TRPCError } from '@trpc/server'
import {
  FilterContentsSchema,
  FilterDatesSchema,
  LanguagePairsReportSchema,
  ProjectListSchema,
  QaFilterSchema,
  QaWarningsSchema,
  ReportFilterSchema,
  UsersReportSchema,
} from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  postReportsFilter: t.procedure
    .input(FilterDatesSchema)
    .output(FilterContentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsLanguagePairs: t.procedure
    .input(ReportFilterSchema)
    .output(LanguagePairsReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsProjects: t.procedure
    .input(ReportFilterSchema)
    .output(ProjectListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsQa: t.procedure
    .input(QaFilterSchema)
    .output(QaWarningsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsUsers: t.procedure
    .input(ReportFilterSchema)
    .output(UsersReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
