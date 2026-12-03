import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportRequestSchema,
  ExportResponseSchema,
  ExportStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExports: t.procedure
    .input(Schema.toStandardSchemaV1(ExportRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ exportId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExportStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportIdDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ exportId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
