import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeOrderableReplicationInstancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstances: t.procedure
    .input(z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }))
    .output(DescribeOrderableReplicationInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
