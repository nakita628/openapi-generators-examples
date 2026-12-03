import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AutomationExecutionIdSchema,
  BooleanSchema,
  DescribeAutomationStepExecutionsResultSchema,
  StepExecutionFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAutomationStepExecutionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAutomationStepExecutions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AutomationExecutionId: v.intersect([
          AutomationExecutionIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Automation execution ID for which you want step execution descriptions.',
            ),
          ),
        ]),
        Filters: v.optional(
          v.intersect([
            StepExecutionFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'One or more filters to limit the number of step executions returned by the request.',
              ),
            ),
          ]),
        ),
        ReverseOrder: v.optional(
          v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                "Indicates whether to list step executions in reverse order by start time. The default value is 'false'.",
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeAutomationStepExecutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
