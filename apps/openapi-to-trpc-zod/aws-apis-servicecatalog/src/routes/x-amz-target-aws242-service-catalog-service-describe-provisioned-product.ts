import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeProvisionedProductInputSchema,
  DescribeProvisionedProductOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProduct: t.procedure
    .input(DescribeProvisionedProductInputSchema)
    .output(DescribeProvisionedProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
