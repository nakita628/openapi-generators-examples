import { initTRPC, TRPCError } from '@trpc/server'
import { ImportServerCatalogRequestSchema, ImportServerCatalogResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalogRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024ImportServerCatalog: t.procedure
    .input(ImportServerCatalogRequestSchema)
    .output(ImportServerCatalogResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
