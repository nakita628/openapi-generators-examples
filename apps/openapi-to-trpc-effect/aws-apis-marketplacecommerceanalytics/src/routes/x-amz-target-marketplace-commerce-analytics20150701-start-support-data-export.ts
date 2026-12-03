import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartSupportDataExportRequestSchema,
  StartSupportDataExportResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportRouter = t.router({
  postXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExport: t.procedure
    .input(Schema.toStandardSchemaV1(StartSupportDataExportRequestSchema))
    .output(Schema.toStandardSchemaV1(StartSupportDataExportResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
