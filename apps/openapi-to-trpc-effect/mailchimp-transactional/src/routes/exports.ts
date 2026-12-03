import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportSchema,
  ExportsActivityRequestSchema,
  ExportsAllowlistRequestSchema,
  ExportsInfoRequestSchema,
  ExportsListRequestSchema,
  ExportsListResponseSchema,
  ExportsRejectsRequestSchema,
  ExportsWhitelistRequestSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsInfo: t.procedure
    .input(Schema.toStandardSchemaV1(ExportsInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsList: t.procedure
    .input(Schema.toStandardSchemaV1(ExportsListRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsRejects: t.procedure
    .input(Schema.toStandardSchemaV1(ExportsRejectsRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsWhitelist: t.procedure
    .input(Schema.toStandardSchemaV1(ExportsWhitelistRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsAllowlist: t.procedure
    .input(Schema.toStandardSchemaV1(ExportsAllowlistRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsActivity: t.procedure
    .input(Schema.toStandardSchemaV1(ExportsActivityRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
