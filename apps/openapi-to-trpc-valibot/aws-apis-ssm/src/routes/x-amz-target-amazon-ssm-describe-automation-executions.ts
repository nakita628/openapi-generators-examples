import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AutomationExecutionFilterListSchema,
  DescribeAutomationExecutionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAutomationExecutionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAutomationExecutions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            AutomationExecutionFilterListSchema,
            v.pipe(
              v.any(),
              v.description('Filters used to limit the scope of executions that are requested.'),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeAutomationExecutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
