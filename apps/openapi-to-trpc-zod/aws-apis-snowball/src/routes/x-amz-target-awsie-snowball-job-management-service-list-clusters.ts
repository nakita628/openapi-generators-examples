import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListClustersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListClustersRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListClusters: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListClustersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
