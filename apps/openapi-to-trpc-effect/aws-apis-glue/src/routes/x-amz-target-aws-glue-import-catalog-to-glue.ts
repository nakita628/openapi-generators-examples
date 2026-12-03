import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportCatalogToGlueRequestSchema, ImportCatalogToGlueResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueImportCatalogToGlueRouter = t.router({
  postXAmzTargetAWSGlueImportCatalogToGlue: t.procedure
    .input(Schema.toStandardSchemaV1(ImportCatalogToGlueRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportCatalogToGlueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
