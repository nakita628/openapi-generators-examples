import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateExporterRequestSchema, ExporterListSchema, ExporterSchema } from '../components'

const t = initTRPC.create()

export const otelRouter = t.router({
  getOtelExporters: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'org-id': Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ExporterListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOtelExporters: t.procedure
    .input(Schema.toStandardSchemaV1(CreateExporterRequestSchema))
    .output(Schema.toStandardSchemaV1(ExporterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOtelExportersOtelExporterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ otel_exporter_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
