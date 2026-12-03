import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TerminateProvisionedProductInputSchema,
  TerminateProvisionedProductOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceTerminateProvisionedProduct: t.procedure
    .input(Schema.toStandardSchemaV1(TerminateProvisionedProductInputSchema))
    .output(Schema.toStandardSchemaV1(TerminateProvisionedProductOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
