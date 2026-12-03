import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeServiceActionInputSchema, DescribeServiceActionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceAction: t.procedure
    .input(DescribeServiceActionInputSchema)
    .output(DescribeServiceActionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
