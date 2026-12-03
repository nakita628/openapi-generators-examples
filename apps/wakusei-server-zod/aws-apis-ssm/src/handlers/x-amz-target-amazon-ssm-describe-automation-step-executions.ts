import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AutomationExecutionIdSchema,
  BooleanSchema,
  DescribeAutomationStepExecutionsResultSchema,
  StepExecutionFilterListSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeAutomationStepExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions',
    description:
      'Information about all active and terminated step executions in an Automation workflow.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
