import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(FilterDatesSchema))
    .output(Schema.toStandardSchemaV1(FilterContentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsLanguagePairs: t.procedure
    .input(Schema.toStandardSchemaV1(ReportFilterSchema))
    .output(Schema.toStandardSchemaV1(LanguagePairsReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsProjects: t.procedure
    .input(Schema.toStandardSchemaV1(ReportFilterSchema))
    .output(Schema.toStandardSchemaV1(ProjectListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsQa: t.procedure
    .input(Schema.toStandardSchemaV1(QaFilterSchema))
    .output(Schema.toStandardSchemaV1(QaWarningsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsUsers: t.procedure
    .input(Schema.toStandardSchemaV1(ReportFilterSchema))
    .output(Schema.toStandardSchemaV1(UsersReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
