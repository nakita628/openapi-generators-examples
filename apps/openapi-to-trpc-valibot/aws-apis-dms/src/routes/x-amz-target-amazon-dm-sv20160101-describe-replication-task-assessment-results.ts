import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeReplicationTaskAssessmentResultsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResults: t.procedure
    .input(
      v.partial(
        v.object({
          MaxRecords: v.string(),
          Marker: v.string(),
          ReplicationTaskArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) string that uniquely identifies the task. When this input parameter is specified, the API returns only one result and ignore the values of the <code>MaxRecords</code> and <code>Marker</code> parameters. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeReplicationTaskAssessmentResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
