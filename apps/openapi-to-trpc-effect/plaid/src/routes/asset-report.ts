import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssetReportAuditCopyCreateRequestSchema,
  AssetReportAuditCopyCreateResponseSchema,
  AssetReportAuditCopyGetRequestSchema,
  AssetReportAuditCopyPdfGetRequestSchema,
  AssetReportAuditCopyRemoveRequestSchema,
  AssetReportAuditCopyRemoveResponseSchema,
  AssetReportCreateRequestSchema,
  AssetReportCreateResponseSchema,
  AssetReportFilterRequestSchema,
  AssetReportFilterResponseSchema,
  AssetReportGetRequestSchema,
  AssetReportGetResponseSchema,
  AssetReportPDFGetRequestSchema,
  AssetReportRefreshRequestSchema,
  AssetReportRefreshResponseSchema,
  AssetReportRemoveRequestSchema,
  AssetReportRemoveResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assetReportRouter = t.router({
  postAssetReportCreate: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetReportCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportGet: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportGetRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetReportGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportPdfGet: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportPDFGetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetReportRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportFilter: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportFilterRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetReportFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportRemove: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetReportRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportAuditCopyCreate: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportAuditCopyCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetReportAuditCopyCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportAuditCopyGet: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportAuditCopyGetRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetReportGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportAuditCopyPdfGet: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportAuditCopyPdfGetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportAuditCopyRemove: t.procedure
    .input(Schema.toStandardSchemaV1(AssetReportAuditCopyRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(AssetReportAuditCopyRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
