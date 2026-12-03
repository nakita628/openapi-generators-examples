import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListStackInstancesForProvisionedProductInputSchema,
  ListStackInstancesForProvisionedProductOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProductRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceListStackInstancesForProvisionedProduct: t.procedure
      .input(Schema.toStandardSchemaV1(ListStackInstancesForProvisionedProductInputSchema))
      .output(Schema.toStandardSchemaV1(ListStackInstancesForProvisionedProductOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
