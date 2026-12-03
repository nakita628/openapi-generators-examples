import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCatalogImportStatusRequestSchema,
  GetCatalogImportStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCatalogImportStatusRouter = t.router({
  postXAmzTargetAWSGlueGetCatalogImportStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetCatalogImportStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCatalogImportStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
