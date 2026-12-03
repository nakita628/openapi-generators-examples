import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateProductInputSchema, UpdateProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProduct: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateProductInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateProductOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
