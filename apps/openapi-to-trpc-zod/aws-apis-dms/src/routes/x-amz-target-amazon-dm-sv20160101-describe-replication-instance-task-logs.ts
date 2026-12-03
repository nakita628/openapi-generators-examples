import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeReplicationInstanceTaskLogsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogs: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        ReplicationInstanceArn: z.intersection(
          StringSchema,
          z
            .any()
            .meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
        ),
      }),
    )
    .output(DescribeReplicationInstanceTaskLogsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
