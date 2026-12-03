import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTagOptionInputSchema, DescribeTagOptionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeTagOption: t.procedure
    .input(DescribeTagOptionInputSchema)
    .output(DescribeTagOptionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
