import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(AssetReportCreateRequestSchema)
    .output(AssetReportCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportGet: t.procedure
    .input(AssetReportGetRequestSchema)
    .output(AssetReportGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportPdfGet: t.procedure.input(AssetReportPDFGetRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAssetReportRefresh: t.procedure
    .input(AssetReportRefreshRequestSchema)
    .output(AssetReportRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportFilter: t.procedure
    .input(AssetReportFilterRequestSchema)
    .output(AssetReportFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportRemove: t.procedure
    .input(AssetReportRemoveRequestSchema)
    .output(AssetReportRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportAuditCopyCreate: t.procedure
    .input(AssetReportAuditCopyCreateRequestSchema)
    .output(AssetReportAuditCopyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportAuditCopyGet: t.procedure
    .input(AssetReportAuditCopyGetRequestSchema)
    .output(AssetReportGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportAuditCopyPdfGet: t.procedure
    .input(AssetReportAuditCopyPdfGetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetReportAuditCopyRemove: t.procedure
    .input(AssetReportAuditCopyRemoveRequestSchema)
    .output(AssetReportAuditCopyRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
