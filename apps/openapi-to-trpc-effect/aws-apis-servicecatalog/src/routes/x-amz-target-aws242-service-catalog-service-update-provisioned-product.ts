import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateProvisionedProductInputSchema,
  UpdateProvisionedProductOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProduct: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateProvisionedProductInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateProvisionedProductOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
