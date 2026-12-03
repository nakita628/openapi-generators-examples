import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDataCatalogInputSchema, DeleteDataCatalogOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeleteDataCatalogRouter = t.router({
  postXAmzTargetAmazonAthenaDeleteDataCatalog: t.procedure
    .input(DeleteDataCatalogInputSchema)
    .output(DeleteDataCatalogOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
