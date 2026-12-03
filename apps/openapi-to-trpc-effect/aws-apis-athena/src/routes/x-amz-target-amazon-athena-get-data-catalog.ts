import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDataCatalogInputSchema, GetDataCatalogOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetDataCatalogRouter = t.router({
  postXAmzTargetAmazonAthenaGetDataCatalog: t.procedure
    .input(Schema.toStandardSchemaV1(GetDataCatalogInputSchema))
    .output(Schema.toStandardSchemaV1(GetDataCatalogOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
