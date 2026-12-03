import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
