import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ScanProvisionedProductsInputSchema,
  ScanProvisionedProductsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceScanProvisionedProductsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceScanProvisionedProducts: t.procedure
    .input(Schema.toStandardSchemaV1(ScanProvisionedProductsInputSchema))
    .output(Schema.toStandardSchemaV1(ScanProvisionedProductsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
