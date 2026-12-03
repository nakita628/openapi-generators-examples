import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanOptionalSchema,
  DescribeReplicationTasksResponseSchema,
  FilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationTasksRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationTasks: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to replication tasks.</p> <p>Valid filter names: replication-task-arn | replication-task-id | migration-type | endpoint-arn | replication-instance-arn</p>',
              }),
          )
          .exactOptional(),
        WithoutSettings: z
          .intersection(
            BooleanOptionalSchema,
            z
              .any()
              .meta({
                description:
                  'An option to set to avoid returning information about settings. Use this to reduce overhead when setting information is too large. To use this option, choose <code>true</code>; otherwise, choose <code>false</code> (the default).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
