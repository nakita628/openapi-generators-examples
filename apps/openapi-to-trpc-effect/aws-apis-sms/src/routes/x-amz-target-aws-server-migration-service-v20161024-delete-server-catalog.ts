import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteServerCatalogRequestSchema, DeleteServerCatalogResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalog: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteServerCatalogRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteServerCatalogResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
