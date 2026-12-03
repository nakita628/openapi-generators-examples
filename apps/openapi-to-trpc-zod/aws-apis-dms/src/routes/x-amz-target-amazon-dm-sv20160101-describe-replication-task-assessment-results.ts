import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeReplicationTaskAssessmentResultsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResults: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        ReplicationTaskArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) string that uniquely identifies the task. When this input parameter is specified, the API returns only one result and ignore the values of the <code>MaxRecords</code> and <code>Marker</code> parameters. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationTaskAssessmentResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
