import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateProductInputSchema, CreateProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateProduct: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProductInputSchema))
    .output(Schema.toStandardSchemaV1(CreateProductOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
