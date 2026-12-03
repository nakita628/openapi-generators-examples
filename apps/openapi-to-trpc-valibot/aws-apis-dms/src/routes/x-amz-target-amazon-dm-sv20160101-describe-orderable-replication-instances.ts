import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeOrderableReplicationInstancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstances: t.procedure
    .input(v.partial(v.object({ MaxRecords: v.string(), Marker: v.string() })))
    .output(DescribeOrderableReplicationInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
