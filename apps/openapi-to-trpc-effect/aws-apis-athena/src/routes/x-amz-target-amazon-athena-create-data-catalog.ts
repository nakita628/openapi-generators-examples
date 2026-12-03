import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDataCatalogInputSchema, CreateDataCatalogOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreateDataCatalogRouter = t.router({
  postXAmzTargetAmazonAthenaCreateDataCatalog: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataCatalogInputSchema))
    .output(Schema.toStandardSchemaV1(CreateDataCatalogOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
