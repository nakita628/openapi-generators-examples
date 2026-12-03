import { initTRPC, TRPCError } from '@trpc/server'
import { ImportAppCatalogRequestSchema, ImportAppCatalogResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalogRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024ImportAppCatalog: t.procedure
    .input(ImportAppCatalogRequestSchema)
    .output(ImportAppCatalogResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
