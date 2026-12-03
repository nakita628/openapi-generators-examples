import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeProvisionedProductInputSchema,
  DescribeProvisionedProductOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProduct: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProvisionedProductInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeProvisionedProductOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
