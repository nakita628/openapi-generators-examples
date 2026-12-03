import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          AutomationExecutionFilterListSchema,
          v.pipe(
            v.any(),
            v.description('Filters used to limit the scope of executions that are requested.'),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeAutomationExecutionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
