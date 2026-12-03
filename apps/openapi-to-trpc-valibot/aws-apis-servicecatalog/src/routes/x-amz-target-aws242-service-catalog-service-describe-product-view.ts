import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeProductViewInputSchema, DescribeProductViewOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProductViewRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProductView: t.procedure
    .input(DescribeProductViewInputSchema)
    .output(DescribeProductViewOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
