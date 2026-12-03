import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BatchExportBodySchema,
  BatchExportResponseSchema,
  ExportBulkDeleteBodySchema,
  ExportBulkReassignBodySchema,
  ExportModelSchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  getExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export_case_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          cameras: Schema.Union([Schema.String, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          start_date: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          end_date: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchExportBodySchema))
    .output(Schema.toStandardSchemaV1(BatchExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ export_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExportModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ExportBulkDeleteBodySchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsReassign: t.procedure
    .input(Schema.toStandardSchemaV1(ExportBulkReassignBodySchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
