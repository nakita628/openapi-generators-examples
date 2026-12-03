import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AutomationExecutionFilterListSchema,
  DescribeAutomationExecutionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAutomationExecutionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAutomationExecutions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            AutomationExecutionFilterListSchema,
            z
              .any()
              .meta({
                description: 'Filters used to limit the scope of executions that are requested.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeAutomationExecutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
