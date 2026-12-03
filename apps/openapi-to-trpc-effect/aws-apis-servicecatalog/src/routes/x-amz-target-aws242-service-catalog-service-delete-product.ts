import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteProductInputSchema, DeleteProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteProduct: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProductInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteProductOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
