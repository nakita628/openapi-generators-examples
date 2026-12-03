import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportAppCatalogRequestSchema, ImportAppCatalogResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalog: t.procedure
    .input(Schema.toStandardSchemaV1(ImportAppCatalogRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportAppCatalogResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
