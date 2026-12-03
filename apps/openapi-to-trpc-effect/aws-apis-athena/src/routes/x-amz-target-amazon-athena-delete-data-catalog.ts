import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDataCatalogInputSchema, DeleteDataCatalogOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeleteDataCatalogRouter = t.router({
  postXAmzTargetAmazonAthenaDeleteDataCatalog: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDataCatalogInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteDataCatalogOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
