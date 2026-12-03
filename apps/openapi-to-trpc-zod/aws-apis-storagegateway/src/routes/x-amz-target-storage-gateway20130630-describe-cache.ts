import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeCacheInputSchema, DescribeCacheOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeCacheRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeCache: t.procedure
    .input(DescribeCacheInputSchema)
    .output(DescribeCacheOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
