import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AutomationExecutionId: type(AutomationExecutionIdSchema).and(
        type('unknown').describe(
          'The Automation execution ID for which you want step execution descriptions.',
        ),
      ),
      'Filters?': type(StepExecutionFilterListSchema).and(
        type('unknown').describe(
          'One or more filters to limit the number of step executions returned by the request.',
        ),
      ),
      'ReverseOrder?': type(BooleanSchema).and(
        type('unknown').describe(
          "Indicates whether to list step executions in reverse order by start time. The default value is 'false'.",
        ),
      ),
    }),
  )
  .output(DescribeAutomationStepExecutionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
