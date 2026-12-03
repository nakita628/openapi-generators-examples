import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProvisionProductInputSchema, ProvisionProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceProvisionProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceProvisionProduct: t.procedure
    .input(Schema.toStandardSchemaV1(ProvisionProductInputSchema))
    .output(Schema.toStandardSchemaV1(ProvisionProductOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
