import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeReplicationInstanceTaskLogsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogs: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        ReplicationInstanceArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the replication instance.'),
          ),
        ]),
      }),
    )
    .output(DescribeReplicationInstanceTaskLogsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
