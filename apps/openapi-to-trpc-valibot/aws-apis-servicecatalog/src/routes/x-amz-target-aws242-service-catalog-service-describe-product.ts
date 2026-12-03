import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeProductInputSchema, DescribeProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProduct: t.procedure
    .input(DescribeProductInputSchema)
    .output(DescribeProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
