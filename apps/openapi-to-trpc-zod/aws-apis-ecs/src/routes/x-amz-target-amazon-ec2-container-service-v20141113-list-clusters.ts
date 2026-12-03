import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListClustersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListClustersRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListClusters: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListClustersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
