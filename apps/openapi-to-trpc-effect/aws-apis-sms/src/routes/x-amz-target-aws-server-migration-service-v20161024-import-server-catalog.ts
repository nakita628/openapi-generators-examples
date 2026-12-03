import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportServerCatalogRequestSchema, ImportServerCatalogResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalog: t.procedure
    .input(Schema.toStandardSchemaV1(ImportServerCatalogRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportServerCatalogResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
