import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListClustersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListClustersRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListClusters: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListClustersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
