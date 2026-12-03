import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListClustersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListClustersRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListClusters: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListClustersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
