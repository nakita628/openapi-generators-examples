import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GetReportCsvResponseSchema,
  MetaSchema,
  PaginatedMetaSchema,
  ReportCreateSchema,
  ReportSchema,
  ReportStatusQueryEnumSchema,
} from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          status: Schema.optionalKey(Schema.Array(ReportStatusQueryEnumSchema)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(ReportSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReports: t.procedure
    .input(Schema.toStandardSchemaV1(ReportCreateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ReportSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ReportSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportIdDownloadUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetReportCsvResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
