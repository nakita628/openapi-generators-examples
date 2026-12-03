import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AutomationExecutionFilterListSchema,
  DescribeAutomationExecutionsResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeAutomationExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeAutomationExecutions',
    description: 'Provides details about all active and terminated Automation executions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(AutomationExecutionFilterListSchema).and(
        type('unknown').describe(
          'Filters used to limit the scope of executions that are requested.',
        ),
      ),
    }),
  )
  .output(DescribeAutomationExecutionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
