import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
