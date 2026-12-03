import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ImportAsProvisionedProductInputSchema,
  ImportAsProvisionedProductOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceImportAsProvisionedProduct: t.procedure
    .input(Schema.toStandardSchemaV1(ImportAsProvisionedProductInputSchema))
    .output(Schema.toStandardSchemaV1(ImportAsProvisionedProductOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
