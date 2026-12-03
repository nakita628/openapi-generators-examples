import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeClustersRequestSchema, DescribeClustersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeClustersRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeClusters: t.procedure
    .input(DescribeClustersRequestSchema)
    .output(DescribeClustersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
