import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AutomationExecutionId: z.intersection(
          AutomationExecutionIdSchema,
          z
            .any()
            .meta({
              description:
                'The Automation execution ID for which you want step execution descriptions.',
            }),
        ),
        Filters: z
          .intersection(
            StepExecutionFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more filters to limit the number of step executions returned by the request.',
              }),
          )
          .exactOptional(),
        ReverseOrder: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "Indicates whether to list step executions in reverse order by start time. The default value is 'false'.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeAutomationStepExecutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
