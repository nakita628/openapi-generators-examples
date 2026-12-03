import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDataCatalogInputSchema, UpdateDataCatalogOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateDataCatalogRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateDataCatalog: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDataCatalogInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateDataCatalogOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
